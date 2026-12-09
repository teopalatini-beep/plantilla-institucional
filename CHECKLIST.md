# Checklist previo a entrega

Basado en la base de diseño (`checklist-entrega.md`). Marcar `[x]` solo si se comprobó en el sitio publicado o en el preview, no solo en el código.

**Umbrales:** LCP ≤ 2,5 s · CLS ≤ 0,1 · INP ≤ 200 ms · Lighthouse móvil ≥ 90 en Performance, Accessibility, Best Practices y SEO · áreas táctiles ≥ 48 × 48 px.

---

## A. SEO on-page

- [ ] `<title>` único por página, ≤ 60 caracteres, con rubro + zona + nombre
- [ ] `<meta name="description">` única, 120–155 caracteres, con CTA o zona
- [ ] `<link rel="canonical">` absoluto `https://` sin parámetros de tracking
- [ ] `<html lang="es-AR">`
- [ ] Un solo `<h1>` por página; h2/h3 en orden
- [ ] Open Graph completo (`og:type`, `og:locale=es_AR`, `og:site_name`, title, description, url, image 1200×630)
- [ ] Twitter `summary_large_image`
- [ ] JSON-LD válido (`LocalBusiness` / `Organization` + `BreadcrumbList`)
- [ ] Sin precios inventados en el JSON-LD
- [ ] `robots.txt` en la raíz (200) apuntando al sitemap
- [ ] `sitemap.xml` con todas las páginas indexables
- [ ] Redirección única http→https y www↔apex
- [ ] Imágenes con `alt` descriptivo
- [ ] Enlaces internos descriptivos; cada página enlazada desde menú o pie
- [ ] Una URL por servicio importante con title/description/H1 propios
- [ ] 404 propia con enlace a inicio y contacto
- [ ] Sitio final **sin** `noindex` (revisar `modoMuestra: false`)
- [ ] NAP idéntico en sitio, JSON-LD y Google Business Profile

## B. Google Business Profile y medición

- [ ] GBP reclamada y verificada (categoría, horarios, fotos, WhatsApp)
- [ ] Plan de reseñas reales (sin inventar)
- [ ] GA4 con ID del cliente y eventos (WhatsApp, teléfono, formulario)
- [ ] Search Console verificada, sitemap enviado
- [ ] UTM definidos si hay anuncios
- [ ] Aviso de privacidad si hay cookies/píxeles/formularios (Ley 25.326)

## C. Performance

- [ ] LCP ≤ 2,5 s y CLS ≤ 0,1 en móvil (PageSpeed Insights)
- [ ] Imágenes WebP/AVIF dimensionadas; hero ≤ ~150 KB; contenido ≤ ~200 KB
- [ ] `width`/`height` en `<img>`; lazy bajo el pliegue; hero con `fetchpriority="high"`
- [ ] Fuentes con `display=swap` y preconnect (ideal: autoalojadas WOFF2)
- [ ] Sin splash que bloquee el contenido
- [ ] JS/CSS mínimos; librerías CDN solo si se usan
- [ ] Headers de caché en `vercel.json`
- [ ] Home < 1 MB sin video
- [ ] Videos con `poster`, sin autoplay con sonido

## D. Mobile y accesibilidad

- [ ] Viewport correcto (sin `user-scalable=no`)
- [ ] Probado en 375 px y 360 px: sin scroll horizontal, inputs 16 px
- [ ] Áreas táctiles ≥ 48 × 48 px
- [ ] CTA principal visible o botón flotante de WhatsApp
- [ ] Ningún reveal queda en `opacity: 0`
- [ ] Contraste ≥ 4,5:1 cuerpo / 3:1 texto grande
- [ ] Foco visible (`:focus-visible`); navegación por teclado
- [ ] `prefers-reduced-motion` respetado
- [ ] “Saltar al contenido”; landmarks (`header`, `nav`, `main`, `footer`)
- [ ] Menú con `aria-expanded`; botones con texto o `aria-label`
- [ ] Formularios con `<label>`, `autocomplete` y mensajes claros
- [ ] `theme-color` y favicon

## E. Conversión y contenido

- [ ] Formulario probado de punta a punta (mail del **cliente**)
- [ ] WhatsApp probado en celular con mensaje prearmado (número del **cliente**)
- [ ] `tel:` y `mailto:` correctos
- [ ] Contacto a la vista o flotante
- [ ] Políticas si corresponden (privacidad, etc.)
- [ ] Textos reales aprobados por el cliente; sin lorem ni datos de demo
- [ ] Sin estrellas/testimonios/cifras inventadas
- [ ] Dirección, mapa y horarios actualizados
- [ ] Identidad propia (colores, tipografía, dominio)

## F. Despliegue y entrega

- [ ] Dominio propio apuntando al hosting; HTTPS; a nombre del cliente
- [ ] Cuentas (Formspree/Analytics/etc.) a nombre del cliente
- [ ] Backup del código y textos
- [ ] Re-medir con auditoría / PageSpeed y guardar antes/después
- [ ] **Nada se publica en el dominio del cliente sin OK de Teo**

## G. Versión “muestra” (antes de mandar el link)

- [ ] `modoMuestra: true` → `noindex, nofollow`, banner, contactos vacíos
- [ ] Sin teléfono/mail/WhatsApp personal de Teo
- [ ] Datos de empresas reales marcados “Confirmar con ellos” si aplica
- [ ] Se ve bien a 375 px; ningún bloque invisible
- [ ] CTA funciona (mensaje armado aunque no haya número)
- [ ] Listada en el índice de muestras si corresponde

## Cómo medir rápido

```bash
# Título, description, canonical, h1, viewport
curl -s URL | grep -oiE '<title>[^<]*|name="description"[^>]*|rel="canonical"[^>]*|<h1|name="viewport"[^>]*'

# robots y sitemap
curl -s -o /dev/null -w "%{http_code} %{content_type}\n" https://DOMINIO/robots.txt
curl -s -o /dev/null -w "%{http_code} %{content_type}\n" https://DOMINIO/sitemap.xml

# Regenerar sitemap local
node scripts/generar-sitemap.js
```

Herramientas: PageSpeed Insights, Rich Results Test, debugger de Open Graph, Search Console.
