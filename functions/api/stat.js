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
  if (!b || !/^[a-f0-9]{16,32}$/.test(b.d || '') || !(b.e in EVENTS || ['back', 'open', 'setup', 'first', 'mail'].includes(b.e))) return ok;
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
  // Each event is applied and written in ONE put, so a finish and a high-five can no longer overwrite each other.
  // 'left' can be undone by 'back' (the child came back after the screen was hidden or locked), so a run that carries on is not counted as left.
  const bump = (arr, i, d) => { while (arr.length < 6) arr.push(0); arr[i] = Math.max(0, arr[i] + d); };
  const ending = (e, d, o) => { // d = +1 add this ending, -1 take it back; o = { sec, nid, hasFa, fa }
    const c = r.e[ep] || [0, 0, 0, 0, 0, 0]; bump(c, EVENTS[e], d); r.e[ep] = c;
    r.q = r.q || {}; const q = r.q[ep] || [0, 0, 0];
    if (o.hasFa) { q[0] = Math.max(0, q[0] + d * o.fa); q[1] = Math.max(0, q[1] + d); } else q[2] = Math.max(0, q[2] + d);
    r.q[ep] = q;
    r.m = r.m || {}; const m = r.m[ep] || [0, 0, 0, 0]; const k = e === 'finish' ? 0 : 2; m[k] = Math.max(0, m[k] + d * o.sec); m[k + 1] = Math.max(0, m[k + 1] + d); r.m[ep] = m;
    if (e !== 'finish' && o.nid) { r.w = r.w || {}; const w = r.w[ep] || {}; const key = e + ':' + o.nid; w[key] = Math.max(0, (w[key] || 0) + d); if (!w[key]) delete w[key]; r.w[ep] = w; }
  };
  if (ep && b.e === 'back') {
    if (r.pl && r.pl.ep === ep) { const o = r.pl; r.pl = null; ending('left', -1, o); } // undo the last 'left' once
  } else if (ep && b.e in EVENTS) {
    if (b.e === 'start' || b.e === 'hf') { const c = r.e[ep] || [0, 0, 0, 0, 0, 0]; bump(c, EVENTS[b.e], 1); r.e[ep] = c; if (b.e === 'start') r.pl = null; }
    else {
      const o = { sec: Math.min(7200, Math.max(0, parseInt(b.sec) || 0)), nid: /^[a-z0-9_]{1,24}$/i.test(b.nid || '') ? b.nid : '', hasFa: b.fa !== undefined && isFinite(b.fa), fa: 0 };
      if (o.hasFa) o.fa = Math.min(7200, Math.max(0, parseInt(b.fa) || 0));
      ending(b.e, 1, o);
      r.pl = b.e === 'left' ? Object.assign({ ep }, o) : null;
      if (b.hf && b.e === 'finish') bump(r.e[ep], EVENTS.hf, 1); // optional: high-five inside the same message
    }
  }
  // setup -> first game: when setup finished, and seconds until the first game started (numbers only)
  if (b.e === 'setup' && !r.su) r.su = Date.now();
  if (b.e === 'first' && r.fg === undefined) { const t = parseInt(b.sec); if (isFinite(t) && t >= 0) r.fg = Math.min(t, 604800); }
  if (b.e === 'mail') r.ml = 1;
  r.o = (r.o || 0) + (b.e === 'open' ? 1 : 0);
  await env.STATS.put(key, JSON.stringify(r));
  return ok;
}
