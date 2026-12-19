// Optional parent email signup for new-game news. WRITE-ONLY: nothing in the app or on the public web can read the list.
// GET -> {on:true|false} (does the app show the signup box). POST {email, consent, website} -> adds the email.
// Stored: email + date + consent flag only. The owner reads or exports the list through /api/emails with the secret STATS_TOKEN.
import { sha, hmac, ready, json } from './_mail.js';
export async function onRequestGet({ env }) { return json({ on: ready(env) }); }
export async function onRequestPost({ request, env }) {
  if (!ready(env)) return json({ ok: false }, 503);
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return json({ ok: false }, 403);   // only our own pages
  const raw = await request.text();
  if (raw.length > 1000) return json({ ok: false }, 413);
  let b; try { b = JSON.parse(raw); } catch (e) { return json({ ok: false }, 400); }
  if (b.website) return json({ ok: true, saved: false });                                  // honeypot: bots fill the hidden field
  const email = String(b.email || '').trim().toLowerCase();
  if (email.length > 120 || !/^[^@\s<>"',;]+@[^@\s<>"',;]+\.[^@\s<>"',;]{2,}$/.test(email) || b.consent !== true) return json({ ok: false }, 400);
  const today = new Date().toISOString().slice(0, 10), hour = new Date().toISOString().slice(0, 13);
  // rate limits (counters expire by themselves; the IP is only used to make a one-way code that lasts an hour)
  const ip = request.headers.get('cf-connecting-ip') || '';
  const rk = 'rl:' + (await hmac(env.STATS_TOKEN, 'ip:' + ip + hour)).slice(0, 16), dk = 'rl:day:' + today;
  const [rn, dn] = await Promise.all([env.STATS.get(rk), env.STATS.get(dk)]);
  if ((+rn || 0) >= 5 || (+dn || 0) >= 300) return json({ ok: false }, 429);
  await Promise.all([env.STATS.put(rk, String((+rn || 0) + 1), { expirationTtl: 3600 }), env.STATS.put(dk, String((+dn || 0) + 1), { expirationTtl: 90000 })]);
  const key = 'm:' + (await sha(email));
  if (!(await env.STATS.get(key))) { await env.STATS.put(key, JSON.stringify({ e: email, d: today, c: 1 })); if (!(await env.STATS.get(key))) return json({ ok: false }, 500); }
  return json({ ok: true, saved: true });                                                  // same answer whether or not it was already there
}
