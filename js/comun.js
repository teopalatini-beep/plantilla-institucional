/**
 * Núcleo de la plantilla: aplica marca, SEO, header/footer,
 * modo muestra, WhatsApp y formularios desde SITE (datos.js).
 */
(function () {
  'use strict';

  if (typeof SITE === 'undefined') {
    console.error('Falta datos.js (SITE).');
    return;
  }

  const page = document.body?.dataset?.page || document.documentElement.dataset.page || 'index';
  const esMuestra = !!SITE.modoMuestra;

  const contactoEfectivo = esMuestra
    ? {
        ...SITE.contacto,
        telefono: '',
        telefonoHref: '',
        whatsapp: '',
        mail: '',
      }
    : { ...SITE.contacto };

  function absUrl(path) {
    const base = (SITE.url || '').replace(/\/$/, '');
    if (!path) return base + '/';
    if (/^https?:\/\//i.test(path)) return path;
    return base + '/' + String(path).replace(/^\//, '');
  }

  function pagePath(id) {
    const map = {
      index: 'index.html',
      nosotros: 'nosotros.html',
      servicios: 'servicios.html',
      servicio: 'servicio.html',
      contacto: 'contacto.html',
      '404': '404.html',
    };
    return map[id] || 'index.html';
  }

  function getServicioId() {
    const q = new URLSearchParams(location.search).get('id');
    if (q) return q;
    const hash = (location.hash || '').replace(/^#/, '');
    return hash || '';
  }

  function getServicioActual() {
    const id = getServicioId();
    return SITE.servicios.find((x) => x.id === id) || SITE.servicios[0];
  }

  function servicioHref(id) {
    return `servicio.html#${id}`;
  }

  function getSeo() {
    const e = SITE.empresa;
    if (page === 'nosotros') return SITE.nosotros.seo;
    if (page === 'servicios') return SITE.serviciosPagina.seo;
    if (page === 'contacto') return SITE.contactoPagina.seo;
    if (page === '404') return SITE.pagina404.seo;
    if (page === 'servicio') {
      const s = getServicioActual();
      return {
        title: `${s.nombre} | ${e.nombre}`,
        description: s.resumen.slice(0, 155),
      };
    }
    return SITE.home.seo;
  }

  function applyBrand() {
    const m = SITE.marca || {};
    const root = document.documentElement;
    if (m.azul) root.style.setProperty('--azul', m.azul);
    if (m.celeste) root.style.setProperty('--celeste', m.celeste);
    if (m.tinta) root.style.setProperty('--tinta', m.tinta);
    if (m.gris) root.style.setProperty('--gris', m.gris);
    if (m.linea) root.style.setProperty('--linea', m.linea);
    if (m.suave) root.style.setProperty('--suave', m.suave);
    if (m.papel) root.style.setProperty('--papel', m.papel);
    if (m.radio) root.style.setProperty('--radio', m.radio);
    if (m.titulo) root.style.setProperty('--titulo', m.titulo);
    if (m.texto) root.style.setProperty('--texto', m.texto);
  }

  function ensureMeta(attr, key, value) {
    if (!value) return;
    let el = document.head.querySelector(`meta[${attr}="${key}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', value);
  }

  function ensureLink(rel, href) {
    if (!href) return;
    let el = document.head.querySelector(`link[rel="${rel}"]`);
    if (!el) {
      el = document.createElement('link');
      el.setAttribute('rel', rel);
      document.head.appendChild(el);
    }
    el.setAttribute('href', href);
  }

  function applySeo() {
    const seo = getSeo();
    const e = SITE.empresa;
    let path = pagePath(page);
    if (page === 'servicio') {
      const sid = getServicioActual().id;
      path = `servicio.html?id=${encodeURIComponent(sid)}`;
    }
    const canonical = absUrl(path === 'index.html' ? '' : path);
    const title = seo.title;
    const description = seo.description;
    const ogImage = absUrl(e.ogImage);

    document.title = title;
    document.documentElement.lang = SITE.idioma || 'es-AR';

    ensureMeta('name', 'description', description);
    ensureMeta('name', 'theme-color', SITE.marca?.azul || '#232b53');
    ensureLink('canonical', canonical);
    ensureLink('icon', e.favicon);

    if (esMuestra) {
      ensureMeta('name', 'robots', 'noindex, nofollow');
    } else {
      const robots = document.head.querySelector('meta[name="robots"]');
      if (robots) robots.remove();
    }

    ensureMeta('property', 'og:type', 'website');
    ensureMeta('property', 'og:locale', SITE.localeOG || 'es_AR');
    ensureMeta('property', 'og:site_name', e.nombre);
    ensureMeta('property', 'og:title', title);
    ensureMeta('property', 'og:description', description);
    ensureMeta('property', 'og:url', canonical);
    ensureMeta('property', 'og:image', ogImage);
    ensureMeta('property', 'og:image:width', '1200');
    ensureMeta('property', 'og:image:height', '630');

    ensureMeta('name', 'twitter:card', 'summary_large_image');
    ensureMeta('name', 'twitter:title', title);
    ensureMeta('name', 'twitter:description', description);
    ensureMeta('name', 'twitter:image', ogImage);

    injectJsonLd(canonical, title, description);
  }

  function injectJsonLd(canonical, title) {
    document.querySelectorAll('script[data-jsonld]').forEach((n) => n.remove());

    const e = SITE.empresa;
    const c = contactoEfectivo;
    const sameAs = Object.values(SITE.redes || {}).filter(Boolean);

    const org = {
      '@context': 'https://schema.org',
      '@type': ['Organization', 'LocalBusiness'],
      name: e.nombre,
      url: SITE.url,
      logo: absUrl(e.logo),
      image: absUrl(e.ogImage),
      description: e.descripcionCorta,
      foundingDate: String(e.fundacion || ''),
      areaServed: c.provincia || 'Argentina',
    };

    if (c.telefono) org.telephone = c.telefono;
    if (c.mail) org.email = c.mail;
    if (c.direccion) {
      org.address = {
        '@type': 'PostalAddress',
        streetAddress: c.direccion,
        addressLocality: c.ciudad,
        addressRegion: c.provincia,
        postalCode: c.codigoPostal,
        addressCountry: 'AR',
      };
    }
    if (c.geo?.lat && c.geo?.lng) {
      org.geo = {
        '@type': 'GeoCoordinates',
        latitude: c.geo.lat,
        longitude: c.geo.lng,
      };
    }
    if (c.horarios?.length) {
      org.openingHoursSpecification = c.horarios.map((h) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: h.dias,
        opens: h.horas,
      }));
    }
    if (sameAs.length) org.sameAs = sameAs;

    const crumbs = [{ name: 'Inicio', item: absUrl('') }];
    if (page === 'nosotros') crumbs.push({ name: 'Nosotros', item: canonical });
    if (page === 'servicios') crumbs.push({ name: 'Servicios', item: canonical });
    if (page === 'servicio') {
      crumbs.push({ name: 'Servicios', item: absUrl('servicios.html') });
      crumbs.push({ name: title.split('|')[0].trim(), item: canonical });
    }
    if (page === 'contacto') crumbs.push({ name: 'Contacto', item: canonical });

    const breadcrumb = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.name,
        item: item.item,
      })),
    };

    [org, breadcrumb].forEach((data) => {
      const s = document.createElement('script');
      s.type = 'application/ld+json';
      s.dataset.jsonld = '1';
      s.textContent = JSON.stringify(data);
      document.head.appendChild(s);
    });
  }

  function wppUrl(texto) {
    const num = contactoEfectivo.whatsapp;
    const t = encodeURIComponent(texto || SITE.whatsappMensajeDefault);
    return num ? `https://wa.me/${num}?text=${t}` : `https://wa.me/?text=${t}`;
  }

  function mailUrl(asunto, cuerpo) {
    const mail = contactoEfectivo.mail || '';
    return `mailto:${mail}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
  }

  function renderBanner() {
    const existing = document.querySelector('.aviso-muestra');
    if (!esMuestra) {
      document.documentElement.classList.remove('modo-muestra');
      document.body.classList.remove('con-banner');
      document.documentElement.style.setProperty('--banner-h', '0px');
      // El banner queda en display:none desde el CSS (sin remover del DOM = sin CLS)
      return;
    }
    document.documentElement.classList.add('modo-muestra');
    document.body.classList.add('con-banner');
    document.documentElement.style.setProperty('--banner-h', '36px');
    if (existing) return;
    const p = document.createElement('p');
    p.className = 'aviso-muestra';
    p.id = 'aviso-muestra';
    p.textContent =
      'Muestra de diseño. No es el sitio oficial y las consultas no le llegan a la empresa.';
    document.body.prepend(p);
  }

  function renderHeader() {
    const mount = document.getElementById('site-header');
    if (!mount) return;
    const e = SITE.empresa;
    const links = SITE.navegacion
      .map((item) => {
        const current = item.id === page || (page === 'servicio' && item.id === 'servicios');
        const cls = item.cta ? ' class="boton"' : '';
        const aria = current ? ' aria-current="page"' : '';
        return `<a href="${item.href}"${cls}${aria}>${item.label}</a>`;
      })
      .join('');

    // Contenido inyectado en un header ya reservado en altura (evita CLS)
    mount.innerHTML = `
      <a class="saltar" href="#contenido">Saltar al contenido</a>
      <header class="site-header">
        <div class="ancho">
          <a class="marca" href="index.html">
            <img src="${e.logo}" width="140" height="40" alt="${e.logoAlt}">
            <span class="marca-texto">${e.nombreCorto}</span>
          </a>
          <a class="boton cta-celu" href="contacto.html">Cotizar</a>
          <button type="button" id="abrir-menu" aria-expanded="false" aria-controls="menu-principal">Menú</button>
          <nav id="menu-principal" class="nav-principal" aria-label="Principal">${links}</nav>
        </div>
      </header>`;

    const abrir = document.getElementById('abrir-menu');
    const menu = document.getElementById('menu-principal');
    const cerrar = () => {
      menu.classList.remove('visible');
      abrir.setAttribute('aria-expanded', 'false');
    };
    abrir.addEventListener('click', () => {
      const open = menu.classList.toggle('visible');
      abrir.setAttribute('aria-expanded', String(open));
    });
    menu.addEventListener('click', (ev) => {
      if (ev.target.closest('a')) cerrar();
    });
    addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') cerrar();
    });
  }

  function renderFooter() {
    const mount = document.getElementById('site-footer');
    if (!mount) return;
    const e = SITE.empresa;
    const c = contactoEfectivo;
    const nav = SITE.navegacion
      .map((item) => `<a href="${item.href}">${item.label}</a>`)
      .join('');

    let contactoHtml = '';
    if (esMuestra) {
      contactoHtml = '<p>En esta muestra no se publican los contactos de la empresa.</p>';
    } else {
      const parts = [];
      if (c.direccion) parts.push(`<span>${c.direccion}</span>`);
      if (c.telefono) parts.push(`<a href="${c.telefonoHref}">${c.telefono}</a>`);
      if (c.mail) parts.push(`<a href="mailto:${c.mail}">${c.mail}</a>`);
      contactoHtml = `<div class="footer-meta">${parts.join('')}</div>`;
    }

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="ancho">
          <div>
            <p><strong>${e.nombre}</strong>. ${SITE.pie.texto}</p>
            ${contactoHtml}
            ${SITE.pie.credito ? `<p>${SITE.pie.credito}</p>` : ''}
          </div>
          <nav class="footer-nav" aria-label="Pie">${nav}</nav>
        </div>
      </footer>`;
  }

  function renderWhatsApp() {
    // En modo muestra (u otros casos sin número) no mostramos el flotante.
    if (!contactoEfectivo.whatsapp) return;
    const a = document.createElement('a');
    a.className = 'wpp-flotante';
    a.href = wppUrl(SITE.whatsappMensajeDefault);
    a.target = '_blank';
    a.rel = 'noopener';
    a.setAttribute('aria-label', 'Escribir por WhatsApp');
    a.innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 3.5A11 11 0 0 0 3.2 17.7L2 22l4.4-1.1A11 11 0 1 0 20.5 3.5zm-8.6 17a9.1 9.1 0 0 1-4.6-1.3l-.3-.2-2.6.7.7-2.5-.2-.3a9.1 9.1 0 1 1 7 3.6zm5-6.8c-.3-.1-1.6-.8-1.9-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1a7.4 7.4 0 0 1-2.2-1.3 8.2 8.2 0 0 1-1.5-1.9c-.2-.3 0-.4.1-.6l.5-.6c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.1c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 1.8.8 2.2.8 3 .7.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.2.2-1.3 0-.1-.2-.2-.5-.3z"/></svg>';
    document.body.appendChild(a);
  }

  function accentuate(text, acento) {
    if (!acento || !text.includes(acento)) return text;
    return text.replace(acento, `<em class="acento">${acento}</em>`);
  }

  function fillHome() {
    if (page !== 'index') return;
    const h = SITE.home.hero;
    const set = (id, html) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = html;
    };

    const kicker = document.getElementById('hero-kicker');
    if (kicker) kicker.textContent = h.kicker || SITE.empresa.rubro || '';

    const h1 = document.getElementById('hero-h1');
    if (h1) {
      if (Array.isArray(h.h1Lineas) && h.h1Lineas.length) {
        h1.innerHTML = h.h1Lineas
          .map((linea) => `<span class="linea">${accentuate(linea, h.h1Acento)}</span>`)
          .join('');
      } else {
        h1.innerHTML = accentuate(h.h1, h.h1Acento);
      }
    }
    set('hero-texto', h.texto);
    set('hero-prueba', h.prueba);

    const img = document.getElementById('hero-img');
    if (img) {
      img.src = h.imagen;
      img.alt = h.imagenAlt;
      img.width = 1600;
      img.height = 900;
      img.fetchPriority = 'high';
    }

    const cta = document.getElementById('hero-ctas');
    if (cta) {
      cta.innerHTML = `
        <a class="boton claro" href="${h.ctaPrimario.href}">${h.ctaPrimario.texto}</a>
        <a class="boton linea" href="${h.ctaSecundario.href}">${h.ctaSecundario.texto}</a>`;
    }

    const cifras = document.getElementById('lista-cifras');
    if (cifras && SITE.home.cifras?.length) {
      cifras.innerHTML = SITE.home.cifras
        .map(
          (c) => `
        <li class="rv">
          <span class="valor" data-count="${c.valor}" data-sufijo="${c.sufijo || ''}">0${c.sufijo || ''}</span>
          <span class="etiqueta">${c.etiqueta}</span>
        </li>`
        )
        .join('');
      initCounters(cifras);
    }

    const serv = document.getElementById('lista-servicios');
    if (serv) {
      serv.innerHTML = SITE.servicios
        .map(
          (s, i) => `
        <article class="servicio-item rv" style="--d:${i * 0.06}s">
          <img src="${s.imagen}" width="480" height="320" alt="${s.imagenAlt}" loading="lazy">
          <h3>${s.nombre}</h3>
          <p>${s.resumen}</p>
          <a href="${servicioHref(s.id)}">Ver servicio</a>
        </article>`
        )
        .join('');
    }

    const dif = document.getElementById('lista-diferenciales');
    if (dif) {
      dif.innerHTML = SITE.diferenciales
        .map(
          (d) => `
        <li class="rv"><h3>${d.titulo}</h3><p>${d.texto}</p></li>`
        )
        .join('');
    }

    const proc = document.getElementById('lista-proceso');
    if (proc) {
      proc.innerHTML = SITE.proceso
        .map(
          (p) => `
        <li class="rv">
          <span class="paso" aria-hidden="true">${p.paso}</span>
          <h3>${p.titulo}</h3>
          <p>${p.texto}</p>
        </li>`
        )
        .join('');
    }

    const obras = document.getElementById('lista-obras');
    if (obras) {
      obras.innerHTML = SITE.obras
        .map(
          (o) => `
        <article class="obra rv">
          <img src="${o.imagen}" width="640" height="400" alt="${o.imagenAlt}" loading="lazy">
          <div class="obra-copy">
            <h3>${o.titulo}</h3>
            <p class="lugar">${o.lugar}</p>
            <p>${o.texto}</p>
          </div>
        </article>`
        )
        .join('');
    }

    const clientes = document.getElementById('lista-clientes');
    if (clientes) {
      clientes.innerHTML = SITE.clientes.map((n) => `<li>${n}</li>`).join('');
    }

    const test = document.getElementById('lista-testimonios');
    if (test) {
      test.innerHTML = SITE.testimonios
        .map(
          (t) => `
        <blockquote class="blockquote rv">
          <p>“${t.texto}”</p>
          <footer><cite>${t.autor}</cite> — ${t.cargo}</footer>
        </blockquote>`
        )
        .join('');
    }

    const ctaFinal = document.getElementById('cta-final');
    if (ctaFinal) {
      ctaFinal.innerHTML = `
        <h2>${SITE.ctaFinal.titulo}</h2>
        <p>${SITE.ctaFinal.texto}</p>
        <div class="acciones">
          <a class="boton claro" href="${SITE.ctaFinal.href}">${SITE.ctaFinal.boton}</a>
        </div>`;
    }
  }

  function initCounters(root) {
    const nodes = root.querySelectorAll('[data-count]');
    if (!nodes.length) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    const run = (el) => {
      const fin = Number(el.dataset.count || 0);
      const suf = el.dataset.sufijo || '';
      if (reduce || !('IntersectionObserver' in window)) {
        el.textContent = fin + suf;
        return;
      }
      const dur = 1100;
      const t0 = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(fin * eased) + suf;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    if (!('IntersectionObserver' in window) || reduce) {
      nodes.forEach(run);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          run(entry.target);
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -8% 0px' }
    );
    nodes.forEach((n) => io.observe(n));
  }

  function fillNosotros() {
    if (page !== 'nosotros') return;
    const n = SITE.nosotros;
    const h1 = document.getElementById('page-h1');
    if (h1) h1.textContent = n.h1;
    const intro = document.getElementById('page-intro');
    if (intro) intro.textContent = n.intro;
    const cuerpo = document.getElementById('nosotros-cuerpo');
    if (cuerpo) cuerpo.innerHTML = n.cuerpo.map((p) => `<p>${p}</p>`).join('');
    const img = document.getElementById('nosotros-img');
    if (img) {
      img.src = n.imagen;
      img.alt = n.imagenAlt;
      img.loading = 'lazy';
      img.width = 800;
      img.height = 560;
    }
    const sec = document.getElementById('lista-sectores');
    if (sec) {
      sec.innerHTML = n.sectores
        .map(
          (s) => `
        <div class="rv"><dt>${s.titulo}</dt><dd>${s.texto}</dd></div>`
        )
        .join('');
    }
  }

  function fillServicios() {
    if (page !== 'servicios') return;
    const p = SITE.serviciosPagina;
    const h1 = document.getElementById('page-h1');
    if (h1) h1.textContent = p.h1;
    const intro = document.getElementById('page-intro');
    if (intro) intro.textContent = p.intro;
    const lista = document.getElementById('lista-servicios');
    if (lista) {
      lista.innerHTML = SITE.servicios
        .map(
          (s) => `
        <article class="servicio-item rv">
          <img src="${s.imagen}" width="480" height="320" alt="${s.imagenAlt}" loading="lazy">
          <h3>${s.nombre}</h3>
          <p>${s.resumen}</p>
          <a href="${servicioHref(s.id)}">Ver detalle</a>
        </article>`
        )
        .join('');
    }
  }

  function fillServicioDetalle() {
    if (page !== 'servicio') return;
    const id = getServicioId();
    const s = getServicioActual();
    if (id && !SITE.servicios.find((x) => x.id === id)) {
      console.warn('Servicio no encontrado:', id);
    }
    const h1 = document.getElementById('page-h1');
    if (h1) h1.textContent = s.nombre;
    const intro = document.getElementById('page-intro');
    if (intro) intro.textContent = s.resumen;
    const desc = document.getElementById('servicio-desc');
    if (desc) desc.textContent = s.descripcion;
    const items = document.getElementById('servicio-items');
    if (items) items.innerHTML = s.items.map((i) => `<li>${i}</li>`).join('');
    const img = document.getElementById('servicio-img');
    if (img) {
      img.src = s.imagen;
      img.alt = s.imagenAlt;
      img.loading = 'lazy';
      img.width = 800;
      img.height = 560;
    }
  }

  function fillContacto() {
    if (page !== 'contacto') return;
    const p = SITE.contactoPagina;
    const c = contactoEfectivo;
    const h1 = document.getElementById('page-h1');
    if (h1) h1.textContent = p.h1;
    const intro = document.getElementById('page-intro');
    if (intro) intro.textContent = p.intro;

    const datos = document.getElementById('datos-contacto');
    if (datos) {
      if (esMuestra) {
        datos.innerHTML =
          '<p class="bloque-dato">En esta muestra no se publican los contactos de la empresa.</p>' +
          `<p class="bloque-dato"><strong>Zona</strong>${SITE.contacto.ciudad}, ${SITE.contacto.provincia}</p>`;
      } else {
        const horas = (c.horarios || [])
          .map((h) => `<li>${h.dias}: ${h.horas}</li>`)
          .join('');
        datos.innerHTML = `
          <p class="bloque-dato"><strong>Dirección</strong>${c.direccion}</p>
          <p class="bloque-dato"><strong>Teléfono</strong><a href="${c.telefonoHref}">${c.telefono}</a></p>
          <p class="bloque-dato"><strong>WhatsApp</strong><a href="${wppUrl()}" target="_blank" rel="noopener">Escribir por WhatsApp</a></p>
          <p class="bloque-dato"><strong>Mail</strong><a href="mailto:${c.mail}">${c.mail}</a></p>
          <div class="bloque-dato"><strong>Horarios</strong><ul>${horas}</ul></div>`;
      }
    }

    const mapa = document.getElementById('mapa');
    if (mapa && SITE.contacto.mapaEmbed) {
      mapa.innerHTML = `<iframe title="Mapa de ubicación" src="${SITE.contacto.mapaEmbed}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
    }

    wireForm();
  }

  function fill404() {
    if (page !== '404') return;
    const p = SITE.pagina404;
    const h1 = document.getElementById('page-h1');
    if (h1) h1.textContent = p.h1;
    const intro = document.getElementById('page-intro');
    if (intro) intro.textContent = p.texto;
  }

  function wireForm() {
    const form = document.getElementById('form-contacto');
    if (!form) return;
    const mailBtn = document.getElementById('btn-mail');
    const wppBtn = document.getElementById('btn-wpp');
    const copyBtn = document.getElementById('btn-copiar');
    const aviso = document.getElementById('form-aviso');

    function buildMessage() {
      const d = Object.fromEntries(new FormData(form));
      return [
        `Hola${d.nombre ? ', soy ' + d.nombre : ''}${d.empresa ? ' de ' + d.empresa : ''}.`,
        'Quiero pedir una cotización desde el sitio web.',
        d.sector && `Sector: ${d.sector}`,
        d.ciudad && `Ciudad: ${d.ciudad}`,
        d.notas,
      ]
        .filter(Boolean)
        .join('\n');
    }

    function sync() {
      const texto = buildMessage();
      if (mailBtn) mailBtn.href = mailUrl('Pedido de cotización', texto);
      if (wppBtn) wppBtn.href = wppUrl(texto);
    }

    form.addEventListener('input', sync);
    form.addEventListener('submit', (e) => e.preventDefault());
    sync();

    const avisar = (t) => {
      if (aviso) aviso.textContent = t;
    };

    if (mailBtn) {
      mailBtn.addEventListener('click', () => {
        avisar(
          esMuestra || !contactoEfectivo.mail
            ? 'Se abre tu correo con el mensaje escrito. En muestra no hay destinatario de la empresa.'
            : 'Se abre tu correo con el mensaje escrito.'
        );
      });
    }
    if (wppBtn) {
      wppBtn.addEventListener('click', () => {
        avisar('Se abre WhatsApp con el mensaje escrito.');
      });
    }
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const texto = buildMessage();
        try {
          await navigator.clipboard.writeText(texto);
          avisar('Mensaje copiado.');
        } catch {
          avisar('No se pudo copiar. El mensaje es: ' + texto);
        }
      });
    }
  }

  function initReveals() {
    const nodes = document.querySelectorAll('.rv');
    if (!nodes.length) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    nodes.forEach((n) => io.observe(n));

    // Red de seguridad: nada queda invisible
    setTimeout(() => {
      nodes.forEach((n) => n.classList.add('visible'));
    }, 2500);
  }

  function initAnalytics() {
    const id = SITE.analytics?.ga4;
    if (!id || esMuestra) return;
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', id);
  }

  // API pública mínima para páginas / scripts
  window.Plantilla = {
    SITE,
    esMuestra,
    contacto: contactoEfectivo,
    wppUrl,
    mailUrl,
    absUrl,
  };

  document.documentElement.classList.remove('js-off');
  applyBrand();
  applySeo();
  renderBanner();
  renderHeader();
  renderFooter();
  renderWhatsApp();
  fillHome();
  fillNosotros();
  fillServicios();
  fillServicioDetalle();
  fillContacto();
  fill404();
  initReveals();
  initAnalytics();

  if (page === 'servicio') {
    addEventListener('hashchange', () => {
      fillServicioDetalle();
      applySeo();
    });
  }
})();
