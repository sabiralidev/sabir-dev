import { ArrowDown, ArrowUpRight, Download, Globe2 } from 'lucide-react';
import { Social } from './Links';

export function LocalTime() {
  return (
    <span className="time">
      <Globe2 /> Chakwal, Pakistan <i />
      <span data-clock="">PKT</span>
    </span>
  );
}

// This vector silhouette follows the original 992 × 1030 portrait.
// Keep the photograph intact and put the depth effects behind it.
function Portrait() {
  return (
    <div className="portrait-stage">
      <svg className="stencil" aria-hidden="true" width="0" height="0">
        <defs>
          <clipPath id="silhouette" clipPathUnits="objectBoundingBox">
            <path
              transform="scale(.001008064516 .000970873786)"
              d="
           M0 896 Q0 885 12 868 L10 844 Q12 807 21 790 Q25 783 41 782
           Q54 771 164 729 L304 670 Q334 649 343 630 Q350 612 362 596 L361 549
           L356 544 L352 550 L351 546 L346 550 L344 544 L340 547 L337 531 L334 538 L334 522 L331 527 Q329 509 332 498 L329 502 L330 482 L327 476 L328 468
           C318 467 312 432 307 412 Q301 386 309 365 L304 357 L310 337
           Q295 330 279 298 L273 292 L271 302 Q260 284 285 224 L284 216
           Q303 187 318 173 Q348 149 370 146 Q405 112 427 113
           C459 98 464 72 515 86 Q594 105 622 144 Q670 155 699 227
           Q716 267 705 300 L708 305 L702 330 L697 325 Q689 339 687 356 L685 353 L676 386
           Q691 398 673 455 Q667 479 660 483 L656 504 L651 516 L654 515
           L642 543 L637 540 L629 565 L626 559 L612 580
           Q627 594 640 617 L689 649 Q724 658 835 693
           Q949 727 966 734 Q986 732 992 760 L992 1030 L0 1030Z"
            />
          </clipPath>
        </defs>
      </svg>
      <div className="medallion" aria-hidden="true" />
      <svg
        className="traces"
        viewBox="0 0 600 600"
        fill="none"
        aria-hidden="true"
      >
        <path
          stroke="#adf7e4"
          strokeOpacity=".28"
          transform="rotate(-32 300 336)"
          d="M-65 336A365 104 0 0 1 665 336"
        />
      </svg>
      <div className="portrait-window">
        <div className="portrait-frame">
          <img
            className="hero-portrait"
            src="/Sabir.webp"
            width={992}
            height={1030}
            alt="Sabir Ali"
            fetchPriority="high"
          />
        </div>
      </div>
      <svg
        className="traces"
        viewBox="0 0 600 600"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="glint" x1="0" x2="1" y1="0" y2="0.1">
            <stop stopColor="#c2ffec" stopOpacity=".55" />
            <stop offset=".52" stopColor="#c2ffec" stopOpacity=".12" />
            <stop offset="1" stopColor="#c2ffec" stopOpacity=".7" />
          </linearGradient>
          <path
            id="sparkle"
            d="M0 -24C2 -5 5 -2 21 0C5 2 2 5 0 24C-2 5 -5 2 -21 0C-5 -2 -2 -5 0 -24Z"
          />
        </defs>
        <path
          stroke="url(#glint)"
          transform="rotate(-32 300 336)"
          d="M665 336A365 104 0 0 1 -65 336"
        />
        <use
          href="#sparkle"
          fill="#9affdc"
          transform="translate(53 144) scale(1.25)"
        />
        <use
          href="#sparkle"
          fill="#f8fffe"
          transform="translate(89 117) scale(.5)"
        />
        <use
          href="#sparkle"
          fill="#f8fffe"
          transform="translate(538 283) scale(.89)"
        />
        <circle cx="120" cy="535" r="5" fill="#9affdc" />
      </svg>
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero">
      <div className="container hero-body">
        <div className="intro">
          <div className="eyebrow">Hello, I’m</div>
          <h1>
            Sabir Ali<span>.</span>
          </h1>
          <p className="job">Full-Stack Engineer</p>
          <p className="lead">
            I build web and mobile products, from the first screen to the API
            behind it.
          </p>
          <div className="actions">
            <a className="primary" href="/work">
              View my work <ArrowUpRight />
            </a>
            <a
              className="secondary"
              href="/Sabir%20Resume.pdf"
              download="Sabir Ali - Resume.pdf"
            >
              Download CV <Download />
            </a>
          </div>
        </div>
        <Portrait />
        <div className="bar">
          <Social />
          <a className="scroll" href="#selected">
            <ArrowDown /> Scroll to explore
          </a>
          <LocalTime />
        </div>
      </div>
    </section>
  );
}
