// API del panel. Cloudflare Access protege todo el dominio; aquí se vuelve a comprobar su firma antes de leer o guardar.
const EQUIPO = 'https://late-tooth-db48.cloudflareaccess.com', APP = '3be896b88e05579104a37443daeb7a9c09f6bba5d4aaa422806b05c9afe51edb';
const MENU = 'dona-jacaranda'; // Mientras es un solo restaurante. Con cuentas, saldrá de quién entró.
let llaves = { t: 0, l: [] };
const b64 = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)), json = (s) => JSON.parse(new TextDecoder().decode(b64(s)));

export async function quien(req, ahora = Date.now(), trae = fetch) {
  const [h, p, f] = (req.headers.get('Cf-Access-Jwt-Assertion') || '').split('.'); if (!f) return null;
  try {
    const cab = json(h), d = json(p); if (cab.alg !== 'RS256') return null;
    if (ahora - llaves.t > 36e5 || !llaves.l.some((k) => k.kid === cab.kid)) llaves = { t: ahora, l: (await (await trae(EQUIPO + '/cdn-cgi/access/certs')).json()).keys };
    const k = llaves.l.find((x) => x.kid === cab.kid); if (!k) return null;
    const c = await crypto.subtle.importKey('jwk', k, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
    if (!await crypto.subtle.verify('RSASSA-PKCS1-v1_5', c, b64(f), new TextEncoder().encode(`${h}.${p}`))) return null;
    return d.iss === EQUIPO && [].concat(d.aud).includes(APP) && d.exp * 1000 > ahora && d.email ? d.email : null;
  } catch { return null; }
}
const di = (x, status = 200) => Response.json(x, { status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });

export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (!u.pathname.startsWith('/api/')) return env.ASSETS.fetch(req);
    const correo = await quien(req); if (!correo) return di({ ok: false, motivo: 'sesion' }, 401);
    if (req.method !== 'GET' && req.headers.get('Origin') !== u.origin) return di({ ok: false }, 403);
    if (Number(req.headers.get('Content-Length') || 0) > 3e6) return di({ ok: false, motivo: 'datos', error: 'El archivo pesa demasiado' }, 413);
    try {
      if (u.pathname === '/api/menu' && req.method === 'GET') return di({ ok: true, ...await env.MENUS.lee(MENU) });
      if (u.pathname === '/api/menu' && req.method === 'PUT') { const { version, estado } = await req.json(); return di(await env.MENUS.guarda(MENU, version, estado, correo)); }
      if (u.pathname === '/api/foto' && req.method === 'POST') return di(await env.MENUS.foto(await req.arrayBuffer()));
      return di({ ok: false }, 404);
    } catch (e) { console.error('api', e); return di({ ok: false, motivo: 'servidor' }, 500); }
  },
};
