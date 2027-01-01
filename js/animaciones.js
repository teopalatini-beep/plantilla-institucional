/**
 * Animaciones opcionales (GSAP / ScrollTrigger / Lenis por CDN).
 * Se cargan después del primer paint para no romper LCP.
 * Fallback: comun.js ya hace reveals con IntersectionObserver.
 * Respeta prefers-reduced-motion.
 */
(function () {
  'use strict';

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  if (typeof SITE !== 'undefined' && SITE.animaciones === false) return;

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error('No se pudo cargar ' + src));
      document.head.appendChild(s);
    });
  }

  function whenIdle(fn) {
    if ('requestIdleCallback' in window) {
      requestIdleCallback(fn, { timeout: 1800 });
    } else {
      setTimeout(fn, 600);
    }
  }

  async function init() {
    try {
      await loadScript('https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js');
      await loadScript(
        'https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js'
      );
    } catch {
      return;
    }

    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    // Lenis opcional
    try {
      await loadScript(
        'https://cdn.jsdelivr.net/npm/lenis@1.1.18/dist/lenis.min.js'
      );
      if (typeof Lenis !== 'undefined') {
        const lenis = new Lenis({
          duration: 1.05,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
        });
        function raf(time) {
          lenis.raf(time);
          requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
        lenis.on('scroll', ScrollTrigger.update);
      }
    } catch {
      /* sin Lenis */
    }

    const ease = 'power2.out';

    // Hero: entrada sutil sin tocar opacity del LCP text demasiado tiempo
    const heroBits = document.querySelectorAll(
      '.portada-texto .kicker, .portada-texto .lede, .portada-texto .respaldo, .portada-texto .acciones'
    );
    if (heroBits.length) {
      gsap.from(heroBits, {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease,
        delay: 0.05,
        clearProps: 'all',
      });
    }
    const lineas = document.querySelectorAll('.portada-texto .linea');
    if (lineas.length) {
      gsap.from(lineas, {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease,
        clearProps: 'all',
      });
    }

    // Reveals al scroll (refuerzo sobre IntersectionObserver)
    gsap.utils.toArray('.rv').forEach((el) => {
      el.classList.add('visible');
      gsap.fromTo(
        el,
        { y: 22, opacity: 0.001 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease,
          delay: parseFloat(getComputedStyle(el).getPropertyValue('--d')) || 0,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          clearProps: 'transform,opacity',
        }
      );
    });

    // Cifras: leve entrada de la franja
    const cifras = document.querySelector('.cifras-lista');
    if (cifras) {
      gsap.from(cifras, {
        y: 24,
        opacity: 0,
        duration: 0.7,
        ease,
        scrollTrigger: { trigger: cifras, start: 'top 92%', once: true },
        clearProps: 'all',
      });
    }
  }

  whenIdle(init);
})();
