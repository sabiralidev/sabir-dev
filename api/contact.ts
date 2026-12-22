import nodemailer from 'nodemailer';
import type { IncomingMessage, ServerResponse } from 'node:http';

export type ContactRequest = IncomingMessage & {
  body?: unknown;
};

type ContactForm = {
  name: string;
  email: string;
  message: string;
};

const windowMs = 10 * 60_000;
const attempts = new Map<string, { count: number; expires: number }>();

// Local to a warm function instance. Never trust client forwarding headers in dev.
function retryAfter(req: ContactRequest) {
  const forwarded = process.env.VERCEL === '1' && req.headers['x-vercel-forwarded-for'];
  const ip = (typeof forwarded === 'string' && forwarded.split(',')[0].trim())
    || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  // Fixed windows expire in insertion order. Bound memory even under IP churn.
  for (const [key, entry] of attempts) {
    if (entry.expires > now) break;
    attempts.delete(key);
  }
  const entry = attempts.get(ip);
  if (!entry) {
    if (attempts.size >= 4096) return 60;
    attempts.set(ip, { count: 1, expires: now + windowMs });
    return 0;
  }
  if (entry.count >= 3) return Math.ceil((entry.expires - now) / 1000);
  entry.count++;
  return 0;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function respond(res: ServerResponse, statusCode: number, message: string) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify({ message }));
}

export default async function handler(req: ContactRequest, res: ServerResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    respond(res, 405, 'Method not allowed');
    return;
  }

  if (req.headers['content-type']?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    respond(res, 415, 'Please submit JSON.');
    return;
  }
  if (Number(req.headers['content-length']) > 16_384 ||
      Buffer.byteLength(JSON.stringify(req.body) ?? '') > 16_384) {
    respond(res, 413, 'Request body is too large.');
    return;
  }

  if (!isRecord(req.body)) {
    respond(res, 400, 'Please provide a valid contact message.');
    return;
  }

  if (req.body.website) {
    respond(res, 200, 'Message sent successfully.');
    return;
  }

  const { name, email, message } = req.body;
  if (
    typeof name !== 'string' ||
    typeof email !== 'string' ||
    typeof message !== 'string'
  ) {
    respond(res, 400, 'Please provide a valid contact message.');
    return;
  }

  const contact: ContactForm = {
    name: name.trim(),
    email: email.trim(),
    message: message.trim(),
  };

  if (
    contact.name.length < 2 ||
    contact.name.length > 100 ||
    contact.email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email) ||
    contact.message.length < 10 ||
    contact.message.length > 5000
  ) {
    respond(res, 400, 'Please check the contact form fields and try again.');
    return;
  }

  const wait = retryAfter(req);
  if (wait) {
    res.setHeader('Retry-After', String(wait));
    respond(res, 429, 'Too many messages. Please try again later.');
    return;
  }

  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const recipient = process.env.CONTACT_EMAIL_TO;
  const smtpPort = Number(process.env.SMTP_PORT || 465);

  if (!smtpUser || !smtpPass || !recipient || !Number.isInteger(smtpPort)) {
    console.error('Contact email is not configured. Check the server environment variables.');
    respond(res, 500, 'Message delivery is temporarily unavailable.');
    return;
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: { name: 'Portfolio Contact Form', address: smtpUser },
      to: recipient,
      replyTo: contact.email,
      subject: 'New message from the portfolio contact form',
      text: [
        `Name: ${contact.name}`,
        `Email: ${contact.email}`,
        '',
        'Message:',
        contact.message,
      ].join('\n'),
    });

    respond(res, 200, 'Message sent successfully.');
  } catch {
    console.error('Contact message delivery failed.');
    respond(res, 500, 'Message delivery is temporarily unavailable.');
  }
}
