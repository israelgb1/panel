# Panel del dueño de restaurante

Vive en `panel.bienvisto.com.mx`. Lo que llega a `main` se publica solo en Cloudflare.

**Es una vista de prueba:** los datos son de la fonda ficticia Doña Jacaranda y nada se guarda. Al recargar, todo vuelve al inicio.

- La entrada la protege Cloudflare Access (aplicación «Panel del dueño», regla «Acceso Interno»). Los correos permitidos se cambian ahí.
- `fuente/plantillas.py` tiene las pantallas, `fuente/logica.js` el comportamiento y `fuente/motor.js` lo que las dibuja.
- Después de cambiar algo: `python3 fuente/arma.py`. Eso rehace `public/index.html` y `public/app.js`.
- De 900 px de ancho en adelante se usa la versión de computadora.

## Plantillas y archivos

- Las plantillas que ve el dueño están en `PLANTILLAS` (`fuente/logica.js`). Para que una se pueda elegir, cambia su `false` por `true`.
- Logo y fotos se eligen y se preparan en el navegador (recorte, tamaño y quitar fondo liso). Aún no se mandan a ningún servidor: se pierden al recargar.
