// Name-clip bundle for names taught after the app was published (same format as audio/names/<abc>.bin).
// GET /api/nb?p=abc -> the bundle for names starting with those 3 letters, or 404.  Nothing about the child is stored here.
// Owner (token): POST /api/nb?p=abc&t=<STATS_TOKEN> with the bundle as the body -> saves it.
import { ready, same } from './_mail.js';
export async function onRequestGet({ request, env }) {
  const p = new URL(request.url).searchParams.get('p') || '';
  if (!ready(env) || !/^[a-z_]{3}$/.test(p)) return new Response('', { status: 404 });
  const v = await env.STATS.get('b:' + p, 'arrayBuffer');
  return v ? new Response(v, { headers: { 'content-type': 'application/octet-stream', 'cache-control': 'no-cache' } }) : new Response('', { status: 404 });
}
export async function onRequestPost({ request, env }) {
  const u = new URL(request.url), p = u.searchParams.get('p') || '', t = u.searchParams.get('t') || request.headers.get('x-token') || '';
  if (!ready(env) || !same(t, env.STATS_TOKEN) || !/^[a-z_]{3}$/.test(p)) return new Response('no', { status: 403 });
  const body = await request.arrayBuffer(); if (body.byteLength > 20e6 || new TextDecoder().decode(body.slice(0, 4)) !== 'ANB1') return new Response('bad', { status: 400 });
  await env.STATS.put('b:' + p, body); return new Response('ok');
}
