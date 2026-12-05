# Planner de foco

Este planner funciona sin Claude y sin internet. Lo instalás en el teléfono como si fuera una app y tus datos quedan guardados en el teléfono.

## Cómo funciona (en dos minutos)

Técnicamente es una **PWA** (*Progressive Web App*), o sea una página web que se puede instalar:

- **`index.html`** es la app completa: pantallas, lógica y estilos.
- **`manifest.webmanifest`** le dice al teléfono cómo se llama la app, qué ícono usar y que abra a pantalla completa, sin la barra del navegador.
- **`sw.js`** (el *service worker*) guarda una copia de la app en el teléfono la primera vez que la abrís. Desde ahí abre aunque no tengas conexión.
- **Tus datos** (objetivos, tareas, minutos de foco) se guardan en el almacenamiento del navegador del teléfono, nunca en internet. Por eso:
  - nadie más los ve, aunque la página sea pública;
  - si borrás los datos del navegador o cambiás de teléfono, se pierden si no tenés una copia. Cada tanto usá **Objetivos → Copia de seguridad → Descargar copia**.

Para instalarla, el teléfono tiene que bajarla una vez desde una dirección `https://`. Por eso hay que publicarla en algún lado. GitHub Pages es gratis y alcanza.

## 1. Publicarla en GitHub Pages (una sola vez, unos 10 minutos)

Es más cómodo hacerlo desde la computadora.

1. Entrá a <https://github.com> y creá una cuenta, si no tenés.
2. Arriba a la derecha: **+ → New repository**.
   - Nombre: `planner` (o el que quieras).
   - Visibilidad: **Public**. GitHub Pages es gratis para repos públicos. Se ve el código, no tus datos.
   - **Create repository**.
3. En el repo nuevo: **Add file → Upload files**. Arrastrá **todos los archivos de esta carpeta** (`index.html`, `sw.js`, `manifest.webmanifest`, los `.png` y este README) y tocá **Commit changes**.
   - ⚠️ **No subas `mis-datos.json`**: ese archivo es tuyo y va solo al teléfono.
4. **Settings → Pages**. En *Build and deployment*, *Source*: **Deploy from a branch**. *Branch*: **main** y carpeta **/ (root)**. Tocá **Save**.
5. Esperá uno o dos minutos y recargá esa misma página. Arriba va a aparecer la dirección, del estilo `https://TU-USUARIO.github.io/planner/`.

## 2. Instalarla en el teléfono

Abrí esa dirección en el navegador del teléfono:

- **Android (Chrome):** menú **⋮ → Instalar app** (o *Agregar a la pantalla principal*).
- **iPhone (Safari, tiene que ser Safari):** botón **Compartir → Agregar a inicio**.

Queda un ícono como el de cualquier app. Abrila siempre desde ese ícono: los datos de la app instalada no se comparten con las pestañas comunes del navegador.

## 3. Pasar tus datos

1. Mandate `mis-datos.json` al teléfono (por mail, Drive o WhatsApp a vos mismo) y guardalo en Archivos o Descargas.
2. Abrí la app desde el ícono, tocá **Importar mis datos** y elegí ese archivo.

Te quedan cargados los tres objetivos (Tesis, Coincidencias, CANDU), con sus hitos y las tareas de esta semana.

## Copias de seguridad

**Objetivos → Copia de seguridad**:

- **Descargar copia** baja un archivo `planner-foco-FECHA.json`. Guardalo en Drive o mandátelo por mail.
- **Copiar datos** copia todo como texto, por si la descarga no anda: lo pegás en una nota.
- **Importar copia** recupera los datos desde un archivo, por ejemplo en un teléfono nuevo.

Un buen momento para hacer la copia es la revisión semanal.

## Cosas que conviene saber

- **El timer** sigue contando aunque bloquees el teléfono, porque calcula con la hora real. El sonido y la vibración del final solo suenan si la app está abierta. Para el aviso diario de arranque, usá un evento o una alarma del teléfono.
- **Para actualizar la app** (si cambiás `index.html`), subí el archivo nuevo al repo y cambiá en `sw.js` la línea `const CACHE = 'planner-foco-v1'` por `v2`, `v3`, etc. El teléfono toma la versión nueva la próxima vez que la abras con conexión. Tus datos no se tocan.
- **Otra opción de hosting:** cualquier servicio de páginas estáticas con `https` sirve (Netlify, Cloudflare Pages, un servidor propio). No hace falta nada del lado del servidor.
