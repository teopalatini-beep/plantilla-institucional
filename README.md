# Plantilla institucional (Argentina)

Base reutilizable para sitios de pymes, comercios e industrias. Estilo industrial sobrio (referencia **Caudal Ingeniería**), stack **vanilla HTML/CSS/JS** sin build, contenido del cliente en un solo `datos.js`.

Pensada para clonar por cliente (Teo Palatini — diseño web y SEO). Español rioplatense.

## Qué incluye

- Páginas: `index`, `nosotros`, `servicios`, `servicio` (detalle), `contacto`, `404`
- Header con menú mobile, footer, botón flotante de WhatsApp
- SEO on-page: title/description, canonical, Open Graph, Twitter cards, JSON-LD (`LocalBusiness`/`Organization` + `BreadcrumbList`)
- Modo **muestra** (`modoMuestra: true`): `noindex`, contactos vacíos, banner de aviso
- `robots.txt`, `sitemap.xml` y script opcional para regenerarlos
- Animaciones livianas opcionales (GSAP/ScrollTrigger/Lenis por CDN; flag `animaciones` en `datos.js`) con fallback y `prefers-reduced-motion`
- Fuentes autoalojadas (Jost + Source Sans 3 en `/fonts`) con `preload` y `display=swap`
- Listo para deploy estático en Vercel (`vercel.json`)

## Cómo usarla para un cliente nuevo

1. **Clonar** este repo (o copiar la carpeta) a un proyecto nuevo, por ejemplo `muestra-nombre-cliente`.
2. **Editar `datos.js`**:
   - `empresa`, `url`, `contacto`, `redes`, textos, servicios, obras, colores en `marca`
   - Para una **muestra**: dejá `modoMuestra: true` (contactos se vacían solos)
   - Para el **sitio final**: `modoMuestra: false` y datos reales aprobados por el cliente
3. **Reemplazar imágenes** en `/img` (logo, hero, obras, OG 1200×630). Mantener nombres o actualizar las rutas en `datos.js`. Preferí WebP livianos; los SVG de ejemplo son placeholders sin copyright.
4. **Regenerar sitemap y robots**:
   ```bash
   node scripts/generar-sitemap.js
   ```
5. **Probar en local**:
   ```bash
   npx --yes serve -l 4173
   ```
   Abrí `http://localhost:4173` y revisá consola, menú mobile, formulario y WhatsApp.
6. **Checklist** antes de mandar el link o entregar: ver [CHECKLIST.md](CHECKLIST.md).
7. **Deploy en Vercel** (lo hace/aprueba Teo; este agente no deploya):
   ```bash
   vercel --prod
   ```
   Proyecto estático, sin build. Dominio del cliente y Analytics van a nombre del cliente.

## Estructura

```
├── index.html
├── nosotros.html
├── servicios.html
├── servicio.html          # ?id=slug del servicio
├── contacto.html
├── 404.html
├── datos.js               # Única fuente de contenido del cliente
├── css/estilos.css
├── css/fuentes.css        # @font-face locales
├── fonts/                 # WOFF2 autoalojadas
├── js/comun.js            # Header, footer, SEO, modo muestra, formularios
├── js/animaciones.js      # GSAP/Lenis opcionales
├── img/                   # Placeholders SVG / fotos del cliente
├── robots.txt
├── sitemap.xml
├── vercel.json
├── scripts/generar-sitemap.js
├── README.md
└── CHECKLIST.md
```

## Convenciones de diseño

- Paleta industrial (azul `#232b53` + un acento celeste); tipografías Jost + Source Sans 3
- Flat, sin sombras; un solo radio de botón; foco visible; contraste AA
- Copy en **vos**, concreto, sin “impulsamos/transformamos”
- En muestras: nunca el WhatsApp personal de Teo ni datos reales de leads sin permiso

## Prompt para reutilizar

Texto listo para pegar en un chat (mismo formato que la [galería](https://webs-teo-palatini.vercel.app)):

```
Quiero esta página web, igual a la original: «Industrias Ejemplo» (marca y datos de ejemplo).

Plantilla institucional multipágina (index, nosotros, servicios, servicio, contacto, 404).
Repo: plantilla-institucional

Creá / cloná el proyecto con ese nombre y su contenido EXACTO: no resumas, no reescribas y no «mejores» nada.

HTML, CSS y JavaScript puro, sin build: abrí con un servidor local (`npx serve` o similar).

Todo el contenido del cliente sale de datos.js. Las imágenes están en /img (placeholders SVG + og.png 1200×630).

Cuando funcione igual, preguntame por mi negocio y cambiá solo el nombre, los textos, los colores, las fotos y el contacto en datos.js. Para la muestra dejá modoMuestra: true; para el sitio final pasalo a false.
```

## Notas

- El formulario arma `mailto:` y `wa.me` en el cliente (sin backend). Si hace falta Formspree, se agrega el `action` del cliente.
- Las animaciones CDN son opcionales: si fallan, el sitio sigue funcionando.
- No hay datos reales de clientes en esta plantilla: el ejemplo es **Industrias Ejemplo SRL**.
- OG: `img/og.png` (1200×630). Regenerá o reemplazá al personalizar.
