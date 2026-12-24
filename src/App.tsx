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
import { sections } from './routes';
import { Hero } from './Hero';
import { Social, Profiles } from './Links';
import {
  ProjectImage,
  Projects,
  Bio,
  Stack,
  Services,
  Writing,
  Resume,
} from './Portfolio';
import { Contact } from './Contact';

function Header({ path }: { path: string }) {
  return (
    <header className="site-header container">
      <a href="/" className="logo">
        <img width="72" height="40" src="/favicon.svg" alt="Sabir Ali home" />
      </a>
      <button
        className="toggle"
        aria-controls="menu"
        aria-expanded="false"
        aria-label="Open menu"
      >
        <Menu />
        <X />
      </button>
      <nav id="menu" aria-label="Main">
        {sections.slice(0, -1).map(([href, label]) => (
          <a
            key={href}
            href={href}
            aria-current={path === href ? 'page' : undefined}
            className={
              path.startsWith('/projects/') && href === '/work'
                ? 'parent'
                : undefined
            }
          >
            {label}
          </a>
        ))}
      </nav>
      <a
        className="talk"
        href="/contact"
        aria-current={path === '/contact' ? 'page' : undefined}
      >
        Let’s talk <ArrowUpRight />
      </a>
    </header>
  );
}

function Home() {
  return (
    <>
      <Hero />
      <div className="container">
        <Projects home />
        <Services />
        <Bio home />
        <section className="block">
          <div className="row">
            <h2>Experience</h2>
            <a className="under" href="/experience">
              Full résumé <ArrowRight />
            </a>
          </div>
          {roles.map(([date, company, role]) => (
            <a className="entry job-row" href="/experience" key={company}>
              <small>{date}</small>
              <h3>{company}</h3>
              <span>{role}</span>
              <ArrowUpRight />
            </a>
          ))}
        </section>
      </div>
    </>
  );
}

function Work() {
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
            <button key={p.slug} aria-pressed={i === 0} aria-controls={p.id}>
              {p.title}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          {PROJECTS.map((current, i) => (
            <div
              key={current.id}
              id={current.id}
              className="comparison"
              hidden={i !== 0}
            >
              <div className="split engineering">
                <div>
                  <h3>Application architecture</h3>
                  <p>{current.architecture}</p>
                </div>
                <div>
                  <h3>Engineering challenge</h3>
                  <p>{current.challenges}</p>
                </div>
              </div>
              <a className="under" href={'/projects/' + current.slug}>
                View case study <ArrowRight />
              </a>
            </div>
          ))}
        </div>
      </section>
      <section className="block">
        <div className="row">
          <h2>GitHub projects</h2>
          <a className="under" href={PROFILE.github + '?tab=repositories'} target="_blank" rel="noopener noreferrer">
            Browse all <ArrowUpRight />
          </a>
        </div>
        {repositories.map(([repo, summary, tech]) => (
          <a
            className="entry repo"
            key={repo}
            href={PROFILE.github + '/' + repo} target="_blank" rel="noopener noreferrer"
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
        <a className="back" href="/work">
          <ArrowLeft /> All projects
        </a>
        <h1>{project.title}</h1>
        <p className="lead">{project.summary}</p>
        <div className="actions">
          <a className="primary" href={project.links?.github} target="_blank" rel="noopener noreferrer">
            <Github /> Source code
          </a>
          <a className="secondary" href={project.links?.live} target="_blank" rel="noopener noreferrer">
            Live site <ArrowUpRight />
          </a>
        </div>
        <div className={'cover case ' + project.id}>
          <ProjectImage project={project} detail />
        </div>
      </section>
      {Object.entries({
        'The problem': project.problem,
        'My approach': project.solution,
        'Engineering challenge': project.challenges,
      }).map(([title, value]) => (
        <section className="detail" key={title}>
          <h2>{title}</h2>
          <p>{value}</p>
        </section>
      ))}
      <section className="detail">
        <h2>Architecture</h2>
        <div>
          <p>{project.architecture}</p>
          <ul className="tags">
            {project.stack.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </section>
      <a className="under next" href={'/projects/' + next.slug}>
        Next project · {next.title}
        <ArrowRight />
      </a>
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
          <button className="under" data-print="">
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
      <a className="primary" href="/">
        Back home <ArrowRight />
      </a>
    </div>
  );
}

export default function App({ path }: { path: string }) {
  return (
    <div className="wrap">
      <a href="#content" className="skip">
        Skip to content
      </a>
      <Header path={path} />
      <main
        id="content"
        className={path === '/' ? 'home' : 'page'}
        tabIndex={-1}
      >
        <Page path={path} />
      </main>
      <footer className="container">
        {path !== '/contact' && (
          <a className="invite" href="/contact">
            Let’s talk <ArrowUpRight />
          </a>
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
