import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Globe2,
  Pause,
  Play,
} from 'lucide-react';
import { useReducedMotion } from './hooks/useReducedMotion';
import { Social } from './Links';

const clock = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Karachi',
  hour: '2-digit',
  minute: '2-digit',
  hour12: true,
});
export function LocalTime() {
  const [time, setTime] = useState('PKT');
  useEffect(() => {
    const update = () => setTime(clock.format(new Date()));
    update();
    const id = window.setInterval(update, 15000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="time">
      <Globe2 /> Chakwal, Pakistan <i />
      {time}
    </span>
  );
}

function Space({ still }: { still: boolean }) {
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const scene = stage.current;
    if (!scene || still) return;
    let frame = 0;
    const draw = () => {
      frame = 0;
      const h = scene.offsetHeight;
      const progress = Math.min(
        1,
        Math.max(0, -scene.getBoundingClientRect().top / h),
      );
      scene.style.setProperty('--flight', String(progress));
    };
    const scroll = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const aim = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      scene.style.setProperty('--x', String(e.clientX / innerWidth - 0.5));
      scene.style.setProperty('--y', String(e.clientY / innerHeight - 0.5));
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        window.addEventListener('scroll', scroll, { passive: true });
        window.addEventListener('pointermove', aim);
        scroll();
      } else {
        window.removeEventListener('scroll', scroll);
        window.removeEventListener('pointermove', aim);
      }
    });
    observer.observe(scene);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('pointermove', aim);
    };
  }, [still]);
  return (
    <div aria-hidden="true" className="space" ref={stage}>
      <img
        className="earth"
        src="/orbit.webp"
        alt=""
        fetchPriority="high"
        width="1672"
        height="941"
      />
      <div className="depth">
        {Array.from({ length: 85 }, (_, i) => (
          <i
            key={i}
            style={{
              left: ((i * 79.8) % 101) + '%',
              top: ((i * i * 71.7) % 99) + '%',
              transform: 'translateZ(' + ((i % 9) * 38 - 170) + 'px)',
              opacity: 0.12 + (i % 7) * 0.09,
            }}
          />
        ))}
      </div>
      <div className="drift">
        <div className="traveller">
          <svg viewBox="0 0 1000 1000" fill="none">
            <defs>
              <linearGradient id="cord" x1="0" y1="0" x2="1" y2="0">
                <stop stopColor="#405770" />
                <stop offset=".23" stopColor="#b1d1ff" />
                <stop offset=".6" stopColor="#5273a7" />
                <stop offset="1" stopColor="#8dbafa" />
              </linearGradient>
              <path
                id="path"
                d="M500 305 C860 415 768 52 1040 96 S1210 500 1590 183"
              />
            </defs>
            <use href="#path" stroke="#132341" strokeWidth="11" />
            <use href="#path" stroke="url(#cord)" strokeWidth="7" y="-2" />
            <use
              href="#path"
              stroke="#07142e"
              strokeOpacity=".48"
              strokeWidth="10"
              strokeDasharray="2 4"
            />
          </svg>
          <img
            src="/explorer.webp"
            width="1247"
            height="1261"
            alt=""
            fetchPriority="high"
          />
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  return (
    <section className="hero" data-still={paused || reduced}>
      <Space still={paused || reduced} />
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
        <div className="bar">
          <Social />
          <a className="scroll" href="#selected">
            <ArrowDown /> Scroll to explore
          </a>
          <div className="controls">
            <LocalTime />
            {!reduced && (
              <button
                aria-label={paused ? 'Play animation' : 'Pause animation'}
                onClick={() => setPaused(!paused)}
              >
                {paused ? <Play /> : <Pause />}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
