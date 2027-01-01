// Habla con src/index.js. Sin sesión, Access responde con una redirección
const RESTAURANTE = (new URLSearchParams(location.search).get('r') || '').replace(/[^a-z0-9-]/g, '');
let elegido = RESTAURANTE, OTROS = false;
async function api(que, manda) {
  const foto = manda instanceof Blob, r = await fetch('/api/' + que + (elegido ? '?r=' + elegido : ''), { redirect: 'manual', ...(manda ? { method: foto ? 'POST' : 'PUT', body: foto ? manda : JSON.stringify(manda), headers: foto ? {} : { 'Content-Type': 'application/json' } } : {}) });
  if (r.type === 'opaqueredirect' || r.status === 401) return { ok: false, motivo: 'sesion' };
  return r.json();
}
function crea(WEB, DCLogic, DATOS) {
const F = { chilaquiles: 'img/chilaquiles-440.webp', mole: 'img/mole-440.webp', enchiladas: 'img/enchiladas-440.webp', pozole: 'img/pozole-440.webp', sopes: 'img/sopes-440.webp', molletes: 'img/molletes-440.webp', comida: 'img/comida-440.webp', jericalla: 'img/jericalla-440.webp', agua: 'img/agua-440.webp', jugo: 'img/jugo-440.webp', cafe: 'img/cafe-440.webp' };
const DIBUJOS = { chilaquiles: 'Chilaquiles', mole: 'Mole', enchiladas: 'Enchiladas', pozole: 'Pozole', sopes: 'Sopes', molletes: 'Molletes', comida: 'Charola', jericalla: 'Jericalla', agua: 'Agua fresca', jugo: 'Jugo', cafe: 'Café' };
// Cada plantilla trae sus colores, letras y aspectos; la primera de cada lista es la de fábrica
const PALETAS = { mexicana: [
  ['jacaranda', 'Jacaranda', '#5B3A8C', '#FFC83D', '#FFFFFF', 'img/logo-jacaranda.svg'],
  ['jitomate', 'Jitomate', '#B0231D', '#FFB7A3', '#FFFFFF', 'img/logo-jitomate.svg'],
  ['nopal', 'Nopal', '#1D6B45', '#FFB3CB', '#FFFFFF', 'img/logo-nopal.svg'],
  ['anil', 'Añil', '#123F8C', '#FF9A3D', '#FFFFFF', 'img/logo-anil.svg'],
  ['mamey', 'Mamey', '#F4794B', '#3B120B', '#3B120B', 'img/logo-mamey.svg']
], hacienda: [
  // clave, nombre, papel y tinta de Etiqueta, y al final papel y tinta de Cartel. Los mismos de src/plantillas.js en bienvisto-menus
  ['ocre', 'Ocre', '#DDA63A', '#2A140B', '#2A140B', '', '#3A1408', '#EBB750'],
  ['rosa', 'Rosa', '#F4A3AE', '#560A17', '#560A17', '', '#9E0B18', '#F9B8BE'],
  ['nopal', 'Nopal', '#F2B8A0', '#0F3526', '#0F3526', '', '#12492F', '#CDE3B4'],
  ['mar', 'Mar', '#8CCBD0', '#10294F', '#10294F', '', '#0F3F6E', '#A9DBDD'],
  ['chile', 'Chile', '#F0663F', '#1F1712', '#1F1712', '', '#1F1712', '#F5B52E'],
  ['talavera', 'Talavera', '#BFD3F2', '#143A8C', '#143A8C', '', '#143A8C', '#EAF0FB']
], autor: [
  // clave, nombre y [papel, tinta] de Granos, Mazorca y A mano. Los mismos de src/plantillas.js en bienvisto-menus
  ['maiz', 'Maíz', '#CFCBC4', '#231D20', '#231D20', '', ['#E2472F', '#120B0C'], ['#D9D5CF', '#1B1817']],
  ['anil', 'Añil', '#CDD1D6', '#1C2440', '#1C2440', '', ['#2F4AA0', '#FFFFFF'], ['#DEDCD8', '#1D2A66']],
  ['oxido', 'Óxido', '#DCCABC', '#3A1C14', '#3A1C14', '', ['#7D1B26', '#FFFFFF'], ['#E4DBD1', '#82200F']],
  ['mostaza', 'Mostaza', '#E3CFA0', '#2A1F10', '#2A1F10', '', ['#F6B92F', '#201A1B'], ['#EFCB6B', '#1B1817']]
], italiana: [
  // clave, nombre, fondo, tinta y, al final, el color del hilo. Los mismos de src/plantillas.js en bienvisto-menus
  ['bottiglia', 'Botella', '#17502F', '#FFF4D9', '#FFF4D9', '', '#F0CF8E'],
  ['salvia', 'Salvia', '#C9D9C1', '#3A1226', '#3A1226', '', '#A92A09'],
  ['cobalto', 'Cobalto', '#FBF3E2', '#10267F', '#10267F', '', '#1F43C9'],
  ['cielo', 'Cielo', '#A9D8E6', '#3B0F14', '#3B0F14', '', '#A62014'],
  ['melanzana', 'Berenjena', '#4B1440', '#FFEDE0', '#FFEDE0', '', '#FFA070'],
  ['limone', 'Limón', '#F8D24A', '#143526', '#143526', '', '#1B5C3C']
] };
// Plantillas: la quinta casilla en true la vuelve elegible (cuando ya esté construida).
const PLANTILLAS = [
  ['mexicana', 'Mexicana', 'Fondas y comida casera. Tiene tres aspectos: Mantel, Azulejo y Letrero.', ['#5B3A8C', '#FFC83D', 'Caprasimo, Georgia, serif', 'Mole de la abuela', '$168'], true, 'https://menu.bienvisto.com.mx/dona-jacaranda/plantilla-1/'],
  ['hacienda', 'Hacienda', 'Como etiqueta de tequila o cartel de imprenta. Dibuja tu nombre sola y trae dibujos para cocina tradicional, mariscos y tacos.', ['#DDA63A', '#2A140B', 'Texturina, Georgia, serif', 'Mole negro con pato', '$385'], true, 'https://menu.bienvisto.com.mx/casa-tepehuaje/plantilla-2/'],
  ['autor', 'Autor', 'Para restaurantes formales y cocina contemporánea. Tiene tres aspectos: Granos, Mazorca y A mano.', ['#CFCBC4', '#231D20', 'Zilla Autor, Georgia, serif', 'Pesca del día', '$560'], true, 'https://menu.bienvisto.com.mx/xilote/plantilla-3/'],
  ['italiana', 'Italiana', 'Para pastas, pizzas y vinos. Un hilo de pasta escribe tu nombre y dibuja cada sección.', ['#17502F', '#F0CF8E', 'Familjen Italiana, sans-serif', 'Lasagna della nonna', '$208'], true, 'https://menu.bienvisto.com.mx/trattoria-nonna-pia/plantilla-4/'],
  ['tacos', 'Taquería', 'Tacos, tortas y antojitos', ['#F2B705', '#1B1B1B', 'Bowlby One, sans-serif', 'Taco al pastor', '$24'], false, ''],
  ['mariscos', 'Mariscos', 'Cocteles, ceviches y pescados', ['#0B5C7A', '#FFE08A', 'Lilita One, sans-serif', 'Aguachile verde', '$185'], false, ''],
  ['japonesa', 'Japonesa', 'Sushi, ramen y cocina asiática', ['#1F2430', '#FF8A6B', 'Bricolage Grotesque, sans-serif', 'Ramen de cerdo', '$170'], false, '']
];
// Aspectos: mismos platillos, otra presentación. Se combinan con cualquier color y letra.
const ASPECTOS = { mexicana: [['mantel', 'Mantel', 'Borde ondulado y flores'], ['azulejo', 'Azulejo', 'Todo en piezas de talavera'], ['letrero', 'Letrero', 'Pintado a mano, con sombra']],
  hacienda: [['etiqueta', 'Etiqueta', 'Tu nombre dentro de un arco, como etiqueta de tequila'], ['cartel', 'Cartel', 'Una sola tinta y todo al centro, como cartel de imprenta']],
  autor: [['granos', 'Granos', 'Un grano de maíz distinto para cada platillo'], ['mazorca', 'Mazorca', 'Papel recortado y colores planos'], ['mano', 'A mano', 'Todo escrito con pincel, en una sola tinta']],
  italiana: [['hilo', 'El hilo', 'Un hilo de pasta escribe tu nombre']] };
// Juegos de dibujos de la plantilla Hacienda
const DIBS = [['hacienda', 'Hacienda', 'Maguey y olla'], ['mariscos', 'Mariscos', 'Pez, olas y limón'], ['taqueria', 'Taquería', 'Nopal y trompo']];
// El menú dibuja la portada con el nombre, los colores y la letra que se le pidan
const portadaDe = (R, mas) => DOMINIO + '/portada.svg?' + new URLSearchParams({ nombre: R.n || 'Tu restaurante', aspecto: R.asp, letra: R.letra, paleta: R.pal, dibujos: R.dib || 'hacienda', ...(R.logo ? { logo: 1 } : {}), ...mas });
const TINTAS = { jacaranda: ['#3E1F4B', '#2B1236'], jitomate: ['#4A0F0C', '#4A0F0C'], nopal: ['#123F2A', '#0B2E1E'], anil: ['#0D2552', '#081A3D'], mamey: ['#3B120B', '#FFD9C7'] };
const ligaMenu = (s) => DOMINIO + s.ruta + (s.publicado ? '?dueno=1&' : '?vista=' + s.vista + '&');
const enVivo = (s, R) => ligaMenu(s) + 'aspecto=' + R.asp + '&letra=' + R.letra + '&paleta=' + R.pal + (R.dib ? '&dibujos=' + R.dib : '');
const wa = (txt) => 'https://wa.me/522201435851?text=' + encodeURIComponent(txt);
const fotoDe = (f) => F[f] || (/^\/fotos\//.test(f || '') ? DOMINIO + f : /^blob:/.test(f || '') ? f : '');
// Archivos: se preparan en el propio teléfono o computadora y luego se suben ya listos.
const eligeImagen = (camara) => new Promise((si) => {
  const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; if (camara) i.capture = 'environment';
  i.style.display = 'none'; document.body.append(i); i.onchange = () => { si(i.files[0] || null); i.remove(); }; i.oncancel = () => { si(null); i.remove(); }; i.click();
});
const abreImg = (archivo) => new Promise((si, no) => { const u = URL.createObjectURL(archivo), m = new Image(); m.onload = () => { si(m); URL.revokeObjectURL(u); }; m.onerror = () => { no(new Error('imagen')); URL.revokeObjectURL(u); }; m.src = u; });
const lienzo = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
const aUrl = (c) => new Promise((si, no) => c.toBlob((b) => (b ? si(URL.createObjectURL(b)) : no(new Error('imagen'))), 'image/webp', 0.86));
const subeUrl = async (u) => { const x = await api('foto', await (await fetch(u)).blob()); if (!x.ok) throw Object.assign(new Error(x.error || 'subida'), { motivo: x.motivo }); return x.url; };
const preparaFoto = async (a) => {
  const m = await abreImg(a), l = Math.min(m.naturalWidth, m.naturalHeight), T = Math.min(880, l), c = lienzo(T, T), x = c.getContext('2d');
  x.beginPath(); x.roundRect ? x.roundRect(0, 0, T, T, T * 0.12) : x.rect(0, 0, T, T); x.clip();
  x.drawImage(m, (m.naturalWidth - l) / 2, (m.naturalHeight - l) / 2, l, l, 0, 0, T, T); return aUrl(c);
};
// Quita el fondo solo si es liso: parte de las orillas y borra lo que se parece al color de las esquinas.
const preparaLogo = async (a) => {
  const m = await abreImg(a), W0 = m.naturalWidth || 800, H0 = m.naturalHeight || 800, e = Math.min(1, 800 / Math.max(W0, H0)), c = lienzo(W0 * e, H0 * e), x = c.getContext('2d', { willReadFrequently: true });
  x.imageSmoothingQuality = 'high'; x.drawImage(m, 0, 0, c.width, c.height);
  const original = await aUrl(c), w = c.width, h = c.height, im = x.getImageData(0, 0, w, h), d = im.data, esq = [0, w - 1, (h - 1) * w, h * w - 1].map((i) => i * 4), b = esq[0];
  const lejos = (i) => Math.max(Math.abs(d[i] - f[0]), Math.abs(d[i + 1] - f[1]), Math.abs(d[i + 2] - f[2])), f = [d[b], d[b + 1], d[b + 2]];
  if (esq.some((i) => d[i + 3] < 250 || lejos(i) > 24)) return { original, sin: null };
  const visto = new Uint8Array(w * h), cola = []; let n = 0;
  const mete = (p) => { if (!visto[p] && lejos(p * 4) <= 40) { visto[p] = 1; cola.push(p); } };
  for (let i = 0; i < w; i++) { mete(i); mete((h - 1) * w + i); } for (let j = 0; j < h; j++) { mete(j * w); mete(j * w + w - 1); }
  while (cola.length) { const p = cola.pop(), px = p % w; n++; if (px) mete(p - 1); if (px < w - 1) mete(p + 1); if (p >= w) mete(p - w); if (p < (h - 1) * w) mete(p + w); }
  if (n > w * h * 0.985) return { original, sin: null };
  let x0 = w, y0 = h, x1 = 0, y1 = 0;
  for (let p = 0; p < w * h; p++) { const px = p % w, py = (p - px) / w; if (visto[p]) { d[p * 4 + 3] = 0; continue; }
    if (px < x0) x0 = px; if (px > x1) x1 = px; if (py < y0) y0 = py; if (py > y1) y1 = py;
    if ((px && visto[p - 1]) || (px < w - 1 && visto[p + 1]) || (py && visto[p - w]) || (py < h - 1 && visto[p + w])) d[p * 4 + 3] = Math.min(255, Math.round(lejos(p * 4) * 1.6)); }
  x.putImageData(im, 0, 0); const r = lienzo(x1 - x0 + 1, y1 - y0 + 1); r.getContext('2d').drawImage(c, -x0, -y0); return { original, sin: await aUrl(r) };
};
const U = 'una', V = 'varias', LS = [1, 2, 3, 4, 5, 6], LV = [1, 2, 3, 4, 5];
const g = (n, t, o) => ({ n, t, o: o.split(',').map((x) => { const [a, b] = x.trim().split('+'); return [a, b || '']; }) });
const AVISOS = ['Vegetariano', 'Nuez', 'Mariscos', 'Crudo', 'Picante', 'Sin gluten', 'Alcohol', 'Lo más pedido'];
const FRANJAS = [['Mañana', 92, 'De 8 am a 12. La hora con más movimiento es de 10 a 11.'], ['Comida', 180, 'De 12 a 4 pm. La hora más fuerte es de 2 a 3, con 62.'], ['Noche', 40, 'Desde las 4 pm. Es cuando menos lo abren.']];
const DIAS = [['Lun', 38, 'El lunes'], ['Mar', 44, 'El martes'], ['Mié', 47, 'El miércoles'], ['Jue', 61, 'El jueves'], ['Vie', 58, 'El viernes'], ['Sáb', 64, 'El sábado']];
const TOP = [['Chilaquiles de la casa', 88, 37], ['Mole de la abuela', 64, 6], ['Pozole rojo', 57, 24], ['Enchiladas', 49, 18], ['Comida del día', 45, 21]];
const SEMANA = [[1, 'L', 'lunes'], [2, 'M', 'martes'], [3, 'M', 'miércoles'], [4, 'J', 'jueves'], [5, 'V', 'viernes'], [6, 'S', 'sábado'], [0, 'D', 'domingo']];
const GUISADOS = ['Bistec en pasilla', 'Picadillo', 'Tinga de pollo', 'Chicharrón en salsa verde', 'Tortitas de papa', 'Costilla en adobo'];
const SOPAS = ['Fideo', 'Verduras', 'Lentejas', 'Tortilla'], AGUAS = ['Jamaica', 'Horchata', 'Limón con chía', 'Tamarindo'];
const DOMINIO = 'https://menu.bienvisto.com.mx';
// Día y hora de Guadalajara
const reloj = () => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Mexico_City', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map((x) => [x.type, x.value])); return [['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), +p.hour + p.minute / 60]; };
const fechaMx = (mas = 0) => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Mexico_City', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(Date.now() + mas * 864e5));
let [HOY, AHORA] = reloj();
const REDES = [
  ['instagram', 'Instagram', 'Tu usuario', '@tufonda', 'https://www.instagram.com/', 'M7 6h2l1.5-2h3L15 6h2a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3zM12 9a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z'],
  ['facebook', 'Facebook', 'El nombre de tu página', 'tufonda', 'https://www.facebook.com/', 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5M16 11.5a2.5 2.5 0 1 0-1-4.8M17 14.2c2 .5 3.5 2.300 3.500 4.800'],
  ['tiktok', 'TikTok', 'Tu usuario', '@tufonda', 'https://www.tiktok.com/@', 'M9 18a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM11.500 15.500V5l7-1.500v10M16 16a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z'],
  ['youtube', 'YouTube', 'Tu canal', '@tufonda', 'https://www.youtube.com/@', 'M5 6h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM10.500 9.500v5l4-2.500z'],
  ['google', 'Reseñas en Google', 'El enlace de tus reseñas', 'g.page/r/...', '', 'M12 4l2.500 5.200 5.700.8-4.100 4 1 5.600-5.100-2.700-5.100 2.700 1-5.600-4.100-4 5.700-.8z'],
  ['web', 'Sitio web', 'La dirección de tu sitio', 'tufonda.com', '', 'M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17zM3.500 12h17M12 3.500c5 5 5 12 0 17M12 3.500c-5 5-5 12 0 17']
];
const grosor = (k) => (['casera', 'sobria', 'bucatini', 'spaghetti', 'fettuccine'].includes(k) ? 700 : 400);
const red = (k) => REDES.find((x) => x[0] === k);
const limpiaRed = (k, v) => { const s = v.trim().replace(/^https?:\/\/(www\.)?/i, '').replace(/\/+$/, ''); return red(k)[4] ? s.replace(/^(instagram|facebook|tiktok|youtube)\.com\/?/i, '').split('?')[0].replace(/^@+/, '') : s; };
const redVale = (k, v) => { const s = limpiaRed(k, v); return red(k)[4] ? /^[\w.\-\/]+$/.test(s) : /^[^\s]+\.[^\s]{2,}$/.test(s); };
const redTxt = (x) => (['instagram', 'tiktok', 'youtube'].includes(x.k) ? '@' : '') + x.v;
const LETRAS = { mexicana: [
  ['redonda', 'Redonda', 'Caprasimo, Georgia, serif', 'Figtree, sans-serif'],
  ['rotulo', 'Rótulo', 'Bowlby One, sans-serif', 'Gabarito, sans-serif'],
  ['cartel', 'Cartel', 'Lilita One, sans-serif', 'Figtree, sans-serif'],
  ['casera', 'Casera', 'Sansita, Georgia, serif', 'Gabarito, sans-serif'],
  ['sobria', 'Sobria', 'Bricolage Grotesque, sans-serif', 'Bricolage Grotesque, sans-serif']
], hacienda: [
  ['rotulo', 'Rótulo', 'Alegreya Sans, sans-serif', 'Alegreya Sans, sans-serif'],
  ['imprenta', 'Imprenta', 'Texturina, Georgia, serif', 'Alegreya Sans, sans-serif'],
  ['cantera', 'Cantera', 'Alegreya, Georgia, serif', 'Alegreya Sans, sans-serif'],
  ['vaquera', 'Vaquera', 'Alegreya Sans, sans-serif', 'Alegreya Sans, sans-serif'],
  ['brocha', 'Brocha', 'Alegreya Sans, sans-serif', 'Alegreya Sans, sans-serif']
], autor: [
  // Cada aspecto tiene las suyas; la quinta casilla dice en cuáles va. La original toma la letra de LETRA_AUTOR
  ['propia', 'Original', 'Zilla Autor, Georgia, serif', 'Host Autor, sans-serif', ['granos', 'mazorca', 'mano']],
  ['tallada', 'Tallada', 'Tallada Autor, Georgia, serif', 'Host Autor, sans-serif', ['granos', 'mazorca']],
  ['buril', 'Buril', 'Buril Autor, Georgia, serif', 'Host Autor, sans-serif', ['granos', 'mazorca']],
  ['redonda', 'Redonda', 'Redonda Autor, sans-serif', 'Host Autor, sans-serif', ['granos', 'mazorca']],
  ['fina', 'Fina', 'Fina Autor, Georgia, serif', 'Host Autor, sans-serif', ['granos', 'mazorca']],
  ['plana', 'Brocha plana', 'Plana Autor, cursive', 'Mynerve Autor, cursive', ['mano']],
  ['carrizo', 'Carrizo', 'Carrizo Autor, cursive', 'Mynerve Autor, cursive', ['mano']],
  ['seca', 'Brocha seca', 'Seca Autor, cursive', 'Mynerve Autor, cursive', ['mano']]
], italiana: [
  // El nombre y los títulos se dibujan con el hilo; la letra dice qué tan grueso va
  ['bucatini', 'Bucatini', 'Familjen Italiana, sans-serif', 'Familjen Italiana, sans-serif'],
  ['spaghetti', 'Spaghetti', 'Familjen Italiana, sans-serif', 'Familjen Italiana, sans-serif'],
  ['fettuccine', 'Fettuccine', 'Familjen Italiana, sans-serif', 'Familjen Italiana, sans-serif']
] };
const LETRA_AUTOR = { granos: ['Zilla Autor, Georgia, serif', 'Host Autor, sans-serif'], mazorca: ['Host Autor, sans-serif', 'Host Autor, sans-serif'], mano: ['Pincel Autor, cursive', 'Mynerve Autor, cursive'] };
const mm = (id, n, modo, secs, r) => ({ id, n, modo, secs, r: r || [], f: ['', ''], on: true, fuera: 'final' });
const MODELOS = { Desayuno: ['horario', LS, 8, 13], Comida: ['horario', LS, 13, 18], Cena: ['horario', LS, 19, 23], Permanente: ['siempre', LS, 8, 18] };
const limpia = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const num = (t) => String(t).replace(/[^0-9]/g, '').slice(0, 5);
const pesos = (n) => '$' + String(Number(n)).replace(/\B(?=(\d{3})+$)/g, ',');
const hora = (x) => {
  const n = x % 24, e = Math.floor(n), m = n % 1 ? ':30' : '';
  if (n === 12) return '12 del día';
  if (n === 0) return '12 de la noche';
  return ((e % 12) || 12) + m + (e < 12 ? ' am' : ' pm');
};
const mayus = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const lista = (a) => (a.length > 1 ? a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1] : a[0] || '');
const diasTxt = (d) => {
  const i = SEMANA.map((x, k) => (d.includes(x[0]) ? k : -1)).filter((k) => k >= 0);
  if (i.length === 7) return 'Todos los días';
  if (!i.length) return 'Ningún día';
  if (i.length > 2 && i[i.length - 1] - i[0] === i.length - 1) return mayus(SEMANA[i[0]][2]) + ' a ' + SEMANA[i[i.length - 1]][2];
  return mayus(lista(i.map((k) => SEMANA[k][2])));
};
const horarioTxt = (h) => (h ? diasTxt(h.d) + ', de ' + hora(h.de) + ' a ' + hora(h.a) : 'Siempre que se vea su menú');
const turnosTxt = (t) => (t.length ? t.map((x) => hora(x[0]) + ' a ' + hora(x[1])).join(' y ') : 'Cerrado');
const enRango = (r, d, h) => (r.d.includes(d) && h >= r.de && h < r.a) || (r.a > 24 && r.d.includes((d + 6) % 7) && h < r.a - 24);
const abre = (t, d, h) => SEMANA.some(([k]) => t[k].some((x) => enRango({ d: [k], de: x[0], a: x[1] }, d, h)));
const fechaDe = (d) => fechaMx((d - HOY + 7) % 7);
const cierraA = (t, h) => { const x = t[HOY].find((y) => h >= y[0] && h < y[1]); return x ? x[1] : t[(HOY + 6) % 7].find((y) => y[1] > 24 && h < y[1] - 24)?.[1] ?? 0; };
const seVe = (m, d, h) => (m.modo === 'siempre' ? true : m.modo === 'manual' ? m.on : m.modo === 'fechas' ? fechaDe(d) >= m.f[0] && fechaDe(d) <= m.f[1] : m.r.some((r) => enRango(r, d, h)));
const MESES = 'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split(' ');
const fechaTxt = (f) => Number(f.slice(8)) + ' de ' + MESES[Number(f.slice(5, 7)) - 1];
const cuandoTxt = (m) => (m.modo === 'siempre' ? 'Siempre que estés abierto' : m.modo === 'manual' ? 'Cuando tú lo enciendas' : m.modo === 'fechas' ? 'Del ' + fechaTxt(m.f[0]) + ' al ' + fechaTxt(m.f[1]) : m.r.map(horarioTxt).join('. '));
const choque = (m, t) => {
  if (m.modo !== 'horario') return '';
  const mal = [...new Set(m.r.flatMap((r) => r.d.filter((d) => !t[d].some((x) => r.de < x[1] && r.a > x[0]))))];
  return mal.length ? 'A esa hora no abres: ' + diasTxt(mal).toLowerCase() + '. ' + (mal.length > 1 ? 'Esos días' : 'Ese día') + ' no se verá.' : '';
};
const raro = (antes, ahora) => antes > 0 && (ahora > antes * 1.5 || ahora < antes * 0.5);
const secDe2 = (n, lista) => { const r = (t) => limpia(t).replace(/e?s$/, ''); return n ? lista.find((x) => r(x) === r(n)) || n : 'Otros'; };
const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const pinta = (on) => (on ? { fondo: '#0E6B5C', texto: '#FFFFFF', borde: '#0E6B5C' } : { fondo: '#FFFFFF', texto: '#12302B', borde: '#6B897E' });
const pizarra = (y) => [...y.gs, 'Sopa de ' + y.sopa.toLowerCase(), 'Agua de ' + y.agua.toLowerCase()].map((n) => ({ n }));
const abreEd = (p) => ({ n: p.n, d: p.d, s: p.s, f: p.f, t: p.t, g: p.g, h: p.h, pr: p.pr.map((x) => [x[0], p.px ? '' : String(x[1])]), px: p.px || '' });
const VACIO = { n: '', d: '', s: '', f: '', t: [], g: [], h: null, pr: [['', '']] };
const INI = {
  pantalla: 'inicio', q: '', filtro: '', soloNo: false, hoja: null, ed: null, edId: null, consejo: false, err: false, aviso: null, corte: 'franja', barra: null,
  hoy: DATOS.hoyListo || { sopa: 'Fideo', gs: [], agua: 'Jamaica' }, otro: '', propios: [], otroAv: false, R: null, pd: HOY, ph: Math.min(23, Math.max(5, Math.round(AHORA * 2) / 2)), masivo: null, codigo: false, correo: '', cambios: [], ...DATOS
};
// Lo que se guarda en la base; lo demás solo vive en la pantalla
const IM = { fase: 'elige', txt: '', error: '', texto: '', fotos: [], filas: [], ve: false, cortado: false };
const GUARDA = ['lista', 'secs', 'menus', 'rest', 'hoyListo', 'otros', 'cerrado', 'publicado'];
let cola = Promise.resolve(), cuenta = 0;
class Component extends DCLogic {
  state = {};
  s() { return { ...INI, pantalla: this.props.pantalla ?? 'inicio', ...this.state }; }
  componentWillUnmount() { clearTimeout(this.reloj); }
  cierra(d) { this.setState({ hoja: null, ...d }); }
  avisa(aviso, ms) { clearTimeout(this.reloj); this.setState({ aviso }); if (ms) this.reloj = setTimeout(() => this.setState({ aviso: null }), ms); }
  // Manda el cambio a la base. Si alguien más guardó antes, trae lo último y lo aplica encima.
  async manda(aplica) {
    const yo = () => (typeof panel !== 'undefined' && panel ? panel : this); let s = yo().s();
    for (let i = 0; i < 3; i++) {
      const res = aplica(s), d = { ...s, ...res }, x = await api('menu', { version: s.version, estado: Object.fromEntries(GUARDA.map((k) => [k, d[k]])) });
      if (x.ok) { const { ok, ...nuevo } = x; yo().setState({ ...res, ...nuevo }); return; }
      if (x.motivo !== 'version') throw Object.assign(new Error(x.error || ''), { motivo: x.motivo });
      const { ok, ...f } = await api('menu'); s = { ...yo().s(), ...f };
    }
    throw new Error('');
  }
  guarda(txt, aplica, cambio) {
    const yo = () => (typeof panel !== 'undefined' && panel ? panel : this);
    yo().avisa({ t: 'espera', txt: 'Guardando…' });
    cola = cola.then(() => this.manda(aplica)).then(() => {
      const c = cambio && { ...cambio, id: 'c' + (++cuenta), hora: 'A las ' + new Date().toLocaleTimeString('en-US', { timeZone: 'America/Mexico_City', hour: 'numeric', minute: '2-digit' }).toLowerCase() };
      if (c) yo().setState({ cambios: [c, ...yo().s().cambios].slice(0, 20) });
      yo().avisa({ t: 'listo', txt, ac: c ? 'Deshacer' : '', f: c ? () => yo().revierte(c) : null }, 8000);
    }).catch((e) => {
      if (e.motivo === 'sesion') return yo().avisa({ t: 'falla', txt: 'No se guardó: tu sesión terminó.', ac: 'Volver a entrar', f: () => location.reload() });
      if (e.motivo === 'datos') return yo().avisa({ t: 'falla', txt: 'No se guardó. ' + e.message + '.' }, 10000);
      yo().avisa({ t: 'falla', txt: 'No se guardó. Revisa tu señal; tu menú sigue como estaba.', ac: 'Reintentar', f: () => yo().guarda(txt, aplica, cambio) });
    });
  }
  revierte(c) { this.guarda('Listo, quedó como antes.', (st) => ({ ...c.rev(st), cambios: st.cambios.filter((x) => x.id !== c.id) })); }
  cambia(id, d) { return (s) => ({ lista: s.lista.map((p) => (p.id === id ? { ...p, ...d } : p)) }); }
  origen(s) { const p = s.edId === null ? null : s.lista.find((x) => x.id === s.edId) || s.lista[0]; return p ? abreEd(p) : VACIO; }
  sucio(s) { return (s.ed && !igual(s.ed, this.origen(s))) || (s.R && !igual(s.R, s.rest)) || !!(s.im && s.im.filas.length); }
  sale(d) {
    const s = this.s(), va = () => this.setState({ hoja: null, ed: null, R: null, im: null, err: false, consejo: false, otroAv: false, ...d });
    if (this.sucio(s)) this.setState({ hoja: { t: 'dejar', va } }); else va();
  }
  abre(id, mas) { this.sale({ pantalla: WEB ? 'menu' : 'editar', edId: id, masivo: null, nuevo: id === null, ...mas }); }
  async archivo(camara, prepara, pon) {
    const a = await eligeImagen(camara), yo = typeof panel !== 'undefined' && panel ? panel : this; if (!a) return;
    yo.avisa({ t: 'espera', txt: 'Preparando tu imagen…' });
    try { const x = await prepara(a); yo.avisa(null); pon(yo, x); } catch (e) { yo.cierra(); yo.avisa({ t: 'falla', txt: e.message === 'imagen' ? 'No pudimos abrir «' + a.name + '». Elige una imagen JPG o PNG.' : 'No se pudo subir la imagen. Revisa tu señal e inténtalo otra vez.' }, 8000); }
  }
  // Subir el menú completo: lee uno por uno y junta lo que encuentra para revisarlo
  async lee(archivos, esFoto) {
    if (!archivos.length) return; const yo = () => (typeof panel !== 'undefined' && panel ? panel : this), Z = (d) => yo().setState({ im: { ...yo().s().im, ...d } }), v = yo().s().im || IM, fallas = [];
    const pasa = (i) => Z({ ...(i ? {} : v), fase: 'lee', error: '', txt: esFoto ? 'Leyendo la foto' + (archivos.length > 1 ? ' ' + (i + 1) + ' de ' + archivos.length : '') + '…' : 'Leyendo tu menú…' });
    for (const [i, a] of archivos.entries()) {
      pasa(i);
      try {
        let x; if (esFoto) { const f = await fotoMenu(a); x = await api('leer', f.b); if (!x.ok) throw Object.assign(new Error(x.error || ''), { motivo: x.motivo, claro: !!x.error }); const im = yo().s().im; if (!im) return; Z({ fotos: [...im.fotos, { url: f.url }] }); } else x = await leeArchivo(a);
        const im = yo().s().im; if (!im) return; // salió mientras leíamos
        Z({ filas: [...im.filas, ...x.platillos.filter((p) => !im.filas.some((q) => limpia(q.n) === limpia(p.n) && limpia(q.s) === limpia(p.s))).map((p) => ({ ...p, k: 'f' + (++cuenta), pr: p.pr.map(([n, y]) => [n, y ? String(y) : '']) }))], cortado: im.cortado || !!x.cortado });
      } catch (e) { console.error(e); if (!yo().s().im) return; fallas.push((archivos.length > 1 ? 'Archivo ' + (i + 1) + ': ' : '') + (e.motivo === 'sesion' ? 'Tu sesión terminó. Recarga la página' : e.message === 'imagen' ? 'No pudimos abrir la imagen. Usa JPG o PNG' : e.claro ? e.message : 'No se pudo leer. Revisa tu señal e inténtalo otra vez') + '.'); if (['sesion', 'limite'].includes(e.motivo)) break; }
    }
    const im = yo().s().im; if (im) { Z({ fase: im.filas.length ? 'revisa' : 'elige', error: fallas.join(' ') }); window.scrollTo(0, 0); }
  }
  guardaPrecio(p, v) {
    const antes = p.pr, pr = p.pr.map((x, i) => [x[0], Number(v[i])]);
    const uno = v.length === 1;
    this.cierra();
    this.guarda(uno ? p.n + ' ya cuesta ' + pesos(v[0]) + ' en tu menú.' : 'Los precios de ' + p.n + ' ya cambiaron.', this.cambia(p.id, { pr, px: '' }), { txt: p.n + ': ' + (uno ? (p.px ? '' : 'de ' + pesos(antes[0][1]) + ' a ') + pesos(v[0]) : 'precios nuevos'), rev: this.cambia(p.id, { pr: antes, px: p.px }) });
  }
  renderVals() {
    [HOY, AHORA] = reloj();
    const s = this.s(), L = s.lista, pon = (d) => this.setState(d), h = s.hoja, val = (e) => e.target.value;
    const luego = (txt) => () => this.avisa({ t: 'listo', txt }, 5000);

    const filas = L.map((p) => {
      const precios = p.px ? ['Varía'] : p.pr.map((x) => pesos(x[1])), sel = WEB && s.edId === p.id && s.pantalla === 'menu';
      return {
        ...p, foto: fotoDe(p.f), precios: precios.map((txt) => ({ txt })), visible: !p.oculto, sel, fila: sel ? '#E7F0EC' : p.hay ? '#FFFFFF' : '#FFF8E8',
        campos: p.pr.map((x, i) => ({ rotulo: x[0], voz: 'Precio de ' + p.n + ' ' + x[0], valor: s.masivo ? s.masivo[p.id + '-' + i] ?? String(x[1]) : '', borde: s.masivo && num(s.masivo[p.id + '-' + i] ?? x[1]) !== String(x[1]) ? '#0E6B5C' : '#6B897E', fondo: s.masivo && num(s.masivo[p.id + '-' + i] ?? x[1]) !== String(x[1]) ? '#E7F0EC' : '#FFFFFF', pon: (e) => pon({ masivo: { ...s.masivo, [p.id + '-' + i]: num(val(e)) } }) })),
        edita: () => this.abre(p.id), editaVoz: 'Editar ' + p.n,
        precio: () => pon({ hoja: { t: 'precio', id: p.id, v: p.pr.map((x) => String(x[1])) } }), precioVoz: 'Cambiar precio de ' + p.n + ', ' + precios.join(' y '),
        cambia: () => this.guarda(p.hay ? 'Tus clientes ya ven que se acabó: ' + p.n + '. Se enciende solo mañana.' : 'Ya está disponible otra vez: ' + p.n + '.', this.cambia(p.id, { hay: !p.hay, solo: true }), { txt: p.n + (p.hay ? ': se acabó' : ': disponible otra vez'), rev: this.cambia(p.id, { hay: p.hay }) }),
        muestra: () => this.guarda(p.n + ' vuelve a verse en tu menú.', this.cambia(p.id, { oculto: false })),
        hayVoz: 'Hay ' + p.n, noHay: !p.hay,
        color: p.hay && !p.oculto ? '#12302B' : '#4A5F59', tacha: p.hay ? 'none' : 'line-through',
        acabado: !p.hay && !p.oculto, hayTxt: p.hay ? 'Hay' : 'No hay', riel: p.hay ? '#0E6B5C' : '#6B7C76', lado: p.hay ? 'flex-end' : 'flex-start',
        regresa: [[true, 'Mañana'], [false, 'Cuando yo avise']].map(([k, n]) => ({ n, on: p.solo === k, ...pinta(p.solo === k), voz: p.n + ' vuelve ' + n.toLowerCase(), elige: () => p.solo !== k && this.guarda(k ? p.n + ': se enciende solo mañana.' : p.n + ': queda apagado hasta que tú lo enciendas.', this.cambia(p.id, { solo: k })) }))
      };
    });
    const agotados = filas.filter((p) => !p.hay && !p.oculto);
    const visibles = filas.filter((p) => (!s.filtro || p.s === s.filtro) && (!s.soloNo || !p.hay) && limpia(p.n).includes(limpia(s.q.trim())));
    const secciones = s.secs.map((n) => ({ n, platillos: visibles.filter((p) => p.s === n) })).filter((x) => x.platillos.length);
    const cambiados = s.masivo ? L.flatMap((p) => p.pr.map((x, i) => [p, i, s.masivo[p.id + '-' + i]])).filter(([p, i, v]) => v !== undefined && v !== String(p.pr[i][1])) : [];
    const malos = cambiados.filter(([, , v]) => !Number(v));
    const raros = cambiados.filter(([p, i, v]) => raro(p.pr[i][1], Number(v)));
    const guardaMasivo = () => {
      if (!cambiados.length || malos.length) return;
      const sigue = () => {
        const de = (campo) => (st) => ({ lista: st.lista.map((p) => ({ ...p, pr: p.pr.map((x, i) => { const c = cambiados.find((k) => k[0].id === p.id && k[1] === i); return c ? [x[0], campo === 'antes' ? c[0].pr[i][1] : Number(c[2])] : x; }) })) });
        this.cierra();
        this.guarda(cambiados.length + (cambiados.length > 1 ? ' precios ya cambiaron en tu menú.' : ' precio ya cambió en tu menú.'), (st) => ({ ...de('ahora')(st), masivo: null }), { txt: cambiados.length + (cambiados.length > 1 ? ' precios nuevos' : ' precio nuevo'), rev: de('antes') });
      };
      if (raros.length) pon({ hoja: { t: 'raros', sigue, txt: raros.map(([p, i, v]) => p.n + ': de ' + pesos(p.pr[i][1]) + ' a ' + pesos(v)).join('. ') + '.' } }); else sigue();
    };

    const E = s.ed || this.origen(s), esNuevo = s.edId === null, sucio = !igual(E, this.origen(s));
    const pone = (d) => pon({ ed: { ...E, ...d } });
    const faltan = { n: !E.n.trim(), pr: (!(E.px && E.pr.length === 1) && E.pr.some((x) => !Number(x[1]))) || (E.pr.length > 1 && E.pr.some((x) => !x[0].trim())), s: !E.s };
    const conAlgo = sucio || esNuevo, ver = (k) => s.err && faltan[k];
    // Avisos escritos por el dueño: los que ya usa en otros platillos salen como opción.
    const propios = [...new Set([...L.flatMap((x) => x.t), ...s.propios, ...E.t])].filter((n) => !AVISOS.includes(n));
    const conOtro = () => { const n = mayus((E.ot || '').trim().replace(/\s+/g, ' ')), ya = [...AVISOS, ...propios].find((x) => x.toLowerCase() === n.toLowerCase()) || n; return !n || E.t.includes(ya) ? E.t : [...E.t, ya]; };
    const guardaEd = () => {
      if (!conAlgo) return;
      if (faltan.n || faltan.pr || faltan.s) return pon({ err: true });
      const p = L.find((x) => x.id === s.edId), datos = { ...E, ot: undefined, t: conOtro(), n: E.n.trim(), d: E.d.trim(), pr: E.pr.map((x) => [x[0].trim(), Number(x[1])]), px: E.pr.some((x) => Number(x[1])) ? '' : E.px };
      const fuera = { ed: null, otroAv: false, err: false, consejo: false, hoja: null, ...(WEB ? {} : { pantalla: 'menu' }) };
      const sigue = () => {
        this.cierra();
        const id = 'n-' + Date.now().toString(36);
        if (esNuevo) this.guarda(datos.n + ' ya está en tu menú.', (st) => ({ lista: [...st.lista, { ...datos, id, hay: true, solo: true, oculto: false }], ...fuera, edId: WEB ? id : null, nuevo: false }), { txt: datos.n + ': platillo nuevo', rev: (st) => ({ lista: st.lista.filter((x) => x.id !== id), edId: null }) });
        else this.guarda(datos.n + ' ya cambió en tu menú.', (st) => ({ ...this.cambia(p.id, datos)(st), ...fuera }), { txt: datos.n + ': cambios en el platillo', rev: this.cambia(p.id, abreEd(p) && { n: p.n, d: p.d, s: p.s, f: p.f, t: p.t, g: p.g, h: p.h, pr: p.pr, px: p.px }) });
      };
      const mal = p && p.pr.length === datos.pr.length ? datos.pr.filter((x, i) => raro(p.pr[i][1], x[1])) : [];
      if (mal.length) pon({ hoja: { t: 'raros', sigue, txt: p.n + ': de ' + p.pr.map((x) => pesos(x[1])).join(' y ') + ' a ' + datos.pr.map((x) => pesos(x[1])).join(' y ') + '.' } }); else sigue();
    };
    const op = (o) => o.map((x) => x[0].toLowerCase() + (x[1] ? ' +' + pesos(x[1]) : '')).join(', ');
    const pEd = L.find((x) => x.id === s.edId);
    const ed = {
      titulo: esNuevo ? 'Platillo nuevo' : 'Editar platillo', n: E.n, d: E.d, s: E.s || 'Elige una sección', vistaN: E.n || 'Nombre del platillo', vistaD: E.d,
      vistaPrecio: E.px && !Number(E.pr[0][1]) ? E.px : (E.pr.length > 1 ? 'desde ' : '') + pesos(E.pr[0][1] || 0), foto: fotoDe(E.f), tieneFoto: !!fotoDe(E.f), avisos: E.t.filter((t) => t !== 'Lo más pedido').map((t) => (t === 'Nuez' ? 'Contiene nuez' : t)).join(', '),
      fotoBoton: fotoDe(E.f) ? 'Cambiar imagen' : 'Agregar imagen', ponN: (e) => pone({ n: val(e) }), ponD: (e) => pone({ d: val(e) }),
      cuenta: E.d.length > 70 ? 'Lleva ' + E.d.length + ' letras. Es mejor no pasar de 70.' : E.d.length + ' de 70 letras', cuentaColor: E.d.length > 70 ? '#8A5A00' : '#4A5F59',
      consejo: s.consejo, errN: ver('n'), errP: ver('pr'), errS: ver('s'), bordeN: ver('n') ? '#B3261E' : '#6B897E', bordeP: ver('pr') ? '#B3261E' : '#6B897E', bordeS: ver('s') ? '#B3261E' : '#6B897E',
      varios: E.pr.length > 1, unPrecio: E.pr.length === 1, precioUno: E.pr[0][1], ponUno: (e) => pone({ pr: [[E.pr[0][0], num(val(e))]] }),
      precios: E.pr.map((x, i) => ({ nombre: x[0], valor: x[1], vozN: 'Nombre del tamaño ' + (i + 1), vozV: 'Precio del tamaño ' + (i + 1), ponN: (e) => pone({ pr: E.pr.map((y, j) => (j === i ? [val(e), y[1]] : y)) }), ponV: (e) => pone({ pr: E.pr.map((y, j) => (j === i ? [y[0], num(val(e))] : y)) }), quita: () => pone({ pr: E.pr.length === 2 ? E.pr.filter((y, j) => j !== i).map((y) => ['', y[1]]) : E.pr.filter((y, j) => j !== i) }) })),
      masTamano: () => pone({ pr: E.pr.length === 1 ? [[E.pr[0][0] || 'Chico', E.pr[0][1]], ['Grande', '']] : [...E.pr, ['', '']] }), tamanoBoton: E.pr.length > 1 ? 'Agregar otro tamaño' : 'Tiene varios tamaños',
      grupos: E.g.map((x, i) => ({ n: x.n, regla: x.t === U ? '(elige una)' : '(opcional)', txt: mayus(op(x.o)), abre: () => pon({ hoja: { t: 'grupo', i, n: x.n, k: x.t, o: x.o } }) })),
      masGrupo: () => pon({ hoja: { t: 'grupo', i: -1, n: '', k: U, o: [['', ''], ['', '']] } }),
      etiquetas: [...AVISOS, ...propios].map((n) => { const on = E.t.includes(n); return { n, on, ...pinta(on), cambia: () => pone({ t: on ? E.t.filter((x) => x !== n) : [...E.t, n] }) }; }).concat({ n: 'Otro', on: false, ...pinta(false), cambia: () => pon({ otroAv: !s.otroAv, ed: { ...E, ot: undefined } }) }),
      otroAv: s.otroAv, ot: E.ot || '', ponOt: (e) => pone({ ot: val(e).slice(0, 30) || undefined }), agregaOt: () => { const t = conOtro(); pon({ ed: { ...E, t, ot: undefined }, propios: [...s.propios, ...t], otroAv: false }); },
      horario: horarioTxt(E.h), abreHorario: () => pon({ hoja: { t: 'horario', h: E.h || { d: SEMANA.map((x) => x[0]).filter((x) => s.rest.t[x].length), de: 8, a: 18 }, siempre: !E.h } }),
      abreImagen: () => pon({ hoja: { t: 'imagen' } }), abreSeccion: () => pon({ hoja: { t: 'secciones', para: 'platillo' } }),
      boton: !conAlgo ? 'Sin cambios por guardar' : esNuevo ? 'Guardar platillo' : 'Guardar cambios', botonFondo: conAlgo ? '#0E6B5C' : '#D6E3DD', botonTexto: conAlgo ? '#FFFFFF' : '#3F544E', guarda: guardaEd,
      atras: () => this.sale({ pantalla: 'menu', edId: null, nuevo: false }), existe: !esNuevo, ocultaBoton: pEd && pEd.oculto ? 'Volver a mostrarlo' : 'Ocultar por ahora',
      oculta: () => { const o = !pEd.oculto; this.guarda(o ? pEd.n + ' ya no se ve en tu menú.' : pEd.n + ' vuelve a verse en tu menú.', (st) => ({ ...this.cambia(pEd.id, { oculto: o })(st) }), { txt: pEd.n + (o ? ': oculto' : ': visible'), rev: this.cambia(pEd.id, { oculto: !o }) }); },
      borra: () => pon({ hoja: { t: 'borrar', id: s.edId } })
    };

    const t = h ? h.t : '', H = {};
    if (t === 'precio') {
      const p = L.find((x) => x.id === h.id), ponV = (i, v) => pon({ hoja: { ...h, seguro: false, v: h.v.map((x, j) => (j === i ? num(v) : x)) } });
      const hayV = h.v.every((v) => Number(v) > 0), listo = hayV && h.v.some((v, i) => Number(v) !== p.pr[i][1]), mal = h.v.some((v, i) => raro(p.pr[i][1], Number(v)));
      Object.assign(H, { n: p.n, antes: p.px ? 'Ahora dice «' + p.px + '»' : 'Ahora cuesta ' + p.pr.map((x) => pesos(x[1])).join(' y '), pide: !h.seguro, seguro: !!h.seguro, nuevoTxt: h.v.map(pesos).join(' y '), antesTxt: p.pr.map((x) => pesos(x[1])).join(' y '),
        fondo: listo ? '#0E6B5C' : '#E7F0EC', color: listo ? '#FFFFFF' : '#3F544E', boton: !listo ? 'Escribe el precio nuevo' : h.v.length > 1 ? 'Guardar precios' : 'Guardar ' + pesos(h.v[0]),
        guarda: () => { if (listo) mal ? pon({ hoja: { ...h, seguro: true } }) : this.guardaPrecio(p, h.v); }, si: () => this.guardaPrecio(p, h.v), corrige: () => pon({ hoja: { ...h, seguro: false } }),
        precios: h.v.map((valor, i) => { const r = p.pr[i][0] || 'Precio nuevo'; return { valor, rotulo: r, pon: (e) => ponV(i, val(e)), menos: () => ponV(i, Math.max(0, Number(valor) - 5)), mas: () => ponV(i, Number(valor) + 5), menosVoz: r + ', bajar 5 pesos', masVoz: r + ', subir 5 pesos' }; }) });
    }
    if (t === 'secciones') {
      const deMenu = h.para === 'menu', actual = deMenu ? s.filtro : E.s;
      H.titulo = deMenu ? 'Secciones' : '¿En qué sección va?';
      Object.assign(H, { crear: !deMenu, nv: h.nv || '', ponNv: (e) => pon({ hoja: { ...h, nv: val(e) } }), crea: () => { const n = (h.nv || '').trim(); if (!n || s.secs.includes(n)) return; this.cierra({ secs: [...s.secs, n], menus: s.menus.map((m) => (m === s.menus.find((x) => x.modo === 'siempre') ? { ...m, secs: [...m.secs, n] } : m)), ed: { ...E, s: n } }); } });
      H.ops = [...(deMenu ? [['', 'Todo el menú', L.length]] : []), ...s.secs.map((n) => [n, n, L.filter((p) => p.s === n).length])].map(([k, n, c]) => ({ n, c: c + (c === 1 ? ' platillo' : ' platillos'), on: k === actual, fondo: k === actual ? '#E7F0EC' : '#FFFFFF', elige: () => (deMenu ? this.cierra({ filtro: k, soloNo: false }) : this.cierra({ ed: { ...E, s: k } })) }));
    }
    if (t === 'imagen') { H.dibujos = Object.keys(F).map((k) => ({ n: DIBUJOS[k], src: F[k], on: E.f === k, borde: E.f === k ? '#0E6B5C' : '#CFDDD6', elige: () => this.cierra({ ed: { ...E, f: k } }) })); H.tiene = !!E.f; H.quita = () => this.cierra({ ed: { ...E, f: '' } }); const sube = (cam) => () => this.archivo(cam, async (a) => subeUrl(await preparaFoto(a)), (yo, f) => { const q = yo.s(); yo.cierra({ ed: { ...(q.ed || yo.origen(q)), f } }); }); H.camara = sube(true); H.archivo = sube(false); H.conCamara = !WEB; H.propia = F[E.f] ? '' : fotoDe(E.f); H.conPropia = !!H.propia; }
    if (t === 'logo') {
      H.ops = [['Sin fondo', h.sin], ['Como lo subiste', h.original]].filter((x) => x[1]).map(([n, src]) => ({ n, src, on: h.usa === src, borde: h.usa === src ? '#0E6B5C' : '#CFDDD6', elige: () => pon({ hoja: { ...h, usa: src } }) }));
      H.nota = h.sin ? 'Le quitamos el fondo. Elige cuál usar.' : 'Así se ve. No encontramos un fondo liso que quitar.';
      H.listo = async () => { this.cierra(); this.avisa({ t: 'espera', txt: 'Subiendo tu logo…' }); try { const logo = await subeUrl(h.usa), q = this.s(); this.avisa(null); this.setState({ R: { ...(q.R || q.rest), logo } }); } catch (e) { this.avisa({ t: 'falla', txt: 'No se pudo subir el logo. Revisa tu señal e inténtalo otra vez.' }, 8000); } };
    }
    if (t === 'grupo') {
      const G = (d) => pon({ hoja: { ...h, ...d } }), llenas = h.o.filter((x) => x[0].trim()), ok = h.n.trim() && llenas.length;
      Object.assign(H, { titulo: h.i < 0 ? 'Agregar opciones' : 'Editar opciones', n: h.n, ponN: (e) => G({ n: val(e) }), existe: h.i >= 0,
        tipos: [[U, 'Elige una', 'Como la salsa o el guiso'], [V, 'Puede agregar varias', 'Como los extras']].map(([k, n, d]) => ({ n, d, on: h.k === k, borde: h.k === k ? '#0E6B5C' : '#6B897E', fondo: h.k === k ? '#E7F0EC' : '#FFFFFF', elige: () => G({ k }) })),
        ops: h.o.map((x, i) => ({ n: x[0], v: x[1], vozN: 'Opción ' + (i + 1), vozV: 'Costo extra de la opción ' + (i + 1), vozQ: 'Quitar ' + (x[0] || 'opción ' + (i + 1)), ponN: (e) => G({ o: h.o.map((y, j) => (j === i ? [val(e), y[1]] : y)) }), ponV: (e) => G({ o: h.o.map((y, j) => (j === i ? [y[0], num(val(e))] : y)) }), quita: () => G({ o: h.o.filter((y, j) => j !== i) }) })),
        mas: () => G({ o: [...h.o, ['', '']] }), fondo: ok ? '#0E6B5C' : '#E7F0EC', color: ok ? '#FFFFFF' : '#3F544E', boton: ok ? 'Listo, volver al platillo' : 'Escribe un nombre y una opción',
        listo: () => { if (!ok) return; const x = { n: h.n.trim(), t: h.k, o: llenas }; this.cierra({ ed: { ...E, g: h.i < 0 ? [...E.g, x] : E.g.map((y, j) => (j === h.i ? x : y)) } }); }, quita: () => this.cierra({ ed: { ...E, g: E.g.filter((y, j) => j !== h.i) } }) });
    }
    if (t === 'fila') {
      const Y = (d) => pon({ hoja: { ...h, ...d, mal: false } }), ok = h.n.trim() && h.pr.every((x) => Number(x[1]) > 0 && (h.pr.length < 2 || x[0].trim())), q = (f) => ({ ...s.im, filas: f(s.im.filas) }), todas = [...new Set([...s.secs, ...s.im.filas.map((f) => secDe2(f.s, s.secs)), h.s])];
      Object.assign(H, { n: h.n, d: h.d, s: h.s, secs: todas.map((n) => ({ n, on: n === h.s })), ponN: (e) => Y({ n: val(e) }), ponD: (e) => Y({ d: val(e) }), ponS: (e) => Y({ s: val(e) }), varios: h.pr.length > 1, mal: !!h.mal,
        precios: h.pr.map((x, i) => ({ nombre: x[0], valor: x[1], voz: h.pr.length > 1 ? 'Precio de ' + (x[0] || 'tamaño ' + (i + 1)) : 'Precio', vozN: 'Tamaño ' + (i + 1), ponN: (e) => Y({ pr: h.pr.map((y, j) => (j === i ? [val(e), y[1]] : y)) }), ponV: (e) => Y({ pr: h.pr.map((y, j) => (j === i ? [y[0], num(val(e))] : y)) }) })),
        listo: () => (ok ? this.cierra({ im: q((l) => l.map((f) => (f.k === h.k ? { ...f, n: h.n.trim(), d: h.d.trim(), s: h.s, pr: h.pr } : f))) }) : pon({ hoja: { ...h, mal: true } })), quita: () => this.cierra({ im: q((l) => l.filter((f) => f.k !== h.k)) }) });
    }
    const dias = (d, f) => SEMANA.map(([k, c, n]) => ({ c, n: mayus(n), on: d.includes(k), ...pinta(d.includes(k)), cambia: () => f(d.includes(k) ? d.filter((x) => x !== k) : [...d, k]) }));
    if (t === 'horario') {
      const Z = (d) => pon({ hoja: { ...h, ...d } }), ok = h.siempre || (h.h.d.length && h.h.de < h.h.a);
      Object.assign(H, { modos: [[true, 'Siempre que se vea su menú'], [false, 'Solo ciertos días u horas']].map(([k, n]) => ({ n, on: h.siempre === k, borde: h.siempre === k ? '#0E6B5C' : '#6B897E', fondo: h.siempre === k ? '#E7F0EC' : '#FFFFFF', elige: () => Z({ siempre: k }) })), algunos: !h.siempre, dias: dias(h.h.d, (d) => Z({ h: { ...h.h, d } })), de: String(h.h.de), a: String(h.h.a), ponDe: (e) => Z({ h: { ...h.h, de: Number(val(e)) } }), ponA: (e) => Z({ h: { ...h.h, a: Number(val(e)) } }),
        fondo: ok ? '#0E6B5C' : '#E7F0EC', color: ok ? '#FFFFFF' : '#3F544E', boton: ok ? 'Listo, volver al platillo' : 'Revisa los días y las horas', listo: () => ok && this.cierra({ ed: { ...E, h: h.siempre ? null : h.h } }) });
    }
    if (t === 'dia') {
      const Z = (d) => pon({ hoja: { ...h, ...d } }), T = h.tt, ok = h.d.length && (!h.ab || T.every((x, i) => x[0] < x[1] && (!i || x[0] >= T[i - 1][1])));
      Object.assign(H, { titulo: h.d.length ? diasTxt(h.d) : 'Horario', dias: dias(h.d, (d) => Z({ d })), ab: h.ab, modos: [[true, 'Abrimos'], [false, 'Cerramos']].map(([k, n]) => ({ n, on: h.ab === k, ...pinta(h.ab === k), elige: () => Z({ ab: k, tt: T.length ? T : [[8, 18]] }) })),
        turnos: T.map((x, i) => ({ de: String(x[0]), a: String(x[1]), ponDe: (e) => Z({ tt: T.map((y, q) => (q === i ? [Number(val(e)), y[1]] : y)) }), ponA: (e) => Z({ tt: T.map((y, q) => (q === i ? [y[0], Number(val(e))] : y)) }), varios: T.length > 1, quita: () => Z({ tt: T.filter((y, q) => q !== i) }) })), uno: T.length === 1, parte: () => Z({ tt: [[T[0][0], 14], [16, Math.max(T[0][1], 17)]] }),
        fondo: ok ? '#0E6B5C' : '#E7F0EC', color: ok ? '#FFFFFF' : '#3F544E', boton: !h.d.length ? 'Elige al menos un día' : ok ? 'Usar este horario' : 'Revisa las horas', listo: () => { if (!ok) return; const nt = { ...R.t }; h.d.forEach((d) => { nt[d] = h.ab ? T : []; }); this.cierra({ R: { ...R, t: nt } }); } });
    }
    if (t === 'red') {
      const R = s.R || s.rest, Z = (d) => pon({ hoja: { ...h, ...d, mal: false } }), rr = red(h.k), otra = R.redes.some((x, i) => x.k === h.k && i !== h.i), ok = redVale(h.k, h.v);
      Object.assign(H, { titulo: h.i < 0 ? 'Agregar un enlace' : 'Editar enlace', existe: h.i >= 0, tipos: REDES.map(([k, n]) => ({ n, on: h.k === k, ...pinta(h.k === k), elige: () => Z({ k }) })), rotulo: rr[2], ph: rr[3], v: h.v, ponV: (e) => Z({ v: val(e) }), borde: h.mal ? '#B3261E' : '#6B897E', mal: !!h.mal, malTxt: otra ? 'Ya tienes un enlace de ' + rr[1] + '. Edita ese.' : rr[4] ? 'Escribe solo tu usuario, sin espacios, o pega el enlace.' : 'Escribe la dirección completa, por ejemplo ' + (h.k === 'web' ? 'tufonda.com.' : 'g.page/r/tufonda.'),
        abre: ok ? 'Abrirá ' + (rr[4] ? rr[4].replace('https://www.', '') : '') + limpiaRed(h.k, h.v) : '', conAbre: ok, modos: [[true, 'Se ve'], [false, 'Oculto']].map(([k, n]) => ({ n, on: h.ver === k, ...pinta(h.ver === k), elige: () => Z({ ver: k }) })),
        listo: () => { if (!ok || otra) return pon({ hoja: { ...h, mal: true } }); const x = { k: h.k, v: limpiaRed(h.k, h.v), ver: h.ver }; this.cierra({ R: { ...R, redes: h.i < 0 ? [...R.redes, x] : R.redes.map((y, i) => (i === h.i ? x : y)) } }); }, quita: () => this.cierra({ R: { ...R, redes: R.redes.filter((y, i) => i !== h.i) } }) });
    }
    if (t === 'menu') {
      const M = h.m, Z = (d) => pon({ hoja: { ...h, m: { ...M, ...d } } }), falta = !M.n.trim() ? 'Escribe el nombre' : M.modo === 'horario' && M.r.some((r) => !r.d.length || r.de >= r.a) ? 'Revisa los días y las horas' : M.modo === 'fechas' && !(M.f[0] && M.f[0] <= M.f[1]) ? 'Elige las dos fechas' : !M.secs.length ? 'Elige al menos una sección' : '';
      const rr = (i, d) => Z({ r: M.r.map((y, q) => (q === i ? { ...y, ...d } : y)) }), ant = s.menus, cq = choque(M, s.rest.t);
      Object.assign(H, { titulo: h.id ? 'Editar menú' : 'Menú nuevo', nuevo: !h.id, existe: !!h.id, n: M.n, ponN: (e) => Z({ n: val(e) }),
        modelos: Object.keys(MODELOS).map((n) => ({ n, on: M.n === n, ...pinta(M.n === n), elige: () => Z({ n, modo: MODELOS[n][0], r: [{ d: MODELOS[n][1], de: MODELOS[n][2], a: MODELOS[n][3] }] }) })),
        modos: [['siempre', 'Siempre', 'El menú permanente'], ['horario', 'Ciertos días y horas', 'Desayuno, comida o cena'], ['fechas', 'Entre dos fechas', 'Cuaresma o una temporada'], ['manual', 'Cuando yo lo encienda', 'Un evento o un día especial']].map(([k, n, d]) => ({ n, d, on: M.modo === k, borde: M.modo === k ? '#0E6B5C' : '#6B897E', fondo: M.modo === k ? '#E7F0EC' : '#FFFFFF', elige: () => Z({ modo: k, r: M.r.length ? M.r : [{ d: LS, de: 8, a: 13 }] }) })),
        esHora: M.modo === 'horario', esFecha: M.modo === 'fechas', f0: M.f[0], f1: M.f[1], ponF0: (e) => Z({ f: [val(e), M.f[1]] }), ponF1: (e) => Z({ f: [M.f[0], val(e)] }),
        reglas: M.r.map((r, i) => ({ dias: dias(r.d, (d) => rr(i, { d })), de: String(r.de), a: String(r.a), ponDe: (e) => rr(i, { de: Number(val(e)) }), ponA: (e) => rr(i, { a: Number(val(e)) }), varios: M.r.length > 1, quita: () => Z({ r: M.r.filter((y, q) => q !== i) }) })), masRegla: () => Z({ r: [...M.r, { d: [0, 6], de: 9, a: 14 }] }),
        secs: s.secs.map((n) => { const on = M.secs.includes(n); return { n, on, ...pinta(on), elige: () => Z({ secs: on ? M.secs.filter((x) => x !== n) : [...M.secs, n] }) }; }),
        fueras: [['final', 'Se ve al final, con su horario'], ['oculto', 'No se ve']].map(([k, n]) => ({ n, on: M.fuera === k, borde: M.fuera === k ? '#0E6B5C' : '#6B897E', fondo: M.fuera === k ? '#E7F0EC' : '#FFFFFF', elige: () => Z({ fuera: k }) })),
        alerta: cq, conAlerta: !!cq, fondo: falta ? '#E7F0EC' : '#0E6B5C', color: falta ? '#3F544E' : '#FFFFFF', boton: falta || 'Guardar menú',
        listo: () => { if (falta) return; this.cierra(); const id = h.id || Math.max(0, ...ant.map((x) => x.id)) + 1, x = { ...M, n: M.n.trim(), id }; this.guarda('El menú ' + x.n + ' ya quedó.', (st) => ({ menus: h.id ? st.menus.map((y) => (y.id === id ? x : y)) : [...st.menus, x] }), { txt: 'Menú ' + x.n + (h.id ? ': cambios' : ': nuevo'), rev: () => ({ menus: ant }) }); },
        quita: () => { this.cierra(); this.guarda('Quitaste el menú ' + M.n + '. Sus platillos siguen guardados.', (st) => ({ menus: st.menus.filter((y) => y.id !== h.id) }), { txt: 'Menú ' + M.n + ': quitado', rev: () => ({ menus: ant }) }); } });
    }
    if (t === 'borrar') { const p = L.find((x) => x.id === h.id); H.n = p.n; H.si = () => { this.cierra(); this.guarda('Borraste ' + p.n + '.', (st) => ({ lista: st.lista.filter((x) => x.id !== p.id), ed: null, edId: null, pantalla: 'menu' })); }; }
    if (t === 'raros') { H.txt = h.txt; H.si = h.sigue; }
    if (t === 'dejar') H.va = h.va;

    const Y = s.hoy, ponY = (d) => pon({ hoy: { ...Y, ...d } });
    const chip = (n, on, f) => ({ n, on, ...pinta(on), elige: f });
    const hoy = {
      guisados: [...GUISADOS, ...s.otros].map((n) => chip(n, Y.gs.includes(n), () => ponY({ gs: Y.gs.includes(n) ? Y.gs.filter((x) => x !== n) : [...Y.gs, n] }))),
      sopas: SOPAS.map((n) => chip(n, Y.sopa === n, () => ponY({ sopa: n }))), aguas: AGUAS.map((n) => chip(n, Y.agua === n, () => ponY({ agua: n }))),
      otro: s.otro, ponOtro: (e) => pon({ otro: val(e) }), agrega: () => { const n = s.otro.trim(); if (n) pon({ otros: [...s.otros, n], otro: '', hoy: { ...Y, gs: [...Y.gs, n] } }); },
      lineas: pizarra(Y), fondo: Y.gs.length ? '#0E6B5C' : '#E7F0EC', color: Y.gs.length ? '#FFFFFF' : '#3F544E', boton: Y.gs.length ? 'Guardar lo de hoy' : 'Elige un guisado',
      guarda: () => { if (!Y.gs.length) return; const antes = s.hoyListo; this.guarda('Lo de hoy ya está en tu menú.', () => ({ hoyListo: { ...Y }, pantalla: 'inicio' }), { txt: 'Comida del día: lo de hoy', rev: () => ({ hoyListo: antes }) }); }
    };

    const demo = s.ejemplo && s.ruta.includes('jacaranda'), ej = demo && !s.reales, W = s.sem, veces = (n) => n + (n === 1 ? ' vez' : ' veces'), porF = s.corte === 'franja';
    const diaC = (d) => SEMANA.find((x) => x[0] === new Date(d + 'T12:00:00Z').getUTCDay())[2], deF = (a, b) => { const h = W.horas.slice(a, b), m = Math.max(...h); return m ? ' La hora con más movimiento es de ' + hora(a + h.indexOf(m)) + ' a ' + hora(a + h.indexOf(m) + 1) + '.' : ''; };
    const FR = ej || !W ? FRANJAS : [['Mañana', W.franjas[0], 'Antes de las 12.' + deF(0, 12)], ['Comida', W.franjas[1], 'De 12 a 4 pm.' + deF(12, 16)], ['Noche', W.franjas[2], 'Desde las 4 pm.' + deF(16, 24)]];
    const DS = ej || !W ? DIAS : W.dias.map(([d, n], i) => [i === 6 ? 'Hoy' : mayus(diaC(d).slice(0, 3)), n, i === 6 ? 'Hoy' : 'El ' + diaC(d)]);
    const datos = porF ? FR : DS, max = Math.max(1, ...datos.map((x) => x[1])), sel = s.barra ?? Math.max(0, datos.findIndex((x) => x[1] === max)), D = datos[sel];
    const barras = datos.map((x, i) => ({ n: x[0], num: x[1], alto: Math.max(3, Math.round((x[1] / max) * 118)) + 'px', color: i === sel ? '#0E6B5C' : '#8DBFB1', peso: i === sel ? 700 : 500, elige: () => pon({ barra: i }), voz: x[0] + ', ' + veces(x[1]) }));
    const lectura = porF ? D[2] : D[2] + ' lo abrieron ' + veces(D[1]) + (D[1] === max && datos.filter((x) => x[1]).length > 2 ? '. Es tu día más fuerte.' : '.');
    const nomP = (id) => L.find((p) => p.id === id), ti = (ej ? TOP.map(([n, a, b]) => ({ n, a, b })) : (W ? W.platillos : []).filter((x) => nomP(x.id) && x.a).sort((a, b) => b.a - a.a).slice(0, 5).map((x) => ({ n: nomP(x.id).n, a: x.a, b: x.l }))), tm = Math.max(1, ...ti.map((x) => Math.max(x.a, x.b)));
    const META = 100, cj = ej || !W || W.visitas < META ? null : W.platillos.filter((x) => nomP(x.id) && x.a >= 20 && x.l / x.a < 0.15).sort((a, b) => b.a - a.a)[0], cp = cj && nomP(cj.id);
    const dif = W && W.antes !== null ? W.visitas - W.antes : null, nh = (W ? W.platillos : []).filter((x) => x.n && nomP(x.id)).sort((a, b) => b.n - a.n).slice(0, 3);
    const sem = { ej, real: !ej && !!W, nada: !ej && !!W && !W.visitas, hay: ej || (!!W && W.visitas > 0), carga: !ej && !W, otra: demo, otraTxt: ej ? 'Ver los datos reales' : 'Ver el ejemplo', cambia: () => pon({ reales: !s.reales, barra: null }), nota: ej ? 'Datos de ejemplo, para que veas cómo se usa.' : 'Los últimos 7 días, con hoy incluido.',
      titulo: 'Abrieron tu menú ' + veces(ej ? 312 : W ? W.visitas : 0), cmp: ej ? '41 más que la semana pasada' : dif === null ? (W && W.desde ? 'Empezamos a contar el ' + fechaTxt(W.desde) + '.' : '') : dif ? Math.abs(dif) + (dif > 0 ? ' más' : ' menos') + ' que los 7 días anteriores' : 'Igual que los 7 días anteriores',
      conConsejo: ej || !!cj, cT: ej ? 'Muchos abren el mole y pocos lo agregan' : cj ? 'Muchos abren «' + cp.n + '» y pocos lo agregan' : '', cF: ej ? F.mole : cj ? fotoDe(cp.f) : '', conF: ej || !!(cj && fotoDe(cp.f)), cA: ej ? 64 : cj ? cj.a : 0, cB: ej ? 6 : cj ? cj.l : 0, cW: ej ? '9.4%' : cj ? Math.max(1, (cj.l / cj.a) * 100) + '%' : '0%', edita: () => { const m = ej ? L.find((p) => /^mole/i.test(p.n)) : cp; if (m) this.abre(m.id, { consejo: true }); else this.sale({ pantalla: 'menu' }); },
      pronto: !ej && !!W && W.visitas > 0 && W.visitas < META, pTxt: W ? 'Llevas ' + W.visitas + ' de ' + META + ' visitas esta semana. Con ' + META + ' ya te decimos qué platillos llaman la atención y cuáles conviene explicar mejor.' : '', pW: W ? Math.min(100, W.visitas) + '%' : '0%',
      conTop: ti.length > 0, top: ti.map((x) => ({ ...x, abre: (x.a / tm) * 100 + '%', agrega: (x.b / tm) * 100 + '%' })), conNo: ej || nh.length > 0, no: ej ? [{ txt: 'Lengua en salsa verde: la abrieron 19 veces cuando ya se había acabado.' }] : nh.map((x) => ({ txt: nomP(x.id).n + ': lo abrieron ' + veces(x.n) + ' cuando ya no había.' })),
      consejoQr: s.publicado ? 'Pon el QR en cada mesa y en la entrada, y pide a tus meseros que lo señalen al dar la bienvenida.' : 'Tu menú todavía no está publicado. Cuando lo publiques, aquí verás cuántas veces lo abren.' };
    // Subir menú
    const im = s.im || IM, Zi = (d) => pon({ im: { ...im, ...d } }), raiz = (t) => limpia(t).replace(/e?s$/, ''), secDe = secDe2;
    const fi = im.filas.map((f) => { const ig = L.filter((p) => limpia(p.n) === limpia(f.n)), ya = ig.find((p) => raiz(p.s) === raiz(f.s)) || (ig.length === 1 ? ig[0] : null), falta = !f.n.trim() || f.pr.some((x) => !Number(x[1])) || (f.pr.length > 1 && f.pr.some((x) => !x[0].trim())); return { ...f, sec: secDe(f.s, s.secs), ya, falta, que: falta ? 'falta' : !ya ? 'nuevo' : igual(ya.pr.map((x) => x[1]), f.pr.map((x) => Number(x[1]))) ? 'igual' : 'cambia' }; });
    const cn = (q) => fi.filter((f) => f.que === q).length, nF = cn('falta'), nN = cn('nuevo'), nC = cn('cambia'), nI = cn('igual'), plu = (n, a, b) => n + ' ' + (n === 1 ? a : b), ord = [...new Set(fi.filter((f) => f.que !== 'falta' && f.que !== 'igual').map((f) => f.sec))];
    const verF = (f) => ({ n: f.n || 'Sin nombre', d: f.d, conD: !!f.d, falta: f.falta, precio: f.falta ? 'Falta el precio' : f.pr.map((x) => (x[0] ? x[0] + ' ' : '') + pesos(x[1])).join(', '), color: f.falta ? '#B3261E' : '#12302B', antes: f.que === 'cambia' ? 'Ahora cuesta ' + f.ya.pr.map((x) => pesos(x[1])).join(' y ') : '', cambia: f.que === 'cambia', voz: 'Corregir ' + (f.n || 'platillo'), abre: () => pon({ hoja: { t: 'fila', k: f.k, n: f.n, d: f.d, s: f.sec, pr: f.pr } }) });
    const subir = { elige: im.fase === 'elige', lee: im.fase === 'lee', revisa: im.fase === 'revisa', txt: im.txt, error: im.error, conCamara: !WEB, texto: im.texto, ponTexto: (e) => Zi({ texto: val(e) }),
      camara: async () => this.lee(await eligeArchivos('image/*', false, true), true), fotos: async () => this.lee(await eligeArchivos('image/*', true), true), archivo: async () => this.lee(await eligeArchivos('.xlsx,.csv,.tsv,.pdf,.docx,.txt,.xls', false), false),
      leeTexto: () => { if (im.texto.trim().length < 8) return Zi({ error: 'Pega el texto de tu menú, con sus precios.' }); this.lee([new File([im.texto], 'menu.pegado')], false); },
      titulo: plu(im.filas.length, 'platillo encontrado', 'platillos encontrados'), resumen: [nN && plu(nN, 'nuevo', 'nuevos'), nC && plu(nC, 'cambia de precio', 'cambian de precio'), nI && plu(nI, 'ya estaba igual y se queda', 'ya estaban iguales y se quedan')].filter(Boolean).map((x) => x + '.').join(' '), cortado: im.cortado,
      conFaltan: nF > 0, faltanT: nF === 1 ? 'A uno le falta el precio' : 'A ' + nF + ' les falta el precio', faltan: fi.filter((f) => f.falta).map(verF), secs: ord.map((n) => ({ n, nueva: !s.secs.includes(n), filas: fi.filter((f) => f.sec === n && ['nuevo', 'cambia'].includes(f.que)).map(verF) })),
      conFotos: im.fotos.length > 0, ve: im.ve || WEB, fotosL: im.fotos, verTxt: im.ve ? 'Esconder la foto' : 'Ver la foto', alterna: () => Zi({ ve: !im.ve }), otra: async () => this.lee(await eligeArchivos('image/*', true), true),
      fondo: nF || !(nN + nC) ? '#D6E3DD' : '#0E6B5C', color: nF || !(nN + nC) ? '#3F544E' : '#FFFFFF', boton: nF ? 'Completa o quita ' + (nF === 1 ? 'el que falta' : 'los ' + nF + ' que faltan') : !(nN + nC) ? 'No hay nada nuevo que agregar' : [nN && 'Agregar ' + plu(nN, 'platillo', 'platillos'), nC && (nN ? 'cambiar ' : 'Cambiar ') + plu(nC, 'precio', 'precios')].filter(Boolean).join(' y '),
      vuelve: () => this.sale({ pantalla: L.length ? 'menu' : 'inicio' }),
      guarda: () => {
        if (nF) { const f = fi.find((x) => x.falta); return verF(f).abre(); } if (!(nN + nC)) return;
        const marca = 'i-' + Date.now().toString(36) + '-', nuevos = fi.filter((f) => f.que === 'nuevo').map((f, i) => ({ id: marca + i, s: f.sec, n: f.n.trim(), d: f.d.trim(), f: '', pr: f.pr.map((x) => [x[0].trim(), Number(x[1])]), t: [], g: [], h: null, hay: true, solo: true, oculto: false }));
        const camb = new Map(fi.filter((f) => f.que === 'cambia').map((f) => [f.ya.id, [f.ya.pr, f.pr.map((x) => [x[0].trim(), Number(x[1])])]])), agr = [...new Set(nuevos.map((x) => x.s))].filter((n) => !s.secs.includes(n));
        const pone = (k) => (p) => (camb.has(p.id) ? { ...p, pr: camb.get(p.id)[k] } : p), ids = new Set(nuevos.map((x) => x.id)), fijo = (st) => st.menus.find((x) => x.modo === 'siempre');
        this.guarda([nN && plu(nN, 'platillo nuevo', 'platillos nuevos'), nC && plu(nC, 'precio cambiado', 'precios cambiados')].filter(Boolean).join(' y ') + ' en tu menú.', (st) => ({ lista: [...st.lista.map(pone(1)), ...nuevos], secs: [...st.secs, ...agr.filter((n) => !st.secs.includes(n))], menus: st.menus.map((m) => (m === fijo(st) ? { ...m, secs: [...new Set([...m.secs, ...agr])] } : m)), im: null, pantalla: 'menu', filtro: '', q: '' }),
          { txt: 'Menú subido: ' + plu(nN + nC, 'platillo', 'platillos'), rev: (st) => { const lista = st.lista.filter((p) => !ids.has(p.id)).map(pone(0)), se = agr.filter((n) => !lista.some((p) => p.s === n)); return { lista, secs: st.secs.filter((n) => !se.includes(n)), menus: st.menus.map((m) => ({ ...m, secs: m.secs.filter((n) => !se.includes(n)) })) }; } });
      } };

    const R = s.R || s.rest, ponR = (d) => pon({ R: { ...R, ...d } }), PS = PALETAS[R.pl], LS2 = LETRAS[R.pl].filter((x) => !x[4] || x[4].includes(R.asp)).map((x) => (x[0] === 'propia' ? [x[0], x[1], ...LETRA_AUTOR[R.asp]] : x)), P = PS.find((x) => x[0] === R.pal), LT0 = LS2.find((x) => x[0] === R.letra) || LS2[0], au = R.pl === 'autor', ita = R.pl === 'italiana', LT = au && LT0[0] === 'propia' && R.asp === 'mazorca' ? ['sobria', ...LT0.slice(1)] : LT0, dibL = R.pl === 'hacienda' || ita, tonos = (x) => (au ? { granos: [x[2], x[3]], mazorca: x[6], mano: x[7] }[R.asp] : R.asp === 'cartel' ? [x[7], x[6]] : [x[2], x[3]]), Pg = PALETAS[s.rest.pl].find((x) => x[0] === s.rest.pal), hac = R.pl !== 'mexicana', ca = R.asp === 'cartel', HC = hac ? tonos(P) : null, conEj = s.ejemplo && s.rest.pl === 'mexicana' && s.ruta.includes('jacaranda'), rs = !igual(R, s.rest), rok = R.n.trim() && SEMANA.some((x) => R.t[x[0]].length);
    const rest = {
      ...R, ponN: (e) => ponR({ n: val(e) }), ponTel: (e) => ponR({ tel: val(e) }), ponDom: (e) => ponR({ dom: val(e) }),
      dias: SEMANA.map(([k, , n]) => ({ n: mayus(n), txt: mayus(turnosTxt(R.t[k])), color: R.t[k].length ? '#12302B' : '#4A5F59', voz: 'Cambiar horario del ' + n, abre: () => pon({ hoja: { t: 'dia', d: [k], ab: !!R.t[k].length, tt: R.t[k].length ? R.t[k] : [[8, 18]] } }) })),
      redes: R.redes.map((x, i) => { const mueve = (d) => () => { const a = [...R.redes], b = i + d; if (b < 0 || b >= a.length) return; [a[i], a[b]] = [a[b], a[i]]; ponR({ redes: a }); }; return { n: red(x.k)[1], txt: x.ver ? redTxt(x) : 'Oculto', icono: red(x.k)[5], voz: 'Editar ' + red(x.k)[1], sube: mueve(-1), baja: mueve(1), vozS: 'Subir ' + red(x.k)[1], vozB: 'Bajar ' + red(x.k)[1], cs: i ? '#0E6B5C' : '#C3D0CA', cb: i < R.redes.length - 1 ? '#0E6B5C' : '#C3D0CA', ps: !i, pb: i === R.redes.length - 1, abre: () => pon({ hoja: { t: 'red', i, ...x } }) }; }),
      redesVe: R.redes.filter((x) => x.ver).map((x) => ({ n: red(x.k)[1], icono: red(x.k)[5] })), hayRedes: R.redes.some((x) => x.ver), sinRedes: !R.redes.length, masRed: () => pon({ hoja: { t: 'red', i: -1, k: (REDES.find((x) => !R.redes.some((y) => y.k === x[0])) || REDES[0])[0], v: '', ver: true } }),
      ft: LT[2], fc: LT[3], fw: grosor(LT[0]), letras: LS2.map(([k, n, ft, fc]) => ({ n, ejD: ita ? 'Ragú lento y bechamel' : 'Con ajonjolí tostado', dib: dibL ? portadaDe({ ...R, letra: k, n: ita ? 'Pasta' : 'Mole' }, { solo: 'letra' }) : '', conDib: dibL, sinDib: !dibL, ft, fc, fw: au ? (k === 'propia' && R.asp === 'mazorca' ? 600 : 400) : grosor(k), on: R.letra === k, borde: R.letra === k ? '#0E6B5C' : '#CFDDD6', fondo: R.letra === k ? '#E7F0EC' : '#FFFFFF', elige: () => ponR({ letra: k }) })),
      paletas: PS.map((x) => [x[0], x[1], ...(ita ? [x[2], x[6]] : tonos(x))]).map(([k, n, a, b]) => ({ n, a, b, ft: LT[2], fw: grosor(LT[0]), on: R.pal === k, borde: R.pal === k ? '#0E6B5C' : '#CFDDD6', fondo: R.pal === k ? '#E7F0EC' : '#FFFFFF', elige: () => ponR({ pal: k }) })), fondo: P[2], acento: P[3], sobre: P[4], hoja: P[3], tinta: (TINTAS[R.pal] || ['#12302B'])[0], sombra: (TINTAS[R.pal] || ['', ''])[1], mantel: R.asp === 'mantel', azulejo: R.asp === 'azulejo', letrero: R.asp === 'letrero', hac, portada: hac ? portadaDe(R) : '', hacLogo: hac && !au && !ita && !!R.logo, itaLogo: ita && !!R.logo, conAspectos: ASPECTOS[R.pl].length > 1, ejP: ita ? 'Lasagna della nonna' : 'Mole de la abuela', ejD: ita ? 'Ragú lento y bechamel' : 'Con ajonjolí tostado', ejM: ita ? '$208' : '$168', auLogo: au && !!R.logo, conDibs: R.pl === 'hacienda', conLetras: LS2.length > 1, etiqueta: R.asp === 'etiqueta', cartel: ca, dibujos: R.pl === 'hacienda' ? DIBS.map(([k, n, d]) => ({ n, d, src: portadaDe({ ...R, dib: k, logo: 0 }), on: R.dib === k, borde: R.dib === k ? '#0E6B5C' : '#CFDDD6', fondo: R.dib === k ? '#E7F0EC' : '#FFFFFF', elige: () => ponR({ dib: k }) })) : [], papel: HC ? HC[0] : '#FFFFFF', texto: HC ? HC[1] : TINTAS[R.pal][0], puntos: R.asp === 'letrero', pieF: HC ? HC[1] : P[2], pieC: HC ? HC[0] : P[4], vivo: enVivo(s, R), titSombra: R.asp === 'letrero' ? '2px 2px 0 ' + (R.pal === 'mamey' ? '#FFD9C7' : P[3]) : 'none', filaBorde: R.asp === 'azulejo' ? '3px solid color-mix(in srgb,' + P[2] + ' 26%,#fff)' : hac ? '2px solid ' + HC[1] : '0',
      aspectos: ASPECTOS[R.pl].map(([k, n, d]) => ({ n, d, mantel: k === 'mantel', azulejo: k === 'azulejo', letrero: k === 'letrero', hac, src: hac ? portadaDe({ ...R, asp: k, logo: 0 }) : '', on: R.asp === k, borde: R.asp === k ? '#0E6B5C' : '#CFDDD6', fondo: R.asp === k ? '#E7F0EC' : '#FFFFFF', elige: () => ponR({ asp: k, letra: (LETRAS[R.pl].find((x) => x[0] === R.letra && (!x[4] || x[4].includes(k))) || LETRAS[R.pl][0])[0] }) })),
      logo: fotoDe(R.logo) || (conEj ? P[5] : ''), hayLogo: !!R.logo || conEj, sinLogo: !R.logo && !conEj && !hac, nombreDib: hac ? '' : DOMINIO + '/portada.svg?' + new URLSearchParams({ solo: 'nombre', nombre: R.n || 'Tu restaurante', aspecto: R.asp, letra: R.letra, c: (R.pal === 'mamey' ? '#A63A12' : P[2]).slice(1), s: (R.pal === 'mamey' ? '#FFD9C7' : P[3]).slice(1) }), conCabeza: !hac, quitaTxt: conEj ? 'Volver al de antes' : 'Quitar el logo', tit: HC ? HC[1] : R.pal === 'mamey' ? '#A63A12' : P[2],
      cambiaLogo: () => this.archivo(false, preparaLogo, (yo, l) => yo.setState({ hoja: { t: 'logo', ...l, usa: l.sin || l.original } })), conLogo: !!R.logo, quitaLogo: () => ponR({ logo: undefined }), descanso: luego('Aquí eliges las fechas en que no abres.'),
      boton: !rs ? 'Sin cambios por guardar' : rok ? 'Guardar cambios' : 'Falta el nombre o algún día abierto', botonFondo: rs && rok ? '#0E6B5C' : '#D6E3DD', botonTexto: rs && rok ? '#FFFFFF' : '#3F544E',
      guarda: () => { if (!rs || !rok) return; const antes = s.rest; this.guarda('Tu menú ya tiene los cambios.', () => ({ rest: R, R: null }), { txt: 'Datos del restaurante', rev: () => ({ rest: antes, R: null }) }); }
    };

    const usa = PLANTILLAS.find((x) => x[0] === s.rest.pl);
    const plant = {
      usa: usa[1], conAsp: !!ASPECTOS[usa[0]], ir: () => this.sale({ pantalla: 'plantillas', aviso: null }), vuelve: () => pon({ pantalla: 'restaurante', aviso: null }),
      medida: wa('Hola, Bien Visto. Quiero una plantilla a la medida para el menú de ' + s.rest.n + '.'),
      filas: PLANTILLAS.map(([k, n, d, [fondo, acento, ft, plato, precio], lista, ej]) => ({ n, d, fondo, acento, ft, plato, precio, actual: k === s.rest.pl, otra: lista && k !== s.rest.pl, falta: !lista, conEj: !!ej, ej, borde: k === s.rest.pl ? '#0E6B5C' : '#CFDDD6',
        wa: wa('Hola, Bien Visto. Me interesa la plantilla ' + n + ' para el menú de ' + s.rest.n + '. ¿Cuándo estará lista?'), voz: 'Me interesa la plantilla ' + n + ', por WhatsApp',
        elige: () => { const { pl, pal, letra, asp, dib } = s.rest, antes = { pl, pal, letra, asp, dib }; this.guarda('Tu menú ya usa la plantilla ' + n + '.', (st) => ({ R: null, rest: { ...st.rest, pl: k, pal: PALETAS[k][0][0], letra: LETRAS[k][0][0], asp: ASPECTOS[k][0][0], dib: k === 'hacienda' ? 'hacienda' : '' } }), { txt: 'Plantilla: ' + n, rev: (st) => ({ rest: { ...st.rest, ...antes } }) }); } }))
    };

    const mUi = (m) => { const on = seVe(m, HOY, AHORA), c = choque(m, s.rest.t); return { n: m.n, cuando: cuandoTxt(m), secs: lista(m.secs), on, no: !on, manual: m.modo === 'manual', prende: m.on ? 'Apagar' : 'Encender', alterna: () => this.guarda('El menú ' + m.n + (m.on ? ' ya no se ve.' : ' ya se ve.'), (st) => ({ menus: st.menus.map((y) => (y.id === m.id ? { ...y, on: !m.on } : y)) }), { txt: 'Menú ' + m.n + (m.on ? ': apagado' : ': encendido'), rev: (st) => ({ menus: st.menus.map((y) => (y.id === m.id ? { ...y, on: m.on } : y)) }) }), alerta: c, conAlerta: !!c, abre: () => pon({ hoja: { t: 'menu', id: m.id, m } }) }; };
    const orden = (a) => [...a].sort((x, y) => (x.modo === 'siempre') - (y.modo === 'siempre'));
    const ven = (d, x) => { const si = orden(s.menus.filter((m) => seVe(m, d, x))), no = s.menus.filter((m) => !seVe(m, d, x)); return { si, final: no.filter((m) => m.modo === 'horario' && m.fuera === 'final'), oculto: no.filter((m) => m.modo !== 'horario' || m.fuera === 'oculto') }; };
    const pr = ven(s.pd, s.ph), sueltas = s.secs.filter((n) => !s.menus.some((m) => m.secs.includes(n)));
    const linea = (m) => ({ n: m.n, d: lista(m.secs), c: cuandoTxt(m) });
    const menus = { filas: s.menus.map(mUi), nuevo: () => pon({ hoja: { t: 'menu', id: null, m: mm(null, '', 'horario', [], [{ d: LS, de: 8, a: 13 }]) } }), ahora: s.cerrado ? 'Hoy no abres' : lista(ven(HOY, AHORA).si.map((m) => m.n)) || 'Ningún menú',
      dias: dias([s.pd], (d) => pon({ pd: d.find((x) => x !== s.pd) ?? s.pd })), h: String(s.ph), ponH: (e) => pon({ ph: Number(val(e)) }), abierto: abre(s.rest.t, s.pd, s.ph), cerrado: !abre(s.rest.t, s.pd, s.ph), si: pr.si.map(linea), final: pr.final.map(linea), hayFinal: pr.final.length > 0, hayOculto: pr.oculto.length > 0, oculto: lista(pr.oculto.map((m) => m.n)), nada: !pr.si.length, sueltas: sueltas.length ? (sueltas.length > 1 ? 'Estas secciones no están en ningún menú y nadie las ve: ' : 'Esta sección no está en ningún menú y nadie la ve: ') + lista(sueltas) + '.' : '', haySueltas: sueltas.length > 0 };

    const nav = [['inicio', 'Inicio', 'M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z'], ['menu', 'Tu menú', 'M5 4h14v16H5zM9 9h6M9 13h6M9 17h3'], ['semana', 'Tu semana', 'M5 20v-7M12 20V5M19 20v-10'], ['restaurante', 'Restaurante', 'M4 10v10h16V10M3 10l2-6h14l2 6zM10 20v-6h4v6']].map(([k, n, icono]) => { const on = s.pantalla === k || (k === 'inicio' && s.pantalla === 'hoy') || (k === 'menu' && ['editar', 'menus', 'subir'].includes(s.pantalla)) || (k === 'restaurante' && s.pantalla === 'plantillas'); return { n, icono, actual: on ? 'page' : 'false', va: () => this.sale({ pantalla: k, aviso: null, edId: null, nuevo: false, masivo: null, q: '' }), fondo: on ? (WEB ? '#FFFFFF' : '#E7F0EC') : 'transparent', color: on ? '#0E6B5C' : '#3F544E' }; });
    const es = (k) => s.pantalla === k, av = s.aviso, panel = WEB && es('menu') && !s.masivo && (s.edId !== null || !!s.nuevo);
    return {
      enEntrada: es('entrada'), dentro: !es('entrada'), enInicio: es('inicio'), enMenu: es('menu'), enEditar: es('editar'), enSemana: es('semana'), enHoy: es('hoy'), enRest: es('restaurante'), enMenus: es('menus'), fechaHoy: mayus(SEMANA.find((x) => x[0] === HOY)[2]) + ' ' + fechaTxt(fechaMx()), enPlant: es('plantillas'), miMenu: ligaMenu(s).slice(0, -1), plant, menus, conBarra: !es('entrada') && !es('editar') && !es('hoy') && !es('restaurante') && !(es('subir') && subir.revisa) || (es('restaurante') && !rs), restPie: rs,
      logoG: fotoDe(s.rest.logo) || (conEj ? Pg[5] : ''), conLogoG: !!s.rest.logo || conEj, ejemplo: s.ejemplo, conOtros: OTROS, otros: () => this.sale({}) || (this.sucio(this.s()) ? null : location.assign('/')), porPublicar: !s.publicado, sinPlatillos: !L.length, yaPlatillos: L.length > 0, publica: () => this.guarda('Tu menú ya se puede ver.', () => ({ publicado: true }), { txt: 'Menú publicado', rev: () => ({ publicado: false }) }), sinCorrida: s.publicado && !s.conHoy && !s.cerrado, cuantos: L.length + (L.length === 1 ? ' platillo' : ' platillos'), nombre: s.rest.n, estado: s.cerrado ? 'Hoy no abrimos' : abre(s.rest.t, HOY, AHORA) ? 'Abierto, cierra a las ' + hora(cierraA(s.rest.t, AHORA)) : 'Cerrado a esta hora', estadoBoton: s.cerrado ? 'Avisar que sí abrimos' : 'Avisar que hoy no abrimos', cierraHoy: () => (s.cerrado ? this.guarda('Tu menú ya dice que hoy abres.', () => ({ cerrado: false })) : pon({ hoja: { t: 'cierre' } })), siCierra: () => { this.cierra(); this.guarda('Tu menú ya dice que hoy no abren.', () => ({ cerrado: true }), { txt: 'Hoy no abrimos', rev: () => ({ cerrado: false }) }); },
      agotados, sinAgotados: !agotados.length, hoy, faltaHoy: s.publicado && s.conHoy && !s.hoyListo && !s.cerrado, hayHoy: s.publicado && s.conHoy && !!s.hoyListo && !s.cerrado, cerrado: s.cerrado && s.publicado, lineas: s.hoyListo ? pizarra(s.hoyListo) : [], irHoy: () => this.sale({ pantalla: 'hoy', aviso: null }), irInicio: () => pon({ pantalla: 'inicio' }),
      cambios: s.cambios.map((c) => ({ txt: c.txt, hora: c.hora, voz: 'Deshacer: ' + c.txt, f: () => this.revierte(c) })), hayCambios: s.cambios.length > 0,
      q: s.q, busca: (e) => pon({ q: val(e) }), secciones, sinResultados: !secciones.length, filtroTxt: s.filtro || 'Secciones', filtroOn: !!s.filtro, abreFiltro: () => pon({ hoja: { t: 'secciones', para: 'menu' } }), vacioT: !L.length ? 'Tu menú está vacío' : s.soloNo && !s.q.trim() ? 'No hay platillos agotados' : 'No encontramos ese platillo', vacioD: !L.length ? 'Agrega tu primer platillo con su nombre y su precio.' : s.soloNo && !s.q.trim() ? 'Todo tu menú está disponible.' : 'Prueba con otra palabra o agrégalo como nuevo.', noTxt: 'Agotados (' + agotados.length + ')', no: { on: s.soloNo, ...pinta(s.soloNo) }, fi: pinta(!!s.filtro), alternaNo: () => pon({ soloNo: !s.soloNo, filtro: '' }),
      webSecciones: [['', 'Todo el menú'], ...s.secs.map((n) => [n, n])].map(([k, n]) => ({ n, c: k ? L.filter((p) => p.s === k).length : L.length, on: s.filtro === k && !s.soloNo, ...pinta(s.filtro === k && !s.soloNo), elige: () => pon({ filtro: k, soloNo: false }) })),
      normal: !s.masivo, masivo: !!s.masivo, abreMasivo: () => this.sale({ masivo: {}, edId: null, nuevo: false }), cierraMasivo: () => pon({ masivo: null }), guardaMasivo, masivoTxt: malos.length ? 'Hay un precio vacío' : cambiados.length ? cambiados.length + (cambiados.length > 1 ? ' precios por guardar' : ' precio por guardar') : 'Escribe los precios nuevos en la lista', mFondo: cambiados.length && !malos.length ? '#0E6B5C' : '#D6E3DD', mColor: cambiados.length && !malos.length ? '#FFFFFF' : '#3F544E',
      panel, irMenu: () => this.sale({ pantalla: 'menu', aviso: null, edId: null, q: '' }), irMenus: () => this.sale({ pantalla: 'menus', aviso: null, edId: null, nuevo: false, masivo: null }), hallados: s.q.trim() ? visibles.slice(0, 5) : [], nadaQ: !!s.q.trim() && !visibles.length, irSemana: () => this.sale({ pantalla: 'semana', aviso: null }), nuevo: () => this.abre(null), cierraPanel: () => this.sale({ edId: null, nuevo: false }),
      ed, hayHoja: !!h, H, hPrecio: t === 'precio', hSecc: t === 'secciones', hImagen: t === 'imagen', hGrupo: t === 'grupo', hHorario: t === 'horario', hBorrar: t === 'borrar', hRaros: t === 'raros', hDejar: t === 'dejar', hCierre: t === 'cierre', hDia: t === 'dia', hRed: t === 'red', hMenu: t === 'menu', hLogo: t === 'logo', hFila: t === 'fila', subir, enSubir: es('subir'), irSubir: () => this.sale({ pantalla: 'subir', aviso: null, edId: null, nuevo: false, masivo: null }), sem, semHay: !ej && !!W && W.visitas > 0, cierra: () => this.cierra(),
      vistas: [['franja', 'Por momento'], ['dia', 'Por día']].map(([k, n]) => ({ n, on: s.corte === k, ...pinta(s.corte === k), elige: () => pon({ corte: k, barra: null }) })), barras, lectura,
      rest, nav, codigo: s.codigo, sinCodigo: !s.codigo, pideCodigo: () => pon({ codigo: true }), entra: () => pon({ pantalla: 'inicio' }), correo: s.correo, ponCorreo: (e) => pon({ correo: val(e) }), mandaCodigo: luego('Te mandamos un código de 6 números a tu correo.'), sale: () => this.sale({}) || (this.sucio(this.s()) ? null : location.assign('/cdn-cgi/access/logout')),
      hayAviso: !!av, aviso: av ? av.txt : '', avisoAc: av ? av.ac : '', avisoCon: !!(av && av.ac), avisoF: () => (av.f ? av.f() : this.guarda('Molletes ya cuesta $75 en tu menú.', this.cambia(4, { pr: [['', 75]] }), { txt: 'Molletes: de $72 a $75', rev: this.cambia(4, { pr: [['', 72]] }) }, true)), avFondo: av && av.t === 'falla' ? '#8C1D18' : '#12302B', avColor: av && av.t === 'falla' ? '#FFFFFF' : '#F2A71B', avRol: av && av.t === 'falla' ? 'alert' : 'status', avAbajo: es('editar') || es('hoy') || (es('subir') && subir.revisa) || (es('restaurante') && rs) ? '104px' : '94px'
    };
  }
}

