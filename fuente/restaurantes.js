// Lista de restaurantes, altas y quién entra a cada uno
const aSlug = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40).replace(/-+$/, '');
class Restaurantes {
  constructor(yo) { this.yo = yo; this.state = { hoja: null }; }
  s() { return { pantalla: 'restaurantes', ...this.state }; }
  sucio() { return false; }
  setState(d) { this.state = { ...this.state, ...d }; pinta(); }
  async manda(que, datos, sigue) {
    if (this.state.hoja.espera) return;
    const pon = (d) => this.state.hoja && this.setState({ hoja: { ...this.state.hoja, ...d } });
    pon({ espera: true, error: '' });
    try {
      const x = await api(que, datos); if (!x.ok) return pon({ espera: false, error: x.motivo === 'sesion' ? 'Tu sesión terminó. Recarga la página para volver a entrar.' : (x.error || 'No se guardó. Inténtalo otra vez') + (x.error ? '.' : '') });
      const y = await api('yo'); if (y.ok) this.yo = y; sigue(x);
    } catch { pon({ espera: false, error: 'No se guardó. Revisa tu señal e inténtalo otra vez.' }); }
  }
  renderVals() {
    const { yo } = this, h = this.state.hoja, l = yo.restaurantes, val = (e) => e.target.value, Z = (d) => this.setState({ hoja: { ...h, error: '', ...d } }), H = {};
    if (h && h.t === 'alta') Object.assign(H, { titulo: 'Agregar un restaurante', alta: true, nombre: h.nombre, id: h.id, correo: h.correo, boton: h.espera ? 'Guardando…' : 'Agregar restaurante',
      ponNombre: (e) => Z({ nombre: val(e), ...(h.propio ? {} : { id: aSlug(val(e)) }) }), ponId: (e) => Z({ id: val(e).toLowerCase().replace(/[^a-z0-9-]/g, ''), propio: true }), ponCorreo: (e) => Z({ correo: val(e) }),
      listo: () => (!h.nombre.trim() ? Z({ error: 'Escribe el nombre del restaurante.' }) : this.manda('restaurantes', { nombre: h.nombre, id: h.id, correo: h.correo }, (x) => location.assign('/?r=' + x.id))) });
    if (h && h.t === 'quien') {
      const r = l.find((x) => x.id === h.id);
      Object.assign(H, { titulo: 'Quién entra a ' + r.nombre, quien: true, vacio: !r.correos.length, correo: h.correo, ponCorreo: (e) => Z({ correo: val(e) }), boton: h.espera ? 'Guardando…' : 'Dar acceso',
        correos: r.correos.map((correo) => ({ correo, voz: 'Quitar a ' + correo, quita: () => this.manda('accesos', { menu: r.id, correo, quita: true }, () => Z({ espera: false })) })),
        listo: () => (!h.correo.trim() ? Z({ error: 'Escribe el correo.' }) : this.manda('accesos', { menu: r.id, correo: h.correo }, () => Z({ espera: false, correo: '' }))) });
    }
    if (h) H.error = h.error;
    return { correo: yo.correo, admin: yo.admin, nada: !l.length && !yo.admin, hay: l.length > 0 || yo.admin, titulo: yo.admin ? 'Restaurantes' : '¿Cuál quieres abrir?', H, hayHoja: !!h,
      ayuda: 'https://wa.me/522201435851?text=' + encodeURIComponent('Hola, Bien Visto. Quiero entrar al panel de mi menú con el correo ' + yo.correo + '.'),
      filas: l.map((x) => ({ nombre: x.nombre, abre: '/?r=' + x.id, estado: x.ejemplo ? 'De ejemplo' : x.publicado ? 'Publicado' : 'Sin publicar', quienes: x.correos && x.correos.length ? 'Entra: ' + x.correos.join(', ') : x.ejemplo ? 'Solo entras tú' : 'Su dueño todavía no tiene acceso', accesos: () => this.setState({ hoja: { t: 'quien', id: x.id, correo: '' } }) })),
      nuevo: () => this.setState({ hoja: { t: 'alta', nombre: '', id: '', correo: '' } }), cierra: () => this.setState({ hoja: null }), sale: () => location.assign('/cdn-cgi/access/logout') };
  }
}
