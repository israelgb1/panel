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
