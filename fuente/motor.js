// Dibuja las plantillas de index.html con los datos de la lógica. Usa Preact para no perder el cursor al escribir.
const { h, render } = preact;
const ancha = matchMedia('(min-width: 900px)');
const lee = (ruta, s) => { const p = ruta.trim(); return p === 'true' ? true : p === 'false' ? false : p.split('.').reduce((o, k) => (o == null ? o : o[k]), s); };
const llena = (v, s) => { const solo = v.match(/^\{\{([^}]+)\}\}$/); return solo ? lee(solo[1], s) : v.replace(/\{\{([^}]+)\}\}/g, (m, p) => lee(p, s) ?? ''); };
const EVENTOS = { onclick: 'onClick', onchange: 'onInput' };
function nodos(padre, s) {
  const sale = [];
  padre.childNodes.forEach((n) => {
    if (n.nodeType === 3) { if (n.data.trim() || n.data === ' ') sale.push(String(llena(n.data, s) ?? '')); return; }
    if (n.nodeType !== 1) return;
    const que = n.localName;
    if (que === 'sc-if') { sale.push(llena(n.getAttribute('value'), s) ? h(preact.Fragment, null, nodos(n, s)) : null); return; }
    if (que === 'sc-for') { const como = n.getAttribute('as'); sale.push(h(preact.Fragment, null, (llena(n.getAttribute('list'), s) || []).map((x, i) => h(preact.Fragment, { key: i }, nodos(n, { ...s, [como]: x }))))); return; }
    const p = {};
    for (const a of n.attributes) p[EVENTOS[a.name] || a.name] = llena(a.value, s);
    if (que === 'select') { p.onChange = p.onInput; delete p.onInput; }
    sale.push(h(que, p, que === 'input' || que === 'img' ? undefined : nodos(n, s)));
  });
  return sale;
}
class Base {
  constructor(props) { this.props = props; }
  setState(d) { this.state = { ...this.state, ...(typeof d === 'function' ? d(this.state) : d) }; pinta(); }
}
let Celular, Computadora, panel, vista, anterior;
function pinta() {
  render(nodos(vista, panel.renderVals()), document.getElementById('app'));
  const s = panel.s(), aqui = s.pantalla;
  if (aqui !== anterior) { if (anterior !== undefined) { history.pushState({ p: aqui }, '', '#' + aqui); window.scrollTo(0, 0); document.querySelector('main')?.scrollTo(0, 0); } anterior = aqui; }
  const dialogo = document.querySelector('[role=dialog]');
  if (dialogo && !dialogo.dataset.lista) { dialogo.dataset.lista = '1'; regreso = document.activeElement; dialogo.tabIndex = -1; dialogo.style.outline = 'none'; dialogo.focus(); }
  if (!dialogo && regreso) { if (regreso.isConnected) regreso.focus({ preventScroll: true }); regreso = null; }
}
let regreso = null;
function monta() {
  const guardado = panel && panel.state;
  panel = new (ancha.matches ? Computadora : Celular)({});
  vista = document.getElementById(ancha.matches ? 'computadora' : 'celular').content;
  if (guardado) panel.state = { ...guardado, hoja: null, pantalla: ancha.matches && guardado.pantalla === 'editar' ? 'menu' : !ancha.matches && guardado.pantalla === 'menu' && (guardado.edId != null || guardado.nuevo) ? 'editar' : guardado.pantalla };
  else { const p = location.hash.slice(1); panel.state = ['inicio', 'menu', 'menus', 'hoy', 'semana', 'restaurante', 'plantillas', 'subir'].includes(p) ? { pantalla: p } : {}; }
  if (panel.state.pantalla === undefined) delete panel.state.pantalla;
  render(null, document.getElementById('app'));
  pinta();
}
addEventListener('popstate', (e) => {
  if (!Celular) return;
  const s = panel.s();
  if (s.hoja) { history.pushState({ p: s.pantalla }, '', '#' + s.pantalla); panel.setState({ hoja: null }); return; }
  const va = (e.state && e.state.p) || 'inicio';
  if (panel.sucio(s)) { history.pushState({ p: s.pantalla }, '', '#' + s.pantalla); panel.sale({ pantalla: va, edId: null, nuevo: false }); return; }
  anterior = va === 'editar' ? 'menu' : va;
  panel.setState({ pantalla: anterior, ed: null, R: null, edId: null, nuevo: false, masivo: null });
});
addEventListener('keydown', (e) => { if (e.key === 'Escape' && panel && panel.s().hoja) panel.setState({ hoja: null }); });
addEventListener('beforeunload', (e) => { if (panel && panel.sucio(panel.s())) e.preventDefault(); });
ancha.addEventListener('change', () => Celular && monta());
const letrero = (txt, boton) => { const c = document.getElementById('app'), p = Object.assign(document.createElement('p'), { textContent: txt }); p.style.cssText = 'margin:0;padding:32px 24px 16px;font:600 19px/1.4 Figtree,sans-serif;color:#12302B'; c.replaceChildren(p); if (boton) { const b = Object.assign(document.createElement('button'), { type: 'button', textContent: boton, onclick: () => location.reload() }); b.style.cssText = 'margin:0 24px;min-height:52px;padding:0 24px;border:0;border-radius:12px;background:#0E6B5C;color:#fff;font:700 18px Figtree,sans-serif'; c.append(b); } };
async function semana() { try { const x = await api('semana'); if (x.ok) panel.setState({ sem: x.sem }); } catch {} }
async function inicia() {
  letrero('Abriendo…');
  try {
    const yo = await api('yo'); if (!yo.ok) throw Object.assign(new Error(), { motivo: yo.motivo });
    OTROS = yo.admin || yo.restaurantes.length > 1;
    if (!elegido && !OTROS && yo.restaurantes.length) elegido = yo.restaurantes[0].id;
    if (!elegido || !yo.restaurantes.some((x) => x.id === elegido)) {
      if (elegido) { elegido = ''; history.replaceState(null, '', '/'); }
      document.getElementById('app').replaceChildren(); vista = document.getElementById('restaurantes').content; panel = new Restaurantes(yo); anterior = 'restaurantes'; return pinta();
    }
    const { ok, motivo, ...datos } = await api('menu'); if (!ok) throw Object.assign(new Error(), { motivo });
    document.getElementById('app').replaceChildren();
    Celular = crea(false, Base, datos); Computadora = crea(true, Base, datos);
    monta(); history.replaceState({ p: anterior }, ''); semana();
  } catch (e) { console.error(e); letrero(e.motivo === 'sesion' ? 'Tu sesión terminó. Vuelve a entrar con Google.' : 'No pudimos abrir tu menú. Revisa tu señal e inténtalo otra vez.', e.motivo === 'sesion' ? 'Volver a entrar' : 'Intentar otra vez'); }
}
// Al volver a esta pestaña trae lo último, por si se cambió algo desde otro teléfono o computadora
document.addEventListener('visibilitychange', async () => {
  const quieto = () => { const s = panel.s(); return !s.hoja && !s.masivo && !panel.sucio(s); };
  if (document.hidden || !Celular || !quieto()) return;
  semana();
  try { const { ok, ...x } = await api('menu'); if (ok && x.version > panel.s().version && quieto()) panel.setState(x); } catch {}
});
inicia();
