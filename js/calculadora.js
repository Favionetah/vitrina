(function () {
  'use strict';

  const cfg = window.VITRINA_CONFIG;
  if (!cfg) return;

  const form = document.getElementById('formulario-calc');
  if (!form) return;

  const fmt = (n) => new Intl.NumberFormat('es-BO', { maximumFractionDigits: 0 }).format(Math.round(n));
  const waBase = 'https://wa.me/' + String(cfg.whatsapp).replace(/\D/g, '');

  const salidas = {
    vacio: document.getElementById('resumen-vacio'),
    cifras: document.getElementById('resumen-cifras'),
    min: document.getElementById('total-min'),
    max: document.getElementById('total-max'),
    sep: document.getElementById('total-sep'),
    detalle: document.getElementById('resumen-detalle'),
    anual: document.getElementById('resumen-anual'),
    anualDetalle: document.getElementById('resumen-anual-detalle'),
    live: document.getElementById('total-anuncio'),
    notaAnimaciones: document.getElementById('nota-animaciones'),
    barra: document.getElementById('barra-movil'),
    barraTotal: document.getElementById('barra-total')
  };

  const botonesPedido = Array.prototype.slice.call(document.querySelectorAll('[data-wa-pedido]'));
  const anterior = { min: 0, max: 0, listo: false };
  let anuncioTimer;

  function aplicarConfig() {
    document.querySelectorAll('[data-marca]').forEach((el) => { el.textContent = cfg.marca; });
    document.querySelectorAll('[data-wa-link]').forEach((el) => { el.href = waBase; });

    try {
      const base = new URL(cfg.url);
      const canon = document.querySelector('link[rel="canonical"]');
      const ogUrl = document.querySelector('meta[property="og:url"]');
      const ogImage = document.querySelector('meta[property="og:image"]');
      if (canon) canon.href = base.href;
      if (ogUrl) ogUrl.content = base.href;
      if (ogImage) ogImage.content = new URL('assets/og-image.png', base).href;
    } catch (e) {
      /* La URL del HTML sigue siendo válida si config.js tiene un valor inválido. */
    }
  }

  function cantidad(input) {
    const n = parseInt(input.value, 10);
    if (!Number.isFinite(n) || n < 0) return 0;
    return Math.min(99, n);
  }

  function contar(el, desde, hasta) {
    if (!el) return;
    const motion = window.VITRINA_MOTION || {};
    if (window.gsap && !motion.reducido) {
      if (el._tween) el._tween.kill();
      const proxy = { v: desde };
      el._tween = window.gsap.to(proxy, {
        v: hasta,
        duration: 0.45,
        ease: 'power2.out',
        onUpdate: function () { el.textContent = fmt(proxy.v); },
        onComplete: function () { el.textContent = fmt(hasta); }
      });
    } else {
      el.textContent = fmt(hasta);
    }
  }

  function calcular() {
    const paqueteKey = form.querySelector('input[name="paquete"]:checked');
    if (!paqueteKey) return null;

    const paquete = cfg.paquetes[paqueteKey.value];
    if (!paquete) return null;

    let min = paquete.precio;
    let max = paquete.precio;
    const lineas = [paquete.nombre + ' — Bs ' + fmt(paquete.precio)];

    Object.keys(cfg.extras).forEach(function (key) {
      const extra = cfg.extras[key];
      const input = form.querySelector('[data-extra="' + key + '"]');
      if (!input) return;

      if (extra.incluidoEn && extra.incluidoEn.indexOf(paqueteKey.value) !== -1) {
        if (input.checked || cantidad(input) > 0) lineas.push(extra.etiqueta + ' — incluida en ' + paquete.nombre);
        return;
      }

      const rango = extra.precio;
      if (extra.tipo === 'cantidad') {
        const q = cantidad(input);
        if (q > 0) {
          min += q * rango[0];
          max += q * rango[1];
          lineas.push(extra.etiqueta + ' (' + q + ') — Bs ' + fmt(rango[0]) + (rango[1] !== rango[0] ? ' a ' + fmt(rango[1]) : '') + (extra.detalle ? ' ' + extra.detalle : ''));
        }
      } else if (input.checked) {
        min += rango[0];
        max += rango[1];
        lineas.push(extra.etiqueta + ' — Bs ' + fmt(rango[0]) + (rango[1] !== rango[0] ? ' a ' + fmt(rango[1]) : '') + (extra.detalle ? ' ' + extra.detalle : ''));
      }
    });

    const anualKey = (form.querySelector('input[name="anual"]:checked') || {}).value || 'web';
    const postKey = (form.querySelector('input[name="post"]:checked') || {}).value || 'ninguno';

    return {
      min: min,
      max: max,
      lineas: lineas,
      paquete: paquete,
      paqueteKey: paqueteKey.value,
      anual: cfg.anual[anualKey],
      post: cfg.cambiosPosteriores[postKey]
    };
  }

  function mensaje(datos) {
    const total = datos.max > datos.min
      ? 'Bs ' + fmt(datos.min) + ' a ' + fmt(datos.max)
      : 'Bs ' + fmt(datos.min);

    const partes = [
      'Hola, quiero una web con ' + cfg.marca + '.',
      '',
      'Paquete y extras:',
      datos.lineas.map(function (linea) { return '- ' + linea; }).join('\n'),
      '',
      'Total de hoy: ' + total,
      'Desde el 2do año: ' + datos.anual.nombre + ', Bs ' + fmt(datos.anual.total) + '/año (Bs ' + fmt(datos.anual.mes) + '/mes)'
    ];

    if (datos.post && datos.post.precio > 0) {
      partes.push('Cambios después de publicar: ' + datos.post.etiqueta + ' (Bs ' + fmt(datos.post.precio) + ')');
    }

    partes.push('', '¿Qué contenido necesitas para empezar?');
    return partes.join('\n');
  }

  function actualizarBotones(url, valido, textoTotal) {
    botonesPedido.forEach(function (btn) {
      if (valido) {
        btn.href = url;
        btn.removeAttribute('aria-disabled');
        btn.removeAttribute('tabindex');
      } else {
        btn.href = '#calculadora';
        btn.setAttribute('aria-disabled', 'true');
        btn.setAttribute('tabindex', '-1');
      }
    });

    if (salidas.barraTotal) salidas.barraTotal.textContent = textoTotal || '—';

    if (salidas.barra) {
      if (valido && window.matchMedia('(max-width: 899px)').matches) {
        salidas.barra.hidden = false;
        document.body.classList.add('con-barra');
        void salidas.barra.offsetWidth;
        salidas.barra.classList.add('visible');
      } else {
        salidas.barra.classList.remove('visible');
        salidas.barra.hidden = true;
        document.body.classList.remove('con-barra');
      }
    }
  }

  function render() {
    const datos = calcular();

    if (!datos) {
      salidas.vacio.hidden = false;
      salidas.cifras.hidden = true;
      salidas.notaAnimaciones.hidden = true;
      actualizarBotones('#calculadora', false, '—');
      window.clearTimeout(anuncioTimer);
      anuncioTimer = window.setTimeout(function () { salidas.live.textContent = 'Elige un paquete para ver el total.'; }, 300);
      anterior.listo = false;
      return;
    }

    salidas.vacio.hidden = true;
    salidas.cifras.hidden = false;

    const desdeMin = anterior.listo ? anterior.min : 0;
    const desdeMax = anterior.listo ? anterior.max : 0;
    contar(salidas.min, desdeMin, datos.min);

    if (datos.max > datos.min) {
      salidas.sep.hidden = false;
      salidas.max.hidden = false;
      contar(salidas.max, desdeMax, datos.max);
    } else {
      salidas.sep.hidden = true;
      salidas.max.hidden = true;
    }

    anterior.min = datos.min;
    anterior.max = datos.max;
    anterior.listo = true;

    salidas.detalle.textContent = datos.lineas.join('\n');
    salidas.anual.textContent = 'Bs ' + fmt(datos.anual.total) + ' / año · Bs ' + fmt(datos.anual.mes) + ' / mes';
    salidas.anualDetalle.textContent = 'Alojamiento Bs ' + fmt(datos.anual.alojamiento) + ' + dominio Bs ' + fmt(datos.anual.dominio);

    const animaciones = form.querySelector('[data-extra="animaciones"]');
    const incluidas = (cfg.extras.animaciones && cfg.extras.animaciones.incluidoEn) || [];
    const incluyeAnimaciones = Boolean(animaciones && incluidas.indexOf(datos.paqueteKey) !== -1);
    if (animaciones) {
      if (incluyeAnimaciones) animaciones.checked = false;
      animaciones.disabled = incluyeAnimaciones;
    }
    salidas.notaAnimaciones.hidden = !incluyeAnimaciones;

    const totalTexto = datos.max > datos.min ? 'Bs ' + fmt(datos.min) + ' a ' + fmt(datos.max) : 'Bs ' + fmt(datos.min);
    actualizarBotones(waBase + '?text=' + encodeURIComponent(mensaje(datos)), true, totalTexto);

    window.clearTimeout(anuncioTimer);
    anuncioTimer = window.setTimeout(function () { salidas.live.textContent = 'Total de hoy: ' + totalTexto; }, 300);
  }

  aplicarConfig();

  form.addEventListener('change', render);
  form.addEventListener('input', function (event) {
    const target = event.target;
    if (target && target.type === 'number' && Number(target.value) > 99) target.value = 99;
    render();
  });
  form.addEventListener('change', function (event) {
    const target = event.target;
    if (target && target.type === 'number') target.value = String(cantidad(target));
  });

  window.addEventListener('resize', function () {
    const datos = calcular();
    if (!datos) {
      actualizarBotones('#calculadora', false, '—');
    } else if (window.matchMedia('(max-width: 899px)').matches && salidas.barra && salidas.barra.hidden) {
      actualizarBotones(waBase + '?text=' + encodeURIComponent(mensaje(datos)), true,
        datos.max > datos.min ? 'Bs ' + fmt(datos.min) + ' a ' + fmt(datos.max) : 'Bs ' + fmt(datos.min));
    } else if (!window.matchMedia('(max-width: 899px)').matches) {
      actualizarBotones(waBase + '?text=' + encodeURIComponent(mensaje(datos)), true,
        datos.max > datos.min ? 'Bs ' + fmt(datos.min) + ' a ' + fmt(datos.max) : 'Bs ' + fmt(datos.min));
    }
  });

  render();
})();
