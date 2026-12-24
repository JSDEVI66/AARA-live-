// "Teach Aara this name" (optional, parent taps yes). Stores ONLY the typed first name, under the key "n:<letters of the name>".
// No date, no IP, no device code, no country, no age, no email is saved beside it. The record deletes itself after 7 days (KV expirationTtl),
// or sooner when the owner marks it done. Nothing is logged here. Only a short daily total (a number, no names) limits abuse.
// GET -> {on:true|false}.  POST {name, consent:true, website} -> saves the name.
// Owner (token STATS_TOKEN): GET ?t=...&list=1 -> {names:[...]}   POST {t, done:["mia",...]} -> deletes those names now.
import { ready, json, same } from './_mail.js';
export const TTL = 7 * 24 * 3600;
export const keyOf = (n) => String(n || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]/g, '');
export async function onRequestGet({ request, env }) {
  const u = new URL(request.url);
  if (u.searchParams.get('list')) {
    const t = u.searchParams.get('t') || request.headers.get('x-token') || '';
    if (!ready(env) || !same(t, env.STATS_TOKEN)) return json({ error: 'no' }, 403);
    const l = await env.STATS.list({ prefix: 'n:', limit: 1000 }), names = [];
    for (const k of l.keys) { try { names.push(JSON.parse(await env.STATS.get(k.name)).n); } catch (e) {} }
    return json({ count: names.length, names });
  }
  return json({ on: ready(env) });
}
export async function onRequestPost({ request, env }) {
  if (!ready(env)) return json({ ok: false }, 503);
  const raw = await request.text(); if (raw.length > 600) return json({ ok: false }, 413);
  let b; try { b = JSON.parse(raw); } catch (e) { return json({ ok: false }, 400); }
  if (b.t !== undefined) {                                                                  // owner: delete finished names
    if (!same(b.t, env.STATS_TOKEN) || !Array.isArray(b.done)) return json({ ok: false }, 403);
    for (const k of b.done.slice(0, 500)) { const kk = keyOf(k); if (kk) await env.STATS.delete('n:' + kk); }
    return json({ ok: true });
  }
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return json({ ok: false }, 403);   // only our own pages
  if (b.website) return json({ ok: true });                                                 // honeypot
  const name = String(b.name || '').trim().split(/\s+/)[0] || '';
  if (b.consent !== true || !/^[\p{L}][\p{L}'’-]{1,19}$/u.test(name) || keyOf(name).length < 2) return json({ ok: false }, 400);
  const day = 'rl:names:' + new Date().toISOString().slice(0, 10), n = +(await env.STATS.get(day)) || 0;   // a number only
  if (n >= 200) return json({ ok: false }, 429);
  await env.STATS.put(day, String(n + 1), { expirationTtl: 90000 });
  await env.STATS.put('n:' + keyOf(name), JSON.stringify({ n: name }), { expirationTtl: TTL });
  return json({ ok: true });
}
