// Totals for the owner. GET /api/stats?t=<STATS_TOKEN>. Needs KV binding STATS and an environment variable STATS_TOKEN.
export async function onRequestGet({ request, env }) {
  const j = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
  const t = new URL(request.url).searchParams.get('t');
  if (!env.STATS || !env.STATS_TOKEN || t !== env.STATS_TOKEN) return j({ error: 'no' }, 403);
  const out = { emails: 0, setup: 0, firstGame: 0, fgSec: 0, fgFast: 0, mailTaps: 0, stopAt: {}, devices: 0, returning: 0, src: {}, country: {}, region: {}, age: {}, ep: {}, teachers: [] };
  const bump = (o, k) => { k = k || '?'; o[k] = (o[k] || 0) + 1; };
  { let c; for (let p = 0; p < 20; p++) { const l = await env.STATS.list({ prefix: 'm:', cursor: c, limit: 1000 }); out.emails += l.keys.length; if (l.list_complete) break; c = l.cursor; } }
  for (const prefix of ['d:', 't:']) {
    let cursor;
    for (let page = 0; page < 20; page++) {
      const l = await env.STATS.list({ prefix, cursor, limit: 1000 });
      const vals = await Promise.all(l.keys.map(k => env.STATS.get(k.name)));
      for (const v of vals) {
        let r; try { r = JSON.parse(v); } catch (e) { continue; }
        if (prefix === 't:') { out.teachers.push(r); continue; }
        out.devices++; if ((r.o || 0) > 1 || r.f !== r.l) out.returning++;
        bump(out.src, r.s || 'direct'); bump(out.country, r.c); bump(out.region, (r.c || '?') + ' ' + (r.r || '?'));
        (r.a || []).forEach(a => bump(out.age, a));
        if (r.su) out.setup++; if (r.fg !== undefined) { out.firstGame++; out.fgSec += r.fg; if (r.fg <= 120) out.fgFast++; } if (r.ml) out.mailTaps++;
        for (const [ep, c] of Object.entries(r.e || {})) {
          const e = out.ep[ep] || (out.ep[ep] = { start: 0, finish: 0, stop: 0, hf: 0, left: 0, err: 0, repeatDevices: 0, finSec: 0, finN: 0, stopSec: 0, stopN: 0, faSec: 0, faN: 0, noFa: 0 });
          e.start += c[0]; e.finish += c[1]; e.stop += c[2]; e.hf += c[3]; e.left += c[4] || 0; e.err += c[5] || 0; if (c[0] > 1) e.repeatDevices++;
          const m = (r.m || {})[ep]; if (m) { e.finSec += m[0]; e.finN += m[1]; e.stopSec += m[2]; e.stopN += m[3]; }
          const q = (r.q || {})[ep]; if (q) { e.faSec += q[0]; e.faN += q[1]; e.noFa += q[2]; }
          const w = (r.w || {})[ep]; if (w) { const sa = out.stopAt[ep] || (out.stopAt[ep] = {}); for (const [k, v] of Object.entries(w)) sa[k] = (sa[k] || 0) + v; }
        }
      }
      if (l.list_complete) break; cursor = l.cursor;
    }
  }
  try { out.print = JSON.parse((await env.STATS.get('p:tot')) || '{}'); } catch (e) { out.print = {}; }
  return j(out);
}
