import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { Profiles } from './Links';
import { LocalTime } from './Orbit';
import { Link } from 'react-router-dom';
import { PROFILE } from './config/profile';

export function Contact() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form));
    setBusy(true);
    setError('');
    try {
      const result = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!result.ok) {
        const minutes = Math.ceil(
          Number(result.headers.get('Retry-After') || 600) / 60,
        );
        setError(
          result.status === 429
            ? `Please try again in ${minutes} min or email me directly.`
            : result.status === 400
              ? 'Check your email and enter a message of at least 10 characters.'
              : 'I couldn’t receive your message. Please try email instead.',
        );
        return;
      }
      form.reset();
      setSent(true);
    } catch {
      setError('Couldn’t connect. Try again or send an email.');
    } finally {
      setBusy(false);
    }
  }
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
          <form
            method="post"
            action="/api/contact"
            onSubmit={send}
            onChange={() => setSent(false)}
          >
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
            <button className="primary" disabled={busy}>
              {busy ? 'Sending…' : 'Send message'} <ArrowUpRight />
            </button>
            <div role="status">
              {sent && (
                <p>
                  <Check /> Thanks, your message was sent.
                </p>
              )}
            </div>
            {error && <p role="alert">{error}</p>}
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
            <a className="under" href={PROFILE.upwork}>
              View Upwork profile <ArrowUpRight />
            </a>
          </div>
          <div>
            <h3>Engineering roles</h3>
            <p>
              For a team opportunity, include the stack, location and what the
              team is building. You can also reach me on LinkedIn.
            </p>
            <a className="under" href={PROFILE.linkedin}>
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
            I’m in Chakwal, Pakistan (UTC+5). Include your time zone and a few
            options for a call so we can find a time that works.
          </p>
        </details>
        <details>
          <summary>Where can I review your code?</summary>
          <p>
            Visit <Link to="/work">my work</Link> for project walkthroughs and
            links to the source code, or browse{' '}
            <a href={PROFILE.github}>GitHub</a>.
          </p>
        </details>
      </section>
      <Profiles />
    </div>
  );
}
