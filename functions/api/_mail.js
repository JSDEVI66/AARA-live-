// Shared helpers for the parent-email list (not a route: files starting with _ are not served).
// The list lives in the private KV namespace STATS under keys "m:<sha256 of the lowercase email>".
// Each record holds only: the email, the date it was added, and a consent flag. No child data, no IP, no device code.
export const enc = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
export const sha = async (s) => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));
export async function hmac(secret, msg) {
  const k = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', k, enc.encode(msg)));
}
export const same = (a, b) => { a = String(a || ''); b = String(b || ''); if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };
export const unsubSig = async (env, h) => (await hmac(env.STATS_TOKEN, 'unsub:' + h)).slice(0, 24);
export const ready = (env) => !!(env.STATS && env.STATS_TOKEN);
export const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
