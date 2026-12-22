import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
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
    <div className="split inner">
      <div>
        <p className="eyebrow">Contact</p>
        <h1>
          Let’s <em>talk.</em>
        </h1>
        <p className="lead">
          Have a project in mind or an engineering role to discuss? Tell me what
          you’re building.
        </p>
        <a className="under" href={'mailto:' + PROFILE.email}>
          {PROFILE.email} <ArrowUpRight />
        </a>
      </div>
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
    </div>
  );
}
