# Arma public/ a partir del diseño: python3 fuente/arma.py
import re,hashlib,os
AQUI=os.path.dirname(os.path.abspath(__file__)); PUB=AQUI+'/../public/'
t=open(AQUI+'/plantillas.py').read(); t=t[:t.index("js=open('logica.js')")]
g={}; exec(t,g); CEL,WEB,SUC=g['CEL'],g['WEB'],g['SUC']; js=open(AQUI+'/logica.js').read()
IMG={'38aa':'chilaquiles-440.webp','5af8':'mole-440.webp','282b':'enchiladas-440.webp','5844':'pozole-440.webp','271e':'sopes-440.webp','ee13':'molletes-440.webp','2fcf':'comida-440.webp','2d5d':'jericalla-440.webp','47ab':'agua-440.webp','4fb2':'jugo-440.webp','b781':'cafe-440.webp','b6b7':'logo-jacaranda.svg','2a9b':'logo-jitomate.svg','9c95':'logo-nopal.svg','c602':'logo-anil.svg','8cd4':'logo-mamey.svg','30c9':'bien-visto.svg'}
im=lambda s: re.sub(r'/_blob/([0-9a-f]{4})[0-9a-f]+',lambda m:'img/'+IMG[m[1]],s)
CEL=CEL.replace('width:390px;max-width:100%;height:{{altoPx}}','width:100%;height:100dvh').replace('padding:6px 6px 14px','padding:6px 6px calc(8px + env(safe-area-inset-bottom))')
WEB=WEB.replace('min-height:{{altoPx}}','min-height:100vh').replace('max-height:780px','max-height:calc(100vh - 120px)')
WEB=WEB.replace('<aside style="','<aside style="position:sticky;top:0;align-self:flex-start;height:100vh;overflow-y:auto;scrollbar-width:none;')
assert '{{altoPx}}' not in CEL+WEB
js=re.sub(r"altoPx: [^\n]*?\+ 'px', ","",js)
app=im(js)
app="""// Habla con src/index.js. Sin sesión, Access responde con una redirección
const RESTAURANTE = (new URLSearchParams(location.search).get('r') || '').replace(/[^a-z0-9-]/g, '');
let elegido = RESTAURANTE, OTROS = false;
async function api(que, manda) {
  const foto = manda instanceof Blob, r = await fetch('/api/' + que + (elegido ? '?r=' + elegido : ''), { redirect: 'manual', ...(manda ? { method: foto ? 'POST' : 'PUT', body: foto ? manda : JSON.stringify(manda), headers: foto ? {} : { 'Content-Type': 'application/json' } } : {}) });
  if (r.type === 'opaqueredirect' || r.status === 401) return { ok: false, motivo: 'sesion' };
  return r.json();
}
function crea(WEB, DCLogic, DATOS) {
"""+app+'\nreturn Component;\n}\n'+open(AQUI+'/importa.js').read()+open(AQUI+'/restaurantes.js').read()+open(AQUI+'/motor.js').read()
open(PUB+'app.js','w').write(app); v=hashlib.md5((app+CEL+WEB+SUC).encode()).hexdigest()[:8]
open(PUB+'index.html','w').write(im(f'''<!doctype html>
<html lang="es-MX">
<head>
<meta charset="utf-8">
<title>Panel de tu menú, Bien Visto</title>
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#FFFFFF">
<link rel="icon" href="img/favicon.svg">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
{re.search(r'<link rel="stylesheet" href="https://fonts[^>]+>',open(AQUI+'/plantillas.py').read())[0]}
<style>
@font-face{{font-family:'Host Autor';src:url(https://menu.bienvisto.com.mx/plantillas/autor/fuentes/host.woff2) format('woff2');font-weight:300 800;font-display:swap}}
@font-face{{font-family:'Zilla Autor';src:url(https://menu.bienvisto.com.mx/plantillas/autor/fuentes/zilla.woff2) format('woff2');font-weight:300 400;font-display:swap}}
@font-face{{font-family:'Pincel Autor';src:url(https://menu.bienvisto.com.mx/plantillas/autor/fuentes/pincel.woff2) format('woff2');font-weight:400;font-display:swap}}
@font-face{{font-family:'Tallada Autor';src:url(https://menu.bienvisto.com.mx/plantillas/autor/fuentes/tallada.woff2) format('woff2');font-weight:300 700;font-display:swap}}
@font-face{{font-family:'Buril Autor';src:url(https://menu.bienvisto.com.mx/plantillas/autor/fuentes/buril.woff2) format('woff2');font-weight:300 700;font-display:swap}}
@font-face{{font-family:'Redonda Autor';src:url(https://menu.bienvisto.com.mx/plantillas/autor/fuentes/redonda.woff2) format('woff2');font-weight:300 700;font-display:swap}}
@font-face{{font-family:'Fina Autor';src:url(https://menu.bienvisto.com.mx/plantillas/autor/fuentes/fina.woff2) format('woff2');font-weight:300 700;font-display:swap}}
@font-face{{font-family:'Plana Autor';src:url(https://menu.bienvisto.com.mx/plantillas/autor/fuentes/plana.woff2) format('woff2');font-weight:300 700;font-display:swap}}
@font-face{{font-family:'Carrizo Autor';src:url(https://menu.bienvisto.com.mx/plantillas/autor/fuentes/carrizo.woff2) format('woff2');font-weight:300 700;font-display:swap}}
@font-face{{font-family:'Seca Autor';src:url(https://menu.bienvisto.com.mx/plantillas/autor/fuentes/seca.woff2) format('woff2');font-weight:300 700;font-display:swap}}
@font-face{{font-family:'Familjen Italiana';src:url(https://menu.bienvisto.com.mx/plantillas/italiana/fuentes/familjen.woff2) format('woff2');font-weight:400 700;font-display:swap}}
@font-face{{font-family:'Mynerve Autor';src:url(https://menu.bienvisto.com.mx/plantillas/autor/fuentes/mynerve.woff2) format('woff2');font-weight:400;font-display:swap}}
html{{-webkit-text-size-adjust:100%}}body{{margin:0;background:#fff}}
button,a,input,select,textarea{{touch-action:manipulation}}
:focus-visible{{outline:3px solid #12302B;outline-offset:2px}}
@keyframes sube{{from{{transform:translateY(28px)}}}}
button:active{{transform:scale(.97)}}
@media (prefers-reduced-motion:reduce){{*{{animation:none!important}}button:active{{transform:none}}}}
</style>
</head>
<body>
<div id="app"></div>
<noscript><p style="padding:24px;font:18px/1.5 sans-serif">Activa JavaScript en tu navegador para usar el panel.</p></noscript>
<template id="celular">{CEL}</template>
<template id="computadora">{WEB}</template>
<template id="restaurantes">{SUC}</template>
<script src="preact.js"></script>
<script src="app.js?v={v}"></script>
</body>
</html>
'''))
