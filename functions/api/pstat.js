// Printables page counts (Cloudflare Pages Function). ONLY anonymous totals: page views, downloads and prints per sheet,
// per day, and the ?s= source tag. No device code, no name, no IP, no location. Needs KV binding STATS (same as stat.js).
const KEYS = ['01','02','03','04','05','06','07','08','09','10','11','12','all','x01','x02','x03','x04','x05','x06','x07','xall','dstk','page'];
const SRC = ['fb', 'ig', 'yt', 'li', 'press', 'wa', 'qr', 'printables'];
export async function onRequestPost({ request, env }) {
  const ok = new Response(null, { status: 204 });
  if (!env.STATS) return ok;
  let b; try { b = JSON.parse(await request.text()); } catch (e) { return ok; }
  if (!b || !['view', 'dl', 'pr'].includes(b.e)) return ok;
  const k = KEYS.includes(b.k) ? b.k : '';
  if (b.e !== 'view' && !k) return ok;
  let r = {}; try { r = JSON.parse((await env.STATS.get('p:tot')) || '{}'); } catch (e) { r = {}; }
  const day = new Date().toISOString().slice(0, 10);
  r.v = r.v || 0; r.dl = r.dl || {}; r.pr = r.pr || {}; r.src = r.src || {}; r.day = r.day || {};
  const d = r.day[day] || (r.day[day] = [0, 0, 0]);
  if (b.e === 'view') { r.v++; d[0]++; const s = SRC.includes(b.s) ? b.s : 'direct'; r.src[s] = (r.src[s] || 0) + 1; }
  else if (b.e === 'dl') { r.dl[k] = (r.dl[k] || 0) + 1; d[1]++; }
  else { r.pr[k] = (r.pr[k] || 0) + 1; d[2]++; }
  const days = Object.keys(r.day).sort(); while (days.length > 60) delete r.day[days.shift()];
  await env.STATS.put('p:tot', JSON.stringify(r));
  return ok;
}
