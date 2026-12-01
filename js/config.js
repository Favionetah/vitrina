/* Vitrina — fuente de verdad de marca, precios y enlaces.
   CAMBIAR AL PUBLICAR: la URL de abajo y las tres líneas del <head> en index.html. */
window.VITRINA_CONFIG = {
  marca: 'Vitrina',

  // CAMBIAR AL PUBLICAR
  url: 'https://vitrina.pages.dev/',

  whatsapp: '59177751832',

  paquetes: {
    esencial: {
      nombre: 'Esencial',
      precio: 1400,
      secciones: '3 secciones (inicio, servicios, contacto)',
      animaciones: 'Sin animaciones',
      cambios: '1 ronda de cambios',
      entrega: '5 días hábiles'
    },
    unapagina: {
      nombre: 'Una página',
      precio: 1900,
      secciones: '4 secciones',
      animaciones: 'Animaciones básicas',
      cambios: '2 rondas de cambios',
      entrega: '5 días hábiles'
    },
    variaspaginas: {
      nombre: 'Varias páginas',
      precio: 2200,
      secciones: 'Hasta 5 páginas',
      animaciones: 'Animaciones básicas',
      cambios: '2 rondas de cambios',
      entrega: '8 a 10 días'
    },
    completa: {
      nombre: 'Completa',
      precio: 2900,
      secciones: 'Más páginas y secciones',
      animaciones: 'Animaciones avanzadas',
      cambios: '2 rondas de cambios',
      entrega: '8 a 10 días'
    }
  },

  extras: {
    seccionSimple: {
      etiqueta: 'Sección adicional simple',
      tipo: 'cantidad',
      precio: [150, 150],
      detalle: 'por sección'
    },
    seccionEspecial: {
      etiqueta: 'Sección adicional especial',
      tipo: 'cantidad',
      precio: [250, 250],
      detalle: 'por sección'
    },
    paginaNueva: {
      etiqueta: 'Página nueva',
      tipo: 'cantidad',
      precio: [200, 400],
      detalle: 'por página'
    },
    maps: {
      etiqueta: 'Google Maps (Google Business)',
      tipo: 'booleano',
      precio: [250, 250],
      detalle: ''
    },
    formulario: {
      etiqueta: 'Formulario de contacto',
      tipo: 'booleano',
      precio: [50, 50],
      detalle: ''
    },
    fotos: {
      etiqueta: 'Fotos y material visual',
      tipo: 'booleano',
      precio: [100, 200],
      detalle: 'por encargo completo'
    },
    animaciones: {
      etiqueta: 'Animaciones especiales',
      tipo: 'booleano',
      precio: [100, 350],
      detalle: '',
      incluidoEn: ['completa']
    },
    rondaCambios: {
      etiqueta: 'Ronda de cambios adicional',
      tipo: 'cantidad',
      precio: [100, 100],
      detalle: 'por ronda'
    }
  },

  anual: {
    web: {
      nombre: 'Solo web',
      total: 400,
      alojamiento: 180,
      dominio: 220,
      mes: 33
    },
    correo: {
      nombre: 'Web + correo con tu dominio',
      total: 470,
      alojamiento: 250,
      dominio: 220,
      mes: 39
    }
  },

  cambiosPosteriores: {
    ninguno: { etiqueta: 'Ninguno', precio: 0 },
    uno: { etiqueta: '1 cambio', precio: 70 },
    pack3: { etiqueta: 'Pack de 3 cambios', precio: 180 }
  }
};
