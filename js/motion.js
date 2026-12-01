(function () {
  'use strict';

  var reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var conexion = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  var ahorro = Boolean(conexion && (conexion.saveData || /2g/.test(conexion.effectiveType || '')));

  window.VITRINA_MOTION = { reducido: reducido, activo: false };

  if (reducido || ahorro) return;

  var version = '3.13.0';
  var base = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/' + version + '/';

  function cargar(src, siguiente) {
    var script = document.createElement('script');
    script.src = src;
    script.onload = siguiente;
    document.head.appendChild(script);
  }

  function fmt(n) {
    return new Intl.NumberFormat('es-BO', { maximumFractionDigits: 0 }).format(Math.round(n));
  }

  function contarHasta(el, objetivo, duracion, delay) {
    if (!el) return;
    var proxy = { v: 0 };
    el.textContent = '0';
    window.gsap.to(proxy, {
      v: objetivo,
      duration: duracion || 0.9,
      delay: delay || 0,
      ease: 'power2.out',
      onUpdate: function () { el.textContent = fmt(proxy.v); },
      onComplete: function () { el.textContent = fmt(objetivo); }
    });
  }

  function iniciar() {
    var gsap = window.gsap;
    var ScrollTrigger = window.ScrollTrigger;
    if (!gsap || !ScrollTrigger) return;

    gsap.registerPlugin(ScrollTrigger);
    window.VITRINA_MOTION.activo = true;

    var lineasHero = document.querySelectorAll('.hero-texto h1 .linea');
    var bajada = document.querySelector('.hero-bajada');
    var ficha = document.querySelector('.hero-ficha');
    var cifraHero = document.querySelector('[data-contar-hero]');

    gsap.set(lineasHero, { y: 14, opacity: 0 });
    gsap.set([bajada, ficha], { y: 10, opacity: 0 });

    var heroTl = gsap.timeline({ paused: true });
    heroTl.to(lineasHero, { y: 0, opacity: 1, duration: 0.55, stagger: 0.09, ease: 'power3.out' });
    heroTl.to(bajada, { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out' }, '-=0.3');
    heroTl.to(ficha, { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }, '-=0.45');
    var cfg = window.VITRINA_CONFIG || {};
    var precioHero = (cfg.paquetes && cfg.paquetes.esencial && cfg.paquetes.esencial.precio) ||
      parseInt(String(cifraHero && cifraHero.textContent).replace(/\D/g, ''), 10) || 1400;
    heroTl.add(function () { contarHasta(cifraHero, precioHero, 0.8, 0); }, '-=0.35');

    function reproducirHero() { heroTl.play(0); }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(reproducirHero).catch(reproducirHero);
    } else {
      reproducirHero();
    }

    document.querySelectorAll('.regla').forEach(function (regla) {
      gsap.fromTo(regla, { scaleX: 0 }, {
        scaleX: 1,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: { trigger: regla.closest('.contenedor') || regla, start: 'top 78%', once: true }
      });
    });

    var listaIncluido = document.querySelector('.lista-incluido');
    if (listaIncluido) {
      gsap.from(listaIncluido.children, {
        x: 8,
        duration: 0.5,
        stagger: 0.07,
        ease: 'power2.out',
        scrollTrigger: { trigger: listaIncluido, start: 'top 85%', once: true }
      });
    }

    var ledger = document.querySelector('.ledger');
    if (ledger) {
      ScrollTrigger.create({
        trigger: ledger,
        start: 'top 85%',
        once: true,
        onEnter: function () {
          document.querySelectorAll('[data-contar-tabla]').forEach(function (el, i) {
            contarHasta(el, parseInt(el.getAttribute('data-contar-tabla'), 10), 0.8, i * 0.08);
          });
        }
      });
    }

    ScrollTrigger.create({
      trigger: '.calc-grid',
      start: 'top 85%',
      once: true,
      onEnter: function () {
        gsap.from(document.querySelectorAll('.calc-grupo'), {
          y: 8,
          duration: 0.5,
          stagger: 0.06,
          ease: 'power2.out'
        });
        gsap.from(document.querySelector('.calc-resumen'), {
          y: 10,
          duration: 0.6,
          ease: 'power2.out'
        });
      }
    });

    var pasos = document.querySelector('.pasos');
    var lineaPasos = document.querySelector('.pasos-linea');
    if (pasos && lineaPasos) {
      var mm = gsap.matchMedia();
      mm.add('(min-width: 900px)', function () {
        gsap.fromTo(lineaPasos, { scaleX: 0, scaleY: 1 }, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: pasos, start: 'top 85%', end: 'bottom 60%', scrub: 1 }
        });
      });
      mm.add('(max-width: 899px)', function () {
        gsap.fromTo(lineaPasos, { scaleY: 0, scaleX: 1 }, {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: pasos, start: 'top 85%', end: 'bottom 60%', scrub: 1 }
        });
      });
    }

    var anualLedger = document.querySelector('.anual-ledger');
    if (anualLedger) {
      ScrollTrigger.create({
        trigger: anualLedger,
        start: 'top 85%',
        once: true,
        onEnter: function () {
          document.querySelectorAll('[data-contar-anual]').forEach(function (el, i) {
            contarHasta(el, parseInt(el.getAttribute('data-contar-anual'), 10), 0.8, i * 0.1);
          });
        }
      });
    }

    var contacto = document.querySelector('.contacto-grid');
    if (contacto) {
      gsap.from(contacto.children, {
        y: 10,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: { trigger: contacto, start: 'top 88%', once: true }
      });
    }

    ScrollTrigger.refresh();
  }

  cargar(base + 'gsap.min.js', function () {
    cargar(base + 'ScrollTrigger.min.js', iniciar);
  });
})();
