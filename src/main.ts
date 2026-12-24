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
});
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
  document.addEventListener('visibilitychange', tick);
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
}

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
