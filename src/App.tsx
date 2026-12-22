import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  Menu,
  X,
  Github,
  Linkedin,
  MapPin,
  Printer,
} from 'lucide-react';
import { PROJECTS, roles, tools, repositories } from '../data';
import { PROFILE } from './config/profile';
import { Analytics } from './components/Common/Analytics';
import { SEO } from './components/Common/SEO';
import { metadata, sections } from './routes';
import { Sculpture } from './Sculpture';
import { Contact } from './Contact';

function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header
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
        <img width="36" height="36" src="/favicon.svg" alt="" />
        Sabir Ali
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

function Social() {
  return (
    <div className="social">
      <a href={PROFILE.github}>
        <Github />
        GitHub
      </a>
      <a href={PROFILE.linkedin}>
        <Linkedin />
        LinkedIn
      </a>
    </div>
  );
}

function Projects() {
  return (
    <div className="projects">
      {PROJECTS.map((p) => (
        <Link key={p.id} to={'/projects/' + p.slug} className="project">
          <div className={'cover ' + p.id}>
            <img
              src={p.image}
              width={p.width}
              height={p.height}
              alt=""
              loading="lazy"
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
  );
}

function Home() {
  return (
    <>
      <div className="hero">
        <div className="intro">
          <div className="location">
            <MapPin /> Chakwal, Pakistan
          </div>
          <h1>
            Sabir <em>Ali</em>
            <span>.</span>
          </h1>
          <h2>
            Full-stack engineer <em>&amp;</em> product builder
          </h2>
          <p className="lead">
            I build web and mobile products, from the first screen to the API
            behind it. I’m also a co-founder of{' '}
            <a href="https://github.com/BrandUpCrew">BrandUpCrew</a>.
          </p>
          <div className="actions">
            <Link className="primary" to="/work">
              View my work <ArrowRight />
            </Link>
            <Link to="/about" className="under">
              About me <ArrowUpRight />
            </Link>
          </div>
          <Social />
        </div>
        <Sculpture />
      </div>
      <section className="featured">
        <div className="row">
          <h2>
            Selected <em>work</em>
          </h2>
          <Link to="/work" className="under">
            All projects <ArrowRight />
          </Link>
        </div>
        <Projects />
      </section>
    </>
  );
}

function Work() {
  return (
    <div className="inner">
      <p className="eyebrow">Project portfolio</p>
      <h1>
        Selected <em>work.</em>
      </h1>
      <Projects />
      <section>
        <div className="row">
          <h2>
            More on <em>GitHub</em>
          </h2>
          <a className="under" href={PROFILE.github + '?tab=repositories'}>
            Browse all <ArrowUpRight />
          </a>
        </div>
        {repositories.map(([repo, summary, tech]) => (
          <a key={repo} className="repo" href={PROFILE.github + '/' + repo}>
            <strong>{repo.replaceAll('-', ' ')}</strong>
            <span>{summary}</span>
            <small>{tech}</small>
            <ArrowUpRight />
          </a>
        ))}
      </section>
    </div>
  );
}

function CaseStudy({ index }: { index: number }) {
  const project = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  return (
    <article className="inner">
      <Link to="/work" className="back">
        <ArrowLeft /> All projects
      </Link>
      <h1>{project.title}</h1>
      <p className="lead">{project.description}</p>
      <div className="actions">
        <a className="primary" href={project.links?.github}>
          <Github /> Source code
        </a>
        <a className="under" href={project.links?.live}>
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
      {Object.entries({
        'The problem': project.problem,
        'My approach': project.solution,
        Architecture: project.architecture,
        'Engineering challenge': project.challenges,
        Technology: project.stack.join(' · '),
      }).map(([name, value]) => (
        <div className="detail" key={name}>
          <h3>{name}</h3>
          <p>{value}</p>
        </div>
      ))}
      <Link to={'/projects/' + next.slug} className="under">
        Next project · {next.title}
        <ArrowRight />
      </Link>
    </article>
  );
}

function About() {
  return (
    <div className="inner">
      <div className="split">
        <div>
          <p className="eyebrow">About me</p>
          <h1>
            I’m <em>Sabir.</em>
          </h1>
          <p className="lead">
            I’m a full-stack engineer based in Chakwal, Pakistan, and a
            co-founder of{' '}
            <a href="https://github.com/BrandUpCrew">BrandUpCrew</a>.
          </p>
          <p>
            I started out building tools for wallet transfers and referrals.
            That work still shapes how I design a screen. After someone clicks
            “Pay”, can they tell what happened? What if the connection drops?
          </p>
          <p>
            These days I work across React interfaces, Node.js APIs and
            databases. I’ve also built a mobile store with React Native and
            integrated Gemini into a credit-based web app.
          </p>
          <Link className="under" to="/experience">
            My experience <ArrowRight />
          </Link>
        </div>
        <img
          className="portrait"
          src="/Sabir.webp"
          alt="Portrait of Sabir Ali"
        />
      </div>
      <section>
        <h2>
          Tools I <em>use</em>
        </h2>
        {tools.map(([label, items]) => (
          <div className="detail" key={label}>
            <h3>{label}</h3>
            <p>{items}</p>
          </div>
        ))}
      </section>
      <div className="actions">
        <a className="under" href={PROFILE.devto}>
          DEV Community <ArrowUpRight />
        </a>
        <a className="under" href={PROFILE.substack}>
          Substack <ArrowUpRight />
        </a>
      </div>
    </div>
  );
}

function Experience() {
  return (
    <div className="inner">
      <p className="eyebrow">Career</p>
      <h1>
        Experience<em>.</em>
      </h1>
      <div className="print-only">
        Sabir Ali · Full-stack engineer · Co-founder of BrandUpCrew ·{' '}
        {PROFILE.email} · {PROFILE.linkedin}
      </div>
      <button className="under" onClick={() => window.print()}>
        <Printer /> Print / Save résumé
      </button>
      <section className="history">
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
      <section>
        <h2>
          Education <em>&amp;</em> training
        </h2>
        {[
          [
            '2024',
            'MERN Stack Development Specialist',
            'NexusBerry Training & Solutions',
          ],
          [
            '2023',
            'Full Stack Web Developer Certification',
            'Ehunar Organization',
          ],
          ['2021', 'Computer science coursework', 'The Superior College'],
          [
            '2019 – 2021',
            'Matriculation in Computer Science',
            'Jinnah Public High School',
          ],
        ].map(([year, course, school]) => (
          <div className="detail" key={school}>
            <small>{year}</small>
            <div>
              <h3>{course}</h3>
              <p>{school}</p>
            </div>
          </div>
        ))}
      </section>
      <div className="print-only">
        {tools.map(([name, list]) => (
          <p key={name}>
            {name} — {list}
          </p>
        ))}
      </div>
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
    <div className="inner">
      <p className="eyebrow">404</p>
      <h1>
        Page <em>missing.</em>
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
    if (previous.current !== path) {
      previous.current = path;
      window.scrollTo(0, 0);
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
      <main id="content" key={'page' + path} tabIndex={-1}>
        <Page path={path} />
      </main>
      <footer>
        {path !== '/contact' && (
          <Link className="invite" to="/contact">
            Get in <em>touch</em> <ArrowUpRight />
          </Link>
        )}
        <div className="row">
          <a href={'mailto:' + PROFILE.email}>{PROFILE.email}</a>
          <Social />
        </div>
      </footer>
    </div>
  );
}