return Component;
}
// Subir un menú completo: prepara fotos y lee hojas de Excel o CSV en el propio aparato. Fotos, PDF y Word los lee el servidor.
const eligeArchivos = (acepta, varios, camara) => new Promise((si) => {
  const i = document.createElement('input'); i.type = 'file'; i.accept = acepta; i.multiple = varios; if (camara) i.capture = 'environment';
  i.style.display = 'none'; document.body.append(i); i.onchange = () => { si([...i.files]); i.remove(); }; i.oncancel = () => { si([]); i.remove(); }; i.click();
});
const fotoMenu = async (a) => {
  const u = URL.createObjectURL(a), m = await new Promise((si, no) => { const x = new Image(); x.onload = () => si(x); x.onerror = () => no(new Error('imagen')); x.src = u; });
  const e = Math.min(1, 2000 / Math.max(m.naturalWidth, m.naturalHeight)), c = document.createElement('canvas'); c.width = Math.round(m.naturalWidth * e); c.height = Math.round(m.naturalHeight * e);
  const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.imageSmoothingQuality = 'high'; x.drawImage(m, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
  const b = await new Promise((si) => c.toBlob(si, 'image/jpeg', 0.86)); return { b, url: URL.createObjectURL(b) };
};
const suave = (t) => String(t ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const normalTxt = (t) => { t = String(t ?? '').replace(/\s+/g, ' ').trim(); return t.length > 3 && t === t.toUpperCase() && /[A-ZÁÉÍÓÚÑ]{3}/.test(t) ? t.charAt(0) + t.slice(1).toLowerCase() : t.charAt(0).toUpperCase() + t.slice(1); };
const aPesos = (v) => { const m = String(v ?? '').replace(/[\s$]/g, '').match(/^(\d{1,3}(?:,\d{3})+|\d+)(?:[.,](\d{1,2})\d*)?(?:mxn|pesos|m\.n\.)?$/i); if (!m) return null; const n = Math.round(Number(m[1].replace(/,/g, '') + '.' + (m[2] || 0))); return n >= 1 && n <= 99999 ? n : null; };

// Un .xlsx es un zip con archivos XML
async function abreZip(buf) {
  const v = new DataView(buf), b = new Uint8Array(buf), de = (i, n) => new TextDecoder().decode(b.subarray(i, i + n)); let f = b.length - 22; while (f >= 0 && v.getUint32(f, true) !== 0x06054b50) f--; if (f < 0) throw new Error('archivo');
  const en = {}; let p = v.getUint32(f + 16, true);
  for (let i = v.getUint16(f + 10, true); i > 0; i--) { const n = v.getUint16(p + 28, true); en[de(p + 46, n)] = { m: v.getUint16(p + 10, true), t: v.getUint32(p + 20, true), o: v.getUint32(p + 42, true) }; p += 46 + n + v.getUint16(p + 30, true) + v.getUint16(p + 32, true); }
  return async (ruta) => { const e = en[ruta]; if (!e) return null; const i = e.o + 30 + v.getUint16(e.o + 26, true) + v.getUint16(e.o + 28, true), d = b.subarray(i, i + e.t); const t = e.m ? await new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text() : new TextDecoder().decode(d); return new DOMParser().parseFromString(t, 'application/xml'); };
}
async function hojasXlsx(buf) {
  const lee = await abreZip(buf), T = (n, t) => [...n.getElementsByTagNameNS('*', t)], wb = await lee('xl/workbook.xml'), rel = await lee('xl/_rels/workbook.xml.rels'); if (!wb) throw new Error('archivo');
  const junta = (n) => T(n, 't').filter((x) => x.parentNode.localName !== 'rPh').map((x) => x.textContent).join(''), ss = await lee('xl/sharedStrings.xml'), textos = ss ? T(ss, 'si').map(junta) : [], sale = [];
  for (const h of T(wb, 'sheet')) {
    if (/hidden/i.test(h.getAttribute('state') || '') || /^(ejemplo|instruc)/i.test(h.getAttribute('name') || '')) continue;
    const id = h.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id') || h.getAttribute('r:id'), r = T(rel, 'Relationship').find((x) => x.getAttribute('Id') === id); if (!r) continue;
    const d = r.getAttribute('Target'), x = await lee(d.startsWith('/') ? d.slice(1) : 'xl/' + d); if (!x) continue;
    const filas = T(x, 'row').slice(0, 1500).map((f) => { const l = []; for (const c of T(f, 'c')) { const k = (c.getAttribute('r') || '').replace(/\d/g, ''), j = k ? [...k].reduce((a, y) => a * 26 + y.charCodeAt(0) - 64, 0) - 1 : l.length, t = c.getAttribute('t'), w = T(c, 'v')[0]?.textContent ?? ''; if (j < 60) l[j] = t === 's' ? textos[+w] ?? '' : t === 'inlineStr' ? junta(c) : w; } return Array.from(l, (y) => String(y ?? '').trim()); });
    sale.push([h.getAttribute('name'), filas]);
  }
  return sale;
}
function hojaCsv(buf) {
  let t; try { t = new TextDecoder('utf-8', { fatal: true }).decode(buf); } catch { t = new TextDecoder('windows-1252').decode(buf); }
  t = t.replace(/^\ufeff/, ''); const l1 = t.split('\n', 1)[0], sep = [',', ';', '\t'].sort((a, b) => l1.split(b).length - l1.split(a).length)[0], filas = [[]]; let c = '', q = false;
  for (let i = 0; i < t.length; i++) { const x = t[i]; if (q) { if (x === '"') { if (t[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += x; } else if (x === '"') q = true; else if (x === sep || x === '\n') { filas.at(-1).push(c.trim()); c = ''; if (x === '\n') filas.push([]); } else if (x !== '\r') c += x; }
  filas.at(-1).push(c.trim()); return [['', filas.slice(0, 1500)]];
}
// Reconoce las columnas por su título. Si no puede, devuelve null y se lee como texto
function platillosDe([hoja, filas], conHoja) {
  const es = { n: /^(platillo|nombre|producto|articulo|bebida|concepto|menu|item)/, d: /^(descrip|ingredient|detalle|incluye)/, s: /^(seccion|categoria|grupo|tipo|clasif|familia)/, p: /(precio|costo|importe|\$)/, no: /^(clave|codigo|sku|id|no\.?|num|iva|stock|existencia|notas?|costo$)/ };
  const k = filas.slice(0, 12).findIndex((f) => f.some((c) => es.n.test(suave(c))) && f.filter(Boolean).length > 1); if (k < 0) return null;
  const T = filas[k].map(suave), col = (r) => T.findIndex((t) => r.test(t)), cn = col(es.n), cd = col(es.d), cs = col(es.s), cuerpo = filas.slice(k + 1).filter((f) => f.some(Boolean));
  const cp = T.map((t, i) => i).filter((i) => ![cn, cd, cs].includes(i) && T[i] && !es.no.test(T[i]) && cuerpo.some((f) => aPesos(f[i])) && (es.p.test(T[i]) || cuerpo.filter((f) => f[i]).every((f) => aPesos(f[i])))); if (!cp.length) return null;
  const sale = []; let sec = conHoja ? normalTxt(hoja) : '';
  for (const f of cuerpo) {
    const n = normalTxt(f[cn]), v = cp.map((i) => [normalTxt(filas[k][i].replace(/precio|\$|\(|\)/gi, '').trim()), aPesos(f[i])]).filter((x) => x[1]), d = cd < 0 ? '' : normalTxt(f[cd]);
    if (cs >= 0 && f[cs]) sec = normalTxt(f[cs]);
    if (!n) { const solo = f.filter(Boolean); if (cs < 0 && solo.length === 1 && !aPesos(solo[0])) sec = normalTxt(solo[0]); continue; }
    if (!v.length && !d && cs < 0 && f.filter(Boolean).length === 1) { sec = n; continue; }
    sale.push({ s: sec.slice(0, 40), n: n.slice(0, 80), d: d.slice(0, 240), pr: v.length > 1 && v.every((x) => x[0]) ? v : [['', v[0]?.[1] ?? null]] });
  }
  return sale.length ? sale : null;
}
async function leeArchivo(a) {
  const nom = a.name.toLowerCase(), buf = await a.arrayBuffer(), manda = async (b) => { const x = await api('leer', b); if (!x.ok) throw Object.assign(new Error(x.motivo === 'escaneado' ? 'Ese archivo es una imagen sin texto. Tómale foto a cada página y súbelas' : x.error || 'No se pudo leer'), { motivo: x.motivo, claro: true }); return x; };
  if (/\.(txt|pegado)$/.test(nom)) return manda(new Blob([buf.slice(0, 24000)]));
  if (/\.(pdf|docx)$/.test(nom)) { if (buf.byteLength > 8e6) throw Object.assign(new Error('Ese archivo pesa más de 8 MB. Tómale foto a cada página'), { claro: true }); return manda(new Blob([buf])); }
  if (/\.(xls|numbers|ods|doc)$/.test(nom)) throw Object.assign(new Error('Guárdalo como .xlsx, .csv o .pdf y súbelo otra vez'), { claro: true });
  let hojas; try { hojas = /\.(csv|tsv)$/.test(nom) ? hojaCsv(buf) : await hojasXlsx(buf); } catch { throw Object.assign(new Error('No pudimos abrir ese archivo. Súbelo en Excel, CSV, PDF o Word'), { claro: true }); }
  hojas = hojas.filter(([, f]) => f.some((x) => x.some(Boolean))); if (!hojas.length) throw Object.assign(new Error('Ese archivo está vacío'), { claro: true });
  const l = hojas.map((h) => platillosDe(h, hojas.length > 1)); if (l.some(Boolean)) return { platillos: l.filter(Boolean).flat() };
  return manda(new Blob([hojas.map(([, f]) => f.map((x) => x.filter(Boolean).join(' | ')).filter(Boolean).join('\n')).join('\n\n').slice(0, 24000)]));
}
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
