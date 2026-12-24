import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from './config/profile';

export function Social() {
  return (
    <div className="social">
      <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
        <Github />
      </a>
      <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
        <Linkedin />
      </a>
      <a href={PROFILE.upwork} target="_blank" rel="noopener noreferrer" aria-label="Upwork">
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          stroke="none"
          aria-hidden="true"
        >
          <path d="M18.56 5.06c-2.66 0-4.72 1.73-5.56 4.59-1.28-1.93-2.26-4.25-2.84-6.21H7.58v7.5a2.48 2.48 0 0 1-4.96 0v-7.5H0v7.5a5.1 5.1 0 0 0 10.2 0V9.7a19 19 0 0 0 2.02 3.23l-1.72 8.15h2.71l1.28-6.19c1.21.8 2.57 1.19 4.07 1.19a5.51 5.51 0 0 0 0-11.02Zm0 8.4a5.22 5.22 0 0 1-3.49-1.46c.43-2.31 1.11-4.32 3.49-4.32a2.89 2.89 0 1 1 0 5.78Z" />
        </svg>
      </a>
      <a href={'mailto:' + PROFILE.email} aria-label="Email Sabir">
        <Mail />
      </a>
    </div>
  );
}

export function Profiles() {
  return (
    <section className="block">
      <h2>Find me online</h2>
      <div className="profiles">
        {Object.entries({
          GitHub: PROFILE.github,
          LinkedIn: PROFILE.linkedin,
          Upwork: PROFILE.upwork,
          'Stack Overflow': PROFILE.stackoverflow,
          Substack: PROFILE.substack,
          'DEV Community': PROFILE.devto,
          Pinterest: PROFILE.pinterest,
          Instagram: PROFILE.instagram,
          Facebook: PROFILE.facebook,
        }).map(([label, url]) => (
          <a key={url} href={url} target="_blank" rel="noopener noreferrer">
            {label}
            <ArrowUpRight />
          </a>
        ))}
      </div>
    </section>
  );
}
