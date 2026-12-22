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
import { PROFILE } from './config/profile';
import { Sculpture } from './Sculpture';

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
              <img
                src={p.image}
                width={p.width}
                height={p.height}
                alt={p.title + ' homepage'}
                loading={home ? 'lazy' : 'eager'}
              />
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
        <a className="under" href={PROFILE.substack}>
          Substack <ArrowUpRight />
        </a>
      </div>
      {articles.map(([title, slug]) => (
        <a
          key={slug}
          href={PROFILE.devto + '/' + slug}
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

export function Stack({ home = false }: { home?: boolean }) {
  return (
    <section className="block split stack">
      <div>
        <h2>{home ? 'What I build' : 'My toolkit'}</h2>
        {(home ? services : tools).map(([label, list]) => (
          <div className="tool" key={label}>
            <h3>{label}</h3>
            <p>{list}</p>
          </div>
        ))}
      </div>
      <Sculpture />
    </section>
  );
}

export function Bio({ home = false }: { home?: boolean }) {
  const Title = home ? 'h2' : 'h1';
  return (
    <section className={home ? 'block split bio' : 'mast split bio'}>
      <img
        className={home ? 'hero-portrait' : 'portrait'}
        src="/Sabir.webp"
        width={992}
        height={1030}
        alt="Sabir Ali"
        fetchPriority="high"
      />
      <div>
        <div className="eyebrow">About me</div>
        <Title>
          I'm Sabir<span>.</span>
        </Title>
        <p className="lead">
          I’m a full-stack engineer based in Chakwal, Pakistan, and a co-founder
          of <a href="https://github.com/BrandUpCrew">BrandUpCrew</a>.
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
