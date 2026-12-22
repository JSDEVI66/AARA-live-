// Unsubscribe page for the parent email list. The link (made by /api/emails) carries the email's hash and a signature.
// GET shows a button (so mail scanners that open links cannot unsubscribe anyone); POST removes the email.
import { ready, unsubSig, same } from './_mail.js';
const page = (msg, form) => new Response(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Aara Live emails</title><body style="font-family:system-ui,sans-serif;max-width:520px;margin:12vh auto;padding:0 18px;text-align:center;color:#1b1450"><h1>Aara Live</h1><p>${msg}</p>${form || ''}</body>`, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
const ok = async (env, h, s) => /^[a-f0-9]{64}$/.test(h || '') && same(s, await unsubSig(env, h));
export async function onRequestGet({ request, env }) {
  if (!ready(env)) return page('Not available right now.');
  const u = new URL(request.url), h = u.searchParams.get('h'), s = u.searchParams.get('s');
  if (!(await ok(env, h, s))) return page('This link is not valid.');
  return page('Stop emails about new games?', `<form method="post"><input type="hidden" name="h" value="${h}"><input type="hidden" name="s" value="${s}"><button style="font:inherit;font-size:1.1rem;padding:12px 22px;border-radius:14px;border:0;background:#ffb627;color:#1b1450;font-weight:700">Yes, unsubscribe me</button></form>`);
}
export async function onRequestPost({ request, env }) {
  if (!ready(env)) return page('Not available right now.');
  const f = await request.formData().catch(() => null), h = f && f.get('h'), s = f && f.get('s');
  if (!(await ok(env, h, s))) return page('This link is not valid.');
  await env.STATS.delete('m:' + h);
  return page('Done. You are unsubscribed and your email has been deleted. 💛');
}
