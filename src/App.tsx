import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  Menu,
  X,
  Github,
  ArrowUp,
  Printer,
} from 'lucide-react';
import {
  PROJECTS,
  roles,
  repositories,
  education,
  certificates,
  tools,
} from '../data';
import { PROFILE } from './config/profile';
import { Analytics } from './components/Common/Analytics';
import { SEO } from './components/Common/SEO';
import { metadata, sections } from './routes';
import { Hero } from './Orbit';
import { Social, Profiles } from './Links';
import { Projects, Bio, Stack, Services, Writing, Resume } from './Portfolio';
import { Contact } from './Contact';

function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header
      className="site-header container"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <Link to="/" className="logo" onClick={() => setOpen(false)}>
        <img width="72" height="40" src="/favicon.svg" alt="Sabir Ali home" />
      </Link>
      <button
        ref={toggle}
        className="toggle"
        aria-controls="menu"
        aria-expanded={open}
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav id="menu" className={open ? 'open' : ''} aria-label="Main">
        {sections.slice(0, -1).map(([href, label]) => (
          <NavLink
            key={href}
            to={href}
            className={
              path.startsWith('/projects/') && href === '/work' ? 'parent' : ''
            }
            onClick={() => setOpen(false)}
          >
            {label}
          </NavLink>
        ))}
      </nav>
      <Link className="talk" to="/contact" onClick={() => setOpen(false)}>
        Let’s talk <ArrowUpRight />
      </Link>
    </header>
  );
}

function Home() {
  return (
    <>
      <Hero />
      <div className="container">
        <Projects home />
        <Stack home />
        <Bio home />
        <section className="block">
          <div className="row">
            <h2>Experience</h2>
            <Link className="under" to="/experience">
              Full résumé <ArrowRight />
            </Link>
          </div>
          {roles.map(([date, company, role]) => (
            <Link className="entry job-row" to="/experience" key={company}>
              <small>{date}</small>
              <h3>{company}</h3>
              <span>{role}</span>
              <ArrowUpRight />
            </Link>
          ))}
        </section>
        <Writing />
      </div>
    </>
  );
}

function Work() {
  const [selection, setSelection] = useState(0);
  const current = PROJECTS[selection];
  return (
    <div className="container inner">
      <section className="mast">
        <div className="eyebrow">Project portfolio</div>
        <h1>
          My work<span>.</span>
        </h1>
        <p className="lead">
          From a shopper’s first order to a team’s monthly reports, here’s how I
          build for the people on both sides of a screen.
        </p>
      </section>
      <Projects />
      <section className="block">
        <h2>Behind the interface</h2>
        <div className="choices" role="group" aria-label="Choose a project">
          {PROJECTS.map((p, i) => (
            <button
              key={p.slug}
              aria-pressed={i === selection}
              onClick={() => setSelection(i)}
            >
              {p.title}
            </button>
          ))}
        </div>
        <div className="split engineering" aria-live="polite">
          <div>
            <h3>Application architecture</h3>
            <p>{current.architecture}</p>
          </div>
          <div>
            <h3>Engineering challenge</h3>
            <p>{current.challenges}</p>
          </div>
        </div>
        <Link className="under" to={'/projects/' + current.slug}>
          View case study <ArrowRight />
        </Link>
      </section>
      <section className="block">
        <div className="row">
          <h2>GitHub projects</h2>
          <a className="under" href={PROFILE.github + '?tab=repositories'}>
            Browse all <ArrowUpRight />
          </a>
        </div>
        {repositories.map(([repo, summary, tech]) => (
          <a
            className="entry repo"
            key={repo}
            href={PROFILE.github + '/' + repo}
          >
            <h3>{repo.replaceAll('-', ' ')}</h3>
            <p>{summary}</p>
            <small>{tech}</small>
            <ArrowUpRight />
          </a>
        ))}
      </section>
      <Services />
    </div>
  );
}

