// Aara Live anonymous usage counts (Cloudflare Pages Function).
// Stores ONLY: a random device code, country + region (from Cloudflare, never the IP address), age range,
// source tag, and per-episode counts (started, finished, stopped, high-fives). No names, no IP, no exact location.
// Needs a KV namespace bound as STATS (see STATS-SETUP.md). Without it this does nothing.
const EVENTS = { start: 0, finish: 1, stop: 2, hf: 3, left: 4, err: 5 };
const AGES = ['3-4', '4-5', '5-6', '6-7'];
const SRC = ['fb', 'ig', 'yt', 'li', 'press', 'wa', 'qr'];
export async function onRequestPost({ request, env }) {
  const ok = new Response(null, { status: 204 });
  if (!env.STATS) return ok;
  let b;
  try { b = JSON.parse(await request.text()); } catch (e) { return ok; }
  if (!b || !/^[a-f0-9]{16,32}$/.test(b.d || '') || !(b.e in EVENTS || ['open', 'setup', 'first', 'mail'].includes(b.e))) return ok;
  const ep = /^ep\d\d$/.test(b.ep || '') ? b.ep : '';
  const cf = request.cf || {};
  const key = 'd:' + b.d;
  let r = {};
  try { r = JSON.parse((await env.STATS.get(key)) || '{}'); } catch (e) { r = {}; }
  const today = new Date().toISOString().slice(0, 10);
  r.f = r.f || today; r.l = today;
  r.c = cf.country || r.c || ''; r.r = cf.region || r.r || '';
  if (SRC.includes(b.s) && !r.s) r.s = b.s;
  r.a = r.a || [];
  if (AGES.includes(b.a) && !r.a.includes(b.a)) r.a.push(b.a);
  r.e = r.e || {};
  if (ep && b.e in EVENTS) { const c = r.e[ep] || [0, 0, 0, 0, 0, 0]; while (c.length < 6) c.push(0); c[EVENTS[b.e]]++; r.e[ep] = c;
    const sec = Math.min(7200, Math.max(0, parseInt(b.sec) || 0)), nid = /^[a-z0-9_]{1,24}$/i.test(b.nid || '') ? b.nid : '';
    if (['finish', 'stop', 'left', 'err'].includes(b.e)) {
      // time to first answer: [sum of seconds, runs that answered, runs that ended with no answer]
      r.q = r.q || {}; const q = r.q[ep] || [0, 0, 0];
      if (b.fa !== undefined && isFinite(b.fa)) { q[0] += Math.min(7200, Math.max(0, parseInt(b.fa) || 0)); q[1]++; } else q[2]++;
      r.q[ep] = q;
      r.m = r.m || {}; const m = r.m[ep] || [0, 0, 0, 0]; const k = b.e === 'finish' ? 0 : 2; m[k] += sec; m[k + 1]++; r.m[ep] = m;
      if (b.e !== 'finish' && nid) { r.w = r.w || {}; const w = r.w[ep] || {}; const key = b.e + ':' + nid; w[key] = (w[key] || 0) + 1; r.w[ep] = w; }
    } }
  // setup -> first game: when setup finished, and seconds until the first game started (numbers only)
  if (b.e === 'setup' && !r.su) r.su = Date.now();
  if (b.e === 'first' && r.fg === undefined) { const t = parseInt(b.sec); if (isFinite(t) && t >= 0) r.fg = Math.min(t, 604800); }
  if (b.e === 'mail') r.ml = 1;
  r.o = (r.o || 0) + (b.e === 'open' ? 1 : 0);
  await env.STATS.put(key, JSON.stringify(r));
  return ok;
}
