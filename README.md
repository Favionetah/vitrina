# Vitrina

Web estática de presentación para un servicio de páginas web para negocios pequeños y medianos en La Paz. HTML, CSS y JavaScript puro; sin build. Lista para subir a Cloudflare Pages.

## Ver en local

Desde esta carpeta:

```bash
python -m http.server 8000
```

Abre `http://localhost:8000`.

## Dónde cambiar las cosas

- `js/config.js`: marca, número de WhatsApp, URL, paquetes, extras, costos anuales y cambios posteriores. Es la fuente de verdad para la calculadora, la marca y los enlaces.
- `index.html`: textos visibles de las secciones y metadatos.
- `css/styles.css`: paleta (tokens en `:root`: `--papel`, `--primario`, `--acento`…), tipografías (Instrument Serif + Manrope), espaciado y responsive. Las fuentes se cargan desde Google Fonts en el `<head>` de `index.html`.
- `js/motion.js`: animaciones con GSAP (core + ScrollTrigger, CDN con versión fija 3.13.0). Si el visitante tiene `prefers-reduced-motion` o `save-data`, no se cargan.

El nombre de la marca aparece en HTML dentro de `<span data-marca>`; `config.js` lo actualiza al cargar. Si JS falla, el HTML ya dice «Vitrina».

Los enlaces de WhatsApp salen de `cfg.whatsapp`. El botón final de la calculadora arma el mensaje con el pedido, el total de hoy y la opción del segundo año.

## Al publicar

Busca `CAMBIAR AL PUBLICAR` y cambia **estos cuatro puntos**:

1. `index.html` → `<link rel="canonical" href="https://vitrina.pages.dev/">`
2. `index.html` → `<meta property="og:url" content="https://vitrina.pages.dev/">`
3. `index.html` → `<meta property="og:image" content="https://vitrina.pages.dev/assets/og-image.png">`
4. `js/config.js` → `url: 'https://vitrina.pages.dev/'`

Los metadatos van escritos en el HTML porque los crawlers de redes sociales no ejecutan JavaScript. `config.js` los sincroniza en el navegador; por eso hay que cambiar ambos sitios.

La imagen `assets/og-image.png` es una composición de texto marcada como «IMAGEN DE MUESTRA». Reemplázala cuando tengas el material definitivo.

## Contenido pendiente

No hay casos, testimonios, fotos ni logo reales: no se inventaron. La marca es provisional. El número de WhatsApp es +591 777 51832.