function CaseStudy({ index }: { index: number }) {
  const project = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  return (
    <article className="container inner">
      <section className="mast">
        <Link className="back" to="/work">
          <ArrowLeft /> All projects
        </Link>
        <h1>{project.title}</h1>
        <p className="lead">{project.summary}</p>
        <div className="actions">
          <a className="primary" href={project.links?.github}>
            <Github /> Source code
          </a>
          <a className="secondary" href={project.links?.live}>
            Live site <ArrowUpRight />
          </a>
        </div>
        <div className={'cover case ' + project.id}>
          <img
            src={project.image}
            alt={project.title + ' homepage'}
            width={project.width}
            height={project.height}
          />
        </div>
      </section>
      {Object.entries({
        'The problem': project.problem,
        'My approach': project.solution,
        Architecture: project.architecture,
        'Engineering challenge': project.challenges,
      }).map(([title, value]) => (
        <section className="detail" key={title}>
          <h2>{title}</h2>
          <p>{value}</p>
        </section>
      ))}
      <section className="detail">
        <h2>Technology</h2>
        <ul className="tags">
          {project.stack.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>
      <Link className="under next" to={'/projects/' + next.slug}>
        Next project · {next.title}
        <ArrowRight />
      </Link>
    </article>
  );
}

function About() {
  return (
    <div className="container inner">
      <Bio />
      <section className="block">
        <h2>How I work</h2>
        <div className="services">
          <div>
            <small>01</small>
            <h3>Map the decisions</h3>
            <p>
              For a wallet transfer, the sender wants a receipt. An
              administrator needs a record they can review. I sketch both paths
              before building either screen.
            </p>
          </div>
          <div>
            <small>02</small>
            <h3>Follow the data</h3>
            <p>
              I trace each action through the interface, the API and the
              database. In a store, that means following one size selection all
              the way to the final order.
            </p>
          </div>
          <div>
            <small>03</small>
            <h3>Check the edge cases</h3>
            <p>
              What if a payment arrives late or a job runs twice? I look for
              ways to keep the result clear and give the user a safe next step.
            </p>
          </div>
        </div>
      </section>
      <Stack />
      <Writing />
      <Profiles />
    </div>
  );
}

function Experience() {
  return (
    <div className="container inner experience">
      <section className="mast">
        <div className="eyebrow">Career</div>
        <h1>
          Experience<span>.</span>
        </h1>
        <p className="lead">
          I’ve worked on financial tools, AI features and public-sector
          reporting systems, both on site and remotely.
        </p>
        <div className="print-only">
          Sabir Ali · Full-stack engineer · Co-founder of BrandUpCrew ·{' '}
          {PROFILE.email} · {PROFILE.linkedin}
        </div>
        <div className="actions">
          <Resume />
          <button className="under" onClick={() => window.print()}>
            <Printer /> Print résumé
          </button>
        </div>
      </section>
      <section className="block">
        <h2>Work history</h2>
        {roles.map(([date, company, title, place, summary]) => (
          <div className="detail" key={company}>
            <small>{date}</small>
            <div>
              <h3>{company}</h3>
              <strong>
                {title} · {place}
              </strong>
              <p>{summary}</p>
            </div>
          </div>
        ))}
      </section>
      <section className="block">
        <h2>Technical skills</h2>
        {tools.map(([name, value]) => (
          <div key={name} className="detail">
            <h3>{name}</h3>
            <p>{value}</p>
          </div>
        ))}
      </section>
      {Object.entries({
        Education: education,
        Certifications: certificates,
      }).map(([title, items]) => (
        <section key={title} className="block">
          <h2>{title}</h2>
          {items.map(([year, course, school]) => (
            <div className="detail" key={school}>
              <small>{year}</small>
              <div>
                <h3>{course}</h3>
                <p>{school}</p>
              </div>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}

function Page({ path }: { path: string }) {
  if (path === '/') return <Home />;
  if (path === '/work') return <Work />;
  if (path === '/about') return <About />;
  if (path === '/experience') return <Experience />;
  if (path === '/contact') return <Contact />;
  const index = PROJECTS.findIndex((p) => path === '/projects/' + p.slug);
  if (index !== -1) return <CaseStudy index={index} />;
  return (
    <div className="inner container mast">
      <p className="eyebrow">404</p>
      <h1>
        Page missing<span>.</span>
      </h1>
      <Link className="primary" to="/">
        Back home <ArrowRight />
      </Link>
    </div>
  );
}

const legacy: Record<string, string> = {
  projects: '/work',
  about: '/about',
  skills: '/about',
  approach: '/about',
  experience: '/experience',
  contact: '/contact',
};
export default function App() {
  const { pathname, hash } = useLocation();
  const path = pathname.replace(/\/+$/, '') || '/';
  const navigate = useNavigate();
  const previous = useRef(path);
  useEffect(() => {
    const id = hash.slice(1);
    if (path === '/' && Object.hasOwn(legacy, id)) {
      navigate(legacy[id], { replace: true });
      return;
    }
    if (id && document.getElementById(id)) {
      previous.current = path;
      document.getElementById(id)?.scrollIntoView();
      return;
    }
    if (previous.current !== path) {
      previous.current = path;
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      document.querySelector('main')?.focus({ preventScroll: true });
    }
  }, [path, hash, navigate]);
  return (
    <div className="wrap">
      <Analytics />
      <SEO {...metadata(path)} />
      <a href="#content" className="skip">
        Skip to content
      </a>
      <Header key={path} path={path} />
      <main
        id="content"
        className={path === '/' ? 'home' : 'page'}
        key={'page' + path}
        tabIndex={-1}
      >
        <Page path={path} />
      </main>
      <footer className="container">
        {path !== '/contact' && (
          <Link className="invite" to="/contact">
            Let’s talk <ArrowUpRight />
          </Link>
        )}
        <div className="row">
          <a href={'mailto:' + PROFILE.email}>{PROFILE.email}</a>
          <Social />
          <a href="#content" className="under">
            Back to top <ArrowUp />
          </a>
        </div>
      </footer>
    </div>
  );
}
