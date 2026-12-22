import assert from 'node:assert/strict';
import test from 'node:test';
import nodemailer from 'nodemailer';
import handler from '../api/contact.ts';

const message = { name: 'Test', email: 'test@example.org', message: 'Hello from tests' };
const json = { 'content-type': 'application/json; charset=utf-8' };

async function submit(body = message, headers = json, method = 'POST') {
  const response = {
    setHeader(key, value) { this[key] = value; },
    end(value) { this.body = JSON.parse(value); },
  };
  await handler({ method, headers, socket: { remoteAddress: '127.0.0.1' }, body }, response);
  assert.equal(response['Cache-Control'], 'no-store');
  return response;
}

test('reject invalid submissions and silently discard the trap before SMTP', async t => {
  const transport = t.mock.method(nodemailer, 'createTransport', () => {});
  assert.equal((await submit({}, json, 'GET')).statusCode, 405);
  assert.equal((await submit(message, {})).statusCode, 415);
  assert.equal((await submit({ message: 'x'.repeat(16385) })).statusCode, 413);
  assert.equal((await submit({ ...message, email: 'invalid' })).statusCode, 400);
  assert.equal((await submit({ ...message, message: 'short' })).statusCode, 400);
  assert.equal((await submit({ ...message, website: 'spam' })).statusCode, 200);
  assert.equal(transport.mock.callCount(), 0);
});

test('limit delivery per address and expire the window', async t => {
  t.mock.timers.enable({ apis: ['Date'], now: 1000 });
  Object.assign(process.env, {
    VERCEL: '1', SMTP_USER: 'mock', SMTP_PASS: 'mock', CONTACT_EMAIL_TO: 'owner@example.org',
  });
  const sendMail = t.mock.fn(async () => {});
  t.mock.method(nodemailer, 'createTransport', () => ({ sendMail }));
  const headers = { ...json, 'x-vercel-forwarded-for': '192.0.2.1' };
  for (let i = 0; i < 3; i++) {
    assert.equal((await submit(message, headers)).statusCode, 200);
  }
  const blocked = await submit(message, { ...headers, 'x-forwarded-for': '192.0.2.2' });
  assert.equal(blocked.statusCode, 429);
  assert.equal(blocked['Retry-After'], '600');
  assert.equal(sendMail.mock.callCount(), 3);
  assert.equal((await submit(message, { ...json, 'x-vercel-forwarded-for': '192.0.2.2' })).statusCode, 200);
  t.mock.timers.tick(600000);
  assert.equal((await submit(message, headers)).statusCode, 200);
});
