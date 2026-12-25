// All pages ship as complete HTML. Only interactive controls need JavaScript.
const legacy: Record<string, string> = {
  projects: '/work',
  about: '/about',
  skills: '/about',
  approach: '/about',
  experience: '/experience',
  contact: '/contact',
};
function redirectLegacyLink() {
  const hash = location.hash.slice(1);
  if (location.pathname === '/' && Object.hasOwn(legacy, hash))
    location.replace(legacy[hash]);
}
redirectLegacyLink();
window.addEventListener('hashchange', redirectLegacyLink);

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}
const id = import.meta.env.VITE_GA4_MEASUREMENT_ID;
if (id && /^G-[A-Z0-9]+$/.test(id)) {
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = (...args: unknown[]) => window.dataLayer!.push(args);
  window.gtag('js', new Date());
  window.gtag('config', id);
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.appendChild(script);
}

function bindControls(signal: AbortSignal) {
  const header = document.querySelector('header')!;
  const toggle = header.querySelector('button')!;
  const menu = header.querySelector('nav')!;
  function showMenu(open: boolean) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('open', open);
  }
  toggle.addEventListener('click', () =>
    showMenu(!menu.classList.contains('open')),
  );
  header.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      showMenu(false);
      toggle.focus();
    }
  });
  header.addEventListener('focusout', (event) => {
    if (
      event.relatedTarget instanceof Node &&
      !header.contains(event.relatedTarget)
    )
      showMenu(false);
  });
  document.addEventListener('click', (event) => {
    if (
      event.target instanceof Node &&
      !toggle.contains(event.target) &&
      menu.classList.contains('open')
    )
      showMenu(false);
  }, { signal });
  document
    .querySelector('[data-print]')
    ?.addEventListener('click', () => window.print());

  const clock = document.querySelector('[data-clock]');
  if (clock) {
    const formatter = new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone: 'Asia/Karachi',
    });
    let timer = 0;
    const tick = () => {
      clearTimeout(timer);
      if (document.hidden) return;
      clock.textContent = formatter.format(new Date());
      timer = window.setTimeout(tick, 60000 - (Date.now() % 60000));
    };
    tick();
    document.addEventListener('visibilitychange', tick, { signal });
    signal.addEventListener('abort', () => clearTimeout(timer));
  }

  const choices = document.querySelectorAll<HTMLButtonElement>('.choices button');
  choices.forEach((button) =>
    button.addEventListener('click', () => {
      choices.forEach((choice) => {
        choice.setAttribute('aria-pressed', String(button === choice));
        document.getElementById(choice.getAttribute('aria-controls')!)!.hidden =
          button !== choice;
      });
    }),
  );

  const form = document.querySelector<HTMLFormElement>(
    'form[action="/api/contact"]',
  );
  if (form) {
    const submit = form.querySelector('button')!;
    const label = submit.querySelector('span')!;
    const status = form.querySelector('[role=status]')!;
    const error = form.querySelector('[role=alert]')!;
    form.addEventListener('input', () => {
      status.textContent = '';
      error.textContent = '';
    });
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (submit.disabled) return;
      const payload = Object.fromEntries(new FormData(form));
      error.textContent = status.textContent = '';
      submit.disabled = true;
      label.textContent = 'Sending…';
      try {
        const result = await fetch(form.action, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (
          !result.ok ||
          !result.headers.get('content-type')?.includes('application/json')
        ) {
          const minutes = Math.ceil(
            Number(result.headers.get('Retry-After') || 600) / 60,
          );
          error.textContent =
            result.status === 429
              ? 'Please try again in ' + minutes + ' min or email me directly.'
              : result.status === 400
                ? 'Check your email and enter a message of at least 10 characters.'
                : 'I couldn’t receive your message. Please try email instead.';
          return;
        }
        form.reset();
        status.textContent = 'Thanks, your message was sent.';
      } catch {
        error.textContent = 'Couldn’t connect. Try again or send an email.';
      } finally {
        submit.disabled = false;
        label.textContent = 'Send message';
      }
    });
  }

  // Older browsers without scroll timelines use one short entry animation.
  // No hidden initial state or scroll handler is required.
  if (
    !CSS.supports('animation-timeline: view()') &&
    'IntersectionObserver' in window
  ) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('entered');
        observer.unobserve(entry.target);
      }
    });
    document
      .querySelectorAll('.block,.cover.case,section.detail,.invite')
      .forEach((el) => observer.observe(el));
    signal.addEventListener('abort', () => observer.disconnect());
  }

  // Keep the portrait and its artwork on one plane while the pointer tilts it.
  const stage = document.querySelector<HTMLElement>('.portrait-stage');
  if (stage) {
    const motion = matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');
    stage.addEventListener('pointermove', (event) => {
      if (!motion.matches) return;
      const box = stage.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      stage.style.setProperty('--yaw', x * 16 + 'deg');
      stage.style.setProperty('--pitch', y * -12 + 'deg');
    });
    stage.addEventListener('pointerleave', () => {
      stage.style.removeProperty('--yaw');
      stage.style.removeProperty('--pitch');
    });
  }
}

let controls = new AbortController();
bindControls(controls.signal);

// NavLink and Link render real URLs in the static HTML. Reuse each page's
// pre-rendered markup and SEO tags without loading React in the browser.
let pending: AbortController | undefined;
let current = location.pathname;
const pageHead = 'title,link[rel="canonical"],meta[name="description"],meta[name="robots"],meta[property^="og:"],meta[name^="twitter:"],script[data-seo-jsonld]';

async function navigate(url: URL, back = false) {
  pending?.abort();
  const request = new AbortController();
  pending = request;
  try {
    const response = await fetch(url, { signal: request.signal });
    if (!response.ok || response.redirected) throw new Error('Use native navigation');
    const page = new DOMParser().parseFromString(await response.text(), 'text/html');
    const root = page.getElementById('root');
    if (!root?.querySelector('main') || !page.title) throw new Error('Missing page');
    if (request.signal.aborted) return;

    const swap = () => {
      if (request.signal.aborted) return;
      if (!back) {
        history.replaceState({ y: scrollY }, '', location.href);
        history.pushState(null, '', url);
      }
      current = url.pathname;
      controls.abort();
      document.querySelectorAll(pageHead).forEach(node => node.remove());
      document.head.append(...page.querySelectorAll(pageHead));
      document.getElementById('root')!.replaceWith(root);
      controls = new AbortController();
      bindControls(controls.signal);
      root.querySelector('main')!.focus({ preventScroll: true });
      const anchor = document.getElementById(url.hash.slice(1));
      if (anchor) anchor.scrollIntoView({ behavior: 'instant' });
      else window.scrollTo({ top: history.state?.y ?? 0, behavior: 'instant' });
    };
    if (document.startViewTransition) document.startViewTransition(swap);
    else swap();
  } catch {
    if (!request.signal.aborted) location.assign(url.href);
  }
}

document.addEventListener('click', event => {
  if (event.defaultPrevented || event.button || event.ctrlKey || event.metaKey ||
      event.shiftKey || event.altKey || !(event.target instanceof Element)) return;
  const link = event.target.closest<HTMLAnchorElement>('a[href^="/"]');
  if (!link || link.target || link.hasAttribute('download') || link.origin !== location.origin) return;
  event.preventDefault();
  void navigate(new URL(link.href));
});

window.addEventListener('popstate', () => {
  pending?.abort();
  if (location.pathname !== current) void navigate(new URL(location.href), true);
});
