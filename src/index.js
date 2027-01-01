// API del panel. Cloudflare Access protege todo el dominio; aquí se vuelve a comprobar su firma antes de leer o guardar.
const EQUIPO = 'https://late-tooth-db48.cloudflareaccess.com', APP = '3be896b88e05579104a37443daeb7a9c09f6bba5d4aaa422806b05c9afe51edb';
const ADMINS = ['israelegb@gmail.com']; // Ven todos los restaurantes, los dan de alta y reparten accesos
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
    return d.iss === EQUIPO && [].concat(d.aud).includes(APP) && d.exp * 1000 > ahora && d.email ? String(d.email).toLowerCase() : null;
  } catch { return null; }
}
const di = (x, status = 200) => Response.json(x, { status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });

export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (!u.pathname.startsWith('/api/')) return env.ASSETS.fetch(req);
    const correo = await quien(req); if (!correo) return di({ ok: false, motivo: 'sesion' }, 401);
    if (req.method !== 'GET' && req.headers.get('Origin') !== u.origin) return di({ ok: false }, 403);
    if (Number(req.headers.get('Content-Length') || 0) > (u.pathname === '/api/leer' ? 8.1e6 : 3e6)) return di({ ok: false, motivo: 'datos', error: 'El archivo pesa demasiado' }, 413);
    const admin = ADMINS.includes(correo), ruta = `${req.method} ${u.pathname}`, id = u.searchParams.get('r') || '';
    try {
      if (ruta === 'GET /api/yo') return di({ ok: true, correo, admin, restaurantes: admin ? await env.MENUS.todos() : await env.MENUS.mios(correo) });
      if (['/api/menu', '/api/foto', '/api/leer', '/api/semana'].includes(u.pathname)) {
        if (!admin && !await env.MENUS.puede(correo, id)) return di({ ok: false, motivo: 'permiso' }, 403);
        if (ruta === 'GET /api/menu') { const x = await env.MENUS.lee(id); return x ? di({ ok: true, ...x }) : di({ ok: false, motivo: 'permiso' }, 404); }
        if (ruta === 'PUT /api/menu') { const { version, estado } = await req.json(); return di(await env.MENUS.guarda(id, version, estado, correo)); }
        if (ruta === 'GET /api/semana') return di({ ok: true, sem: await env.MENUS.semana(id) });
        if (ruta === 'POST /api/leer') return di(await env.MENUS.leeMenu(id, await req.arrayBuffer()));
        if (ruta === 'POST /api/foto') return di(await env.MENUS.foto(await req.arrayBuffer()));
      }
      if (u.pathname === '/api/restaurantes' || u.pathname === '/api/accesos') {
        if (!admin) return di({ ok: false, motivo: 'permiso' }, 403);
        const x = await req.json();
        if (ruta === 'PUT /api/restaurantes') return di(await env.MENUS.alta({ id: x.id, nombre: x.nombre, correo: x.correo }, correo));
        if (ruta === 'PUT /api/accesos') return di(x.quita ? await env.MENUS.quita(x.correo, x.menu) : await env.MENUS.da(x.correo, x.menu, correo));
      }
      return di({ ok: false }, 404);
    } catch (e) { console.error('api', e); return di({ ok: false, motivo: 'servidor' }, 500); }
  },
};
