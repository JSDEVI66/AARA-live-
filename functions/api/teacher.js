// Teacher interest form: a teacher's own name, email, school area and grade. No child data.
export async function onRequestPost({ request, env }) {
  const j = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json' } });
  if (!env.STATS) return j({ ok: false }, 503);
  let b;
  try { b = JSON.parse(await request.text()); } catch (e) { return j({ ok: false }, 400); }
  if (b.website) return j({ ok: true }); // honeypot
  const cut = (v, n) => String(v || '').replace(/[<>]/g, '').trim().slice(0, n);
  const t = { n: cut(b.name, 80), e: cut(b.email, 120), p: cut(b.place, 80), g: cut(b.grade, 40), m: cut(b.note, 500), d: new Date().toISOString().slice(0, 10) };
  if (!t.n || !/^\S+@\S+\.\S+$/.test(t.e)) return j({ ok: false }, 400);
  await env.STATS.put('t:' + Date.now() + '-' + Math.random().toString(36).slice(2, 6), JSON.stringify(t));
  return j({ ok: true });
}
