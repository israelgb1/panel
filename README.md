# Panel del dueño de restaurante

Vive en `panel.bienvisto.com.mx`. Lo que llega a `main` se publica solo en Cloudflare.

**Guarda de verdad:** lee y escribe el menú de Doña Jacaranda (`menu.bienvisto.com.mx/dona-jacaranda/plantilla-1/`). «Tu semana» todavía muestra datos de ejemplo.

- La entrada la protege Cloudflare Access (aplicación «Panel del dueño», regla «Acceso Interno»). Los correos permitidos se cambian ahí.
- `fuente/plantillas.py` tiene las pantallas, `fuente/logica.js` el comportamiento y `fuente/motor.js` lo que las dibuja.
- Después de cambiar algo: `python3 fuente/arma.py`. Eso rehace `public/index.html` y `public/app.js`.
- De 900 px de ancho en adelante se usa la versión de computadora.

## Plantillas y archivos

- Las plantillas que ve el dueño están en `PLANTILLAS` (`fuente/logica.js`). Para que una se pueda elegir, cambia su `false` por `true`.
- Logo y fotos se eligen y se preparan en el navegador (recorte, tamaño y quitar fondo liso). Después se suben al almacén de fotos.

## Cómo guarda

`src/index.js` comprueba la firma de Cloudflare Access y pasa los cambios al Worker `bienvisto-menus`, dueño de la base y las fotos. Si dos pantallas guardan a la vez, la segunda trae lo último y aplica su cambio encima. Por ahora hay un solo restaurante; con cuentas, `MENU` saldrá de quién entró.

## Quién ve qué
- Cloudflare Access comprueba la cuenta. El Worker revisa en cada petición si ese correo tiene acceso al restaurante (`?r=`).
- `ADMINS`, en `src/index.js`, ve todos, da de alta restaurantes y reparte accesos.
- `fuente/restaurantes.js` dibuja la lista; quien tiene un solo restaurante entra directo.

## Subir el menú
- `fuente/importa.js` lee Excel y CSV en el propio aparato. Fotos, PDF, Word y texto van a `/api/leer`, que usa Workers AI desde `bienvisto-menus` (`src/lector.js`). No se guarda la foto.
- Nada entra al menú hasta que el dueño lo revisa. Si un platillo ya existe, solo se propone el cambio de precio.
- `public/menu-bien-visto.xlsx` es la hoja que descarga el dueño. La pestaña «Ejemplo» se ignora al subirla.

## Tu semana
- Sale de `/api/semana` (`src/medidas.js` en `bienvisto-menus`). Solo la muestra tiene datos de ejemplo, con un botón para ver los reales.
