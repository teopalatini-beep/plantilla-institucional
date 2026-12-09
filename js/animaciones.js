/**
 * Animaciones opcionales (GSAP / ScrollTrigger / Lenis por CDN).
 * Si las librerías no cargan, o hay prefers-reduced-motion, no hace nada:
 * comun.js ya cubre reveals con IntersectionObserver.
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

    // Lenis opcional: fallo silencioso
    try {
      await loadScript('https://cdn.jsdelivr.net/npm/@studio-freight/lenis@1.0.42/dist/lenis.min.js');
      if (typeof Lenis !== 'undefined') {
        const lenis = new Lenis({
          duration: 1.1,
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

    // No animamos el hero desde opacity 0 (empeora LCP/CLS).
    // Solo refinamos reveals ya visibles vía IntersectionObserver en comun.js.
    document.querySelectorAll('.rv.visible').forEach((el) => {
      gsap.fromTo(
        el,
        { y: 12 },
        {
          y: 0,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          clearProps: 'transform',
        }
      );
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
