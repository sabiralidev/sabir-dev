import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Profiles } from './Links';
import { LocalTime } from './Hero';
import { PROFILE } from './config/profile';

export function Contact() {
  return (
    <div className="container inner">
      <div className="contact split mast">
        <section>
          <div className="eyebrow">Contact</div>
          <h1>
            Let’s talk<span>.</span>
          </h1>
          <p className="lead">
            Have a project in mind or an engineering role to discuss? Tell me
            what you’re building.
          </p>
          <a className="under" href={'mailto:' + PROFILE.email}>
            {PROFILE.email} <ArrowUpRight />
          </a>
          <LocalTime />
        </section>
        <section className="form-area">
          <h2>Send a message</h2>
          <form method="post" action="/api/contact">
            <input hidden name="website" tabIndex={-1} autoComplete="off" />
            <label>
              Your name
              <input
                required
                name="name"
                autoComplete="name"
                minLength={2}
                maxLength={100}
              />
            </label>
            <label>
              Email address
              <input
                required
                name="email"
                type="email"
                autoComplete="email"
                maxLength={254}
              />
            </label>
            <label>
              Message
              <textarea
                required
                name="message"
                rows={5}
                minLength={10}
                maxLength={5000}
                placeholder="Project details, timeline or a question…"
              />
            </label>
            <button className="primary">
              <span>Send message</span> <ArrowUpRight />
            </button>
            <p role="status"></p>
            <p role="alert"></p>
          </form>
        </section>
      </div>
      <section className="block">
        <h2>Ways to work together</h2>
        <div className="split">
          <div>
            <h3>Freelance projects</h3>
            <p>
              Building a storefront, mobile app or dashboard? Send me your
              requirements and milestones through Upwork.
            </p>
            <a className="under" href={PROFILE.upwork} target="_blank" rel="noopener noreferrer">
              View Upwork profile <ArrowUpRight />
            </a>
          </div>
          <div>
            <h3>Engineering roles</h3>
            <p>
              For a team opportunity, include the stack, location and what the
              team is building. You can also reach me on LinkedIn.
            </p>
            <a className="under" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
              Connect on LinkedIn <ArrowUpRight />
            </a>
          </div>
        </div>
      </section>
      <section className="block">
        <h2>Before we start</h2>
        <details>
          <summary>What should I include in a project brief?</summary>
          <p>
            Describe who will use the product, what they should be able to do
            and any deadlines. A link to your current site, design or a short
            demo helps.
          </p>
        </details>
        <details>
          <summary>Which time zone are you in?</summary>
          <p>
            I’m in Pakistan (UTC+5). Include your time zone and a few
            options for a call so we can find a time that works.
          </p>
        </details>
        <details>
          <summary>Where can I review your code?</summary>
          <p>
            Visit <Link to="/work">my work</Link> for project walkthroughs and links
            to the source code, or browse <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub</a>.
          </p>
        </details>
      </section>
      <Profiles />
    </div>
  );
}
