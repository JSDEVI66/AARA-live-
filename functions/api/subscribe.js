// Optional parent email signup for new-game news (Cloudflare Pages Function).
// Forwards ONLY the email address to a MailerLite embedded form (MailerLite sends the confirmation email and
// adds the unsubscribe link). Nothing is stored here. Needs plain variables ML_ACCOUNT and ML_FORM (see STATS-SETUP.md);
// without them GET says {on:false} and the app hides the signup box.
const j = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
export async function onRequestGet({ env }) { return j({ on: !!(env.ML_ACCOUNT && env.ML_FORM) }); }
export async function onRequestPost({ request, env }) {
  if (!(env.ML_ACCOUNT && env.ML_FORM)) return j({ ok: false }, 503);
  let b; try { b = await request.json(); } catch (e) { return j({ ok: false }, 400); }
  const email = String((b && b.email) || '').trim().slice(0, 200);
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email)) return j({ ok: false }, 400);
  const fd = new FormData(); fd.append('fields[email]', email); fd.append('ml-submit', '1'); fd.append('anticsrf', 'true');
  try {
    const r = await fetch(`https://assets.mailerlite.com/jsonp/${encodeURIComponent(env.ML_ACCOUNT)}/forms/${encodeURIComponent(env.ML_FORM)}/subscribe`, { method: 'POST', body: fd });
    return j({ ok: r.ok }, r.ok ? 200 : 502);
  } catch (e) { return j({ ok: false }, 502); }
}
