// Totals for the owner. GET /api/stats?t=<STATS_TOKEN>. Needs KV binding STATS and an environment variable STATS_TOKEN.
export async function onRequestGet({ request, env }) {
  const j = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
  const t = new URL(request.url).searchParams.get('t');
  if (!env.STATS || !env.STATS_TOKEN || t !== env.STATS_TOKEN) return j({ error: 'no' }, 403);
  const out = { devices: 0, returning: 0, src: {}, country: {}, region: {}, age: {}, ep: {}, teachers: [] };
  const bump = (o, k) => { k = k || '?'; o[k] = (o[k] || 0) + 1; };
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
        for (const [ep, c] of Object.entries(r.e || {})) {
          const e = out.ep[ep] || (out.ep[ep] = { start: 0, finish: 0, stop: 0, hf: 0, repeatDevices: 0 });
          e.start += c[0]; e.finish += c[1]; e.stop += c[2]; e.hf += c[3]; if (c[0] > 1) e.repeatDevices++;
        }
      }
      if (l.list_complete) break; cursor = l.cursor;
    }
  }
  return j(out);
}
