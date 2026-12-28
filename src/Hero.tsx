import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, Download, Globe2 } from 'lucide-react';
import { Social } from './Links';

export function LocalTime() {
  return (
    <span className="time">
      <Globe2 /> Pakistan <i />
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
      <svg className="medallion" viewBox="-300 -300 600 600" aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => (
          <rect key={i} transform={`rotate(${i * 18})`} x="-33" y="-298" width="66" height="596" rx="7" />
        ))}
      </svg>
      <div className="portrait-window">
        <div className="portrait-frame">
          <img
            className="hero-portrait"
            src="/Sabir-current.png"
            width={992}
            height={1030}
            alt="Sabir Ali"
            fetchPriority="high"
          />
        </div>
      </div>
      <svg className="seal" viewBox="-65 -65 130 130" aria-hidden="true">
        <circle r="63" fill="#171715" stroke="#faf7ee" strokeWidth="3" />
        <path id="ring" d="M0,-45 a45,45 0 1,1 0,90 a45,45 0 1,1 0,-90" fill="none" />
        <text fill="white" fontSize="11" fontWeight="700" letterSpacing="1.7">
          <textPath href="#ring" textLength="281">FULL-STACK • ENGINEER • SABIR ALI • </textPath>
        </text>
        <path d="M-15 -11L-28 0L-15 11M15 -11L28 0L15 11M6 -19L-6 19"
          stroke="#ff682e" strokeWidth="5" fill="none" />
      </svg>
      <svg className="sketch" viewBox="0 0 130 90" fill="none" aria-hidden="true">
        <path d="M5 8 Q13 44 46 43 C82 42 68 4 49 25 S51 92 120 64 M98 53L122 63L104 82"
          stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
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
            Sabir <em>Ali</em><span>.</span>
          </h1>
          <p className="job">Full-Stack Engineer</p>
          <p className="lead">
            I build web and mobile apps, from the interfaces people use to the APIs that power them.
          </p>
          <div className="actions">
            <Link className="primary" to="/work">
              View my work <ArrowUpRight />
            </Link>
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
