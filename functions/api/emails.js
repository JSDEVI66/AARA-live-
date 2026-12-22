// Owner-only export of the parent email list. GET /api/emails?t=<STATS_TOKEN>[&fmt=csv]
// Each row has the email, the date added and a ready-made unsubscribe link to put at the bottom of every message you send.
import { ready, unsubSig, same, json } from './_mail.js';
export async function onRequestGet({ request, env }) {
  const u = new URL(request.url), t = u.searchParams.get('t') || request.headers.get('x-token') || '';
  if (!ready(env) || !same(t, env.STATS_TOKEN)) return json({ error: 'no' }, 403);
  const rows = []; let cursor;
  for (let page = 0; page < 20; page++) {
    const l = await env.STATS.list({ prefix: 'm:', cursor, limit: 1000 });
    const vals = await Promise.all(l.keys.map((k) => env.STATS.get(k.name)));
    for (let i = 0; i < l.keys.length; i++) {
      let r; try { r = JSON.parse(vals[i]); } catch (e) { continue; }
      const h = l.keys[i].name.slice(2);
      rows.push({ email: r.e, added: r.d, consent: !!r.c, unsubscribe: `${u.origin}/api/unsub?h=${h}&s=${await unsubSig(env, h)}` });
    }
    if (l.list_complete) break; cursor = l.cursor;
  }
  rows.sort((a, b) => (a.added < b.added ? 1 : -1));
  if (u.searchParams.get('fmt') === 'csv') {
    const q = (v) => '"' + String(v).replace(/"/g, '""') + '"';
    return new Response(['email,added,consent,unsubscribe_link', ...rows.map((r) => [r.email, r.added, r.consent, r.unsubscribe].map(q).join(','))].join('\n'),
      { headers: { 'content-type': 'text/csv', 'content-disposition': 'attachment; filename="aara-parent-emails.csv"', 'cache-control': 'no-store' } });
  }
  return json({ count: rows.length, rows });
}
