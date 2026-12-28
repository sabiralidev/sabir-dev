import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  AppWindow,
  Smartphone,
  Server,
  BookOpen,
  Download,
} from 'lucide-react';
import { PROJECTS, services, tools, articles } from '../data';
import type { Project } from '../types';
import { PROFILE } from './config/profile';

export function ProjectImage({
  project,
  detail = false,
  lazy = false,
}: {
  project: Project;
  detail?: boolean;
  lazy?: boolean;
}) {
  const { image, width, height, title, id } = project;
  const srcSet = import.meta.env.PROD
    ? [
        '/thumbs/' + id + '-480.webp 480w',
        '/thumbs/' + id + '-800.webp 800w',
        image + ' ' + width + 'w',
      ].join(', ')
    : undefined;
  return (
    <img
      src={image}
      width={width}
      height={height}
      srcSet={srcSet}
      sizes={
        detail
          ? '(max-width: 740px) 73vw, min(70vw, 1082px)'
          : '(max-width: 740px) 77vw, min(37vw, 558px)'
      }
      alt={title + ' homepage'}
      decoding="async"
      loading={lazy ? 'lazy' : 'eager'}
    />
  );
}

export function Projects({ home = false }: { home?: boolean }) {
  return (
    <section id="selected" className="block">
      <div className="row">
        <h2>{home ? 'Selected work' : 'Case studies'}</h2>
        {home && (
          <Link className="under" to="/work">
            All projects <ArrowRight />
          </Link>
        )}
      </div>
      <div className="projects">
        {PROJECTS.map((p) => (
          <Link key={p.id} to={'/projects/' + p.slug} className="project">
            <div className={'cover ' + p.id}>
              <ProjectImage project={p} lazy={home} />
            </div>
            <div className="row">
              <h3>{p.title}</h3>
              <ArrowUpRight />
            </div>
            <p>
              {p.category} · {p.stack.slice(0, 2).join(' · ')}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}

const icons = [AppWindow, Smartphone, Server];
export function Services() {
  return (
    <section className="block">
      <h2>What I build</h2>
      <div className="services">
        {services.map(([name, text], i) => {
          const Icon = icons[i];
          return (
            <div key={name}>
              <Icon />
              <span className="service-model" aria-hidden="true">
                <i /><i /><i />
              </span>
              <h3>{name}</h3>
              <p>{text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function Writing() {
  return (
    <section className="block">
      <div className="row">
        <h2>Writing</h2>
        <a className="under" href={PROFILE.substack} target="_blank" rel="noopener noreferrer">
          Substack <ArrowUpRight />
        </a>
      </div>
      {articles.map(([title, slug]) => (
        <a
          key={slug}
          href={PROFILE.devto + '/' + slug} target="_blank" rel="noopener noreferrer"
          className="entry article"
        >
          <BookOpen />
          <h3>{title}</h3>
          <small>DEV · 1 min read</small>
          <ArrowUpRight />
        </a>
      ))}
    </section>
  );
}

export function Stack() {
  return (
    <section className="block">
      <h2>My toolkit</h2>
      {tools.map(([label, list]) => (
        <div className="detail" key={label}>
          <h3>{label}</h3>
          <ul className="tags">
            {list.split(', ').map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

export function Bio({ home = false }: { home?: boolean }) {
  return (
    <section className={home ? 'block split bio' : 'mast split bio'}>
      {home ? (
        <div className="bio-art">
          <div className="eyebrow">About me</div>
          <h2>
            Behind the code<span>.</span>
          </h2>
          <svg aria-hidden="true" viewBox="0 0 500 160" preserveAspectRatio="none">
            {Array.from({ length: 17 }, (_, i) => (
              <path
                key={i}
                pathLength="100"
                d={`M-5 ${45 + i * 8} C160 ${220 - i * 6} 340 ${115 - i * 7} 505 ${12 + i * 9}`}
              />
            ))}
          </svg>
        </div>
      ) : (
        <img
          className="portrait"
          src="/Sabir-current.png"
          width={992}
          height={1030}
          alt="Sabir Ali"
          fetchPriority="high"
        />
      )}
      <div>
        {!home && (
          <>
            <div className="eyebrow">About me</div>
            <h1>
              I'm Sabir<span>.</span>
            </h1>
          </>
        )}
        <p className="lead">
          I’m a full-stack engineer based in Pakistan, and a co-founder
          of <a href="https://brandupcrew.com" target="_blank" rel="noopener noreferrer">BrandUpCrew</a>.
        </p>
        <p>
          I started out building tools for wallet transfers and referrals. That
          work still shapes how I design a screen. After someone taps “Pay”, can
          they tell what happened? What if the connection drops?
        </p>
        <div className="actions">
          <Link className="under" to={home ? '/about' : '/experience'}>
            {home ? 'More about me' : 'My experience'}
            <ArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Resume() {
  return (
    <a
      className="primary"
      href="/Sabir%20Resume.pdf"
      download="Sabir Ali - Resume.pdf"
    >
      Download CV <Download />
    </a>
  );
}
