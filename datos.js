/**
 * Única fuente de datos del cliente.
 * Para un cliente nuevo: editá este archivo, reemplazá /img y regenerá el sitemap.
 * Con el flag modoMuestra activo el sitio se publica con noindex,
 * contactos vacíos y un banner de aviso.
 */
const SITE = {
  modoMuestra: true,

  // Animaciones (GSAP/ScrollTrigger/Lenis por CDN). Con fallback y prefers-reduced-motion.
  animaciones: true,

  empresa: {
    nombre: 'Industrias Ejemplo SRL',
    nombreCorto: 'Ejemplo',
    rubro: 'Ingeniería y montaje industrial',
    eslogan: 'Del plano a la planta en marcha',
    descripcionCorta:
      'Proyectamos, fabricamos y montamos instalaciones industriales para pymes de Argentina.',
    descripcionLarga:
      'Industrias Ejemplo nació en 2012 en Rosario para que talleres y plantas medianas tengan un solo interlocutor técnico: ingeniería, fabricación, montaje y puesta en marcha.',
    fundacion: 2012,
    fundadores: ['Ana Ríos', 'Martín Soler'],
    cuit: '30-71234567-8',
    logo: 'img/logo.svg',
    logoAlt: 'Industrias Ejemplo SRL',
    ogImage: 'img/og.png',
    favicon: 'img/favicon.svg',
  },

  url: 'https://ejemplo.example.com',
  idioma: 'es-AR',
  localeOG: 'es_AR',

  marca: {
    azul: '#232b53',
    celeste: '#5b9bd5',
    tinta: '#161a26',
    gris: '#4c5366',
    linea: '#d8dce5',
    suave: '#eef1f6',
    papel: '#f7f8fb',
    radio: '3px',
    titulo: "'Jost', 'Century Gothic', sans-serif",
    texto: "'Source Sans 3', system-ui, sans-serif",
  },

  // En modoMuestra se vacían automáticamente (ver comun.js)
  contacto: {
    telefono: '+54 341 555-0100',
    telefonoHref: 'tel:+543415550100',
    whatsapp: '5493415550100',
    mail: 'hola@ejemplo.example.com',
    direccion: 'Calle Falsa 1234, Rosario, Santa Fe',
    ciudad: 'Rosario',
    provincia: 'Santa Fe',
    pais: 'Argentina',
    codigoPostal: 'S2000',
    geo: { lat: -32.9442, lng: -60.6505 },
    horarios: [
      { dias: 'Lunes a viernes', horas: '8 a 17 hs' },
      { dias: 'Sábados', horas: '9 a 13 hs' },
    ],
    mapaEmbed:
      'https://www.openstreetmap.org/export/embed.html?bbox=-60.67%2C-32.96%2C-60.63%2C-32.93&layer=mapnik&marker=-32.9442%2C-60.6505',
  },

  redes: {
    instagram: 'https://www.instagram.com/ejemplo.industrial',
    linkedin: 'https://www.linkedin.com/company/industrias-ejemplo',
    facebook: '',
  },

  navegacion: [
    { href: 'index.html', label: 'Inicio', id: 'index' },
    { href: 'nosotros.html', label: 'Nosotros', id: 'nosotros' },
    { href: 'servicios.html', label: 'Servicios', id: 'servicios' },
    { href: 'contacto.html', label: 'Contacto', id: 'contacto', cta: true },
  ],

  whatsappMensajeDefault:
    'Hola, les escribo desde el sitio web. Quiero pedir una cotización.',

  home: {
    hero: {
      kicker: 'Ingeniería y montaje industrial',
      h1: 'Del plano a la planta en marcha',
      // Líneas del H1 (estilo Montaje Austral). Si está vacío, se usa h1 entero.
      h1Lineas: ['Del plano', 'a la planta', 'en marcha'],
      h1Acento: 'planta',
      texto:
        'Ingeniería, fabricación y montaje industrial para pymes de Rosario y el Litoral.',
      prueba:
        'Montamos la línea de envasado de Alimentos del Sur y el piping de Planta Norte.',
      imagen: 'img/hero.svg',
      imagenAlt: 'Planta industrial con cañerías y estructura metálica',
      ctaPrimario: { texto: 'Pedir cotización', href: 'contacto.html' },
      ctaSecundario: { texto: 'Ver servicios', href: 'servicios.html' },
    },
    cifras: [
      { valor: 12, sufijo: '+', etiqueta: 'Años de oficio' },
      { valor: 80, sufijo: '+', etiqueta: 'Obras entregadas' },
      { valor: 4, sufijo: '', etiqueta: 'Provincias' },
      { valor: 1, sufijo: '', etiqueta: 'Equipo técnico' },
    ],
    seo: {
      title: 'Ingeniería y montaje industrial en Rosario | Industrias Ejemplo',
      description:
        'Proyectamos, fabricamos y montamos instalaciones industriales. Pedí una cotización desde Rosario, Santa Fe.',
    },
  },

  servicios: [
    {
      id: 'ingenieria',
      nombre: 'Ingeniería de detalle',
      resumen:
        'P&ID, layouts, planos constructivos y dirección de obra con un solo interlocutor técnico.',
      descripcion:
        'Armamos la ingeniería básica y de detalle para que la fabricación y el montaje salgan sin sorpresas. Documentación clara, listas de materiales y seguimiento en obra.',
      items: [
        'P&ID y layouts de planta',
        'Planos constructivos y memorias de cálculo',
        'Listas de materiales',
        'Dirección técnica de obra',
      ],
      imagen: 'img/servicio-ingenieria.svg',
      imagenAlt: 'Planos técnicos de una planta industrial',
    },
    {
      id: 'fabricacion',
      nombre: 'Fabricación y piping',
      resumen:
        'Estructuras, soportes y piping industrial fabricados en taller propio.',
      descripcion:
        'Fabricamos en taller lo que después montamos en planta: estructuras, plataformas, soportes y tramos de piping. Menos idas y vueltas entre proveedores.',
      items: [
        'Estructuras y plataformas metálicas',
        'Piping industrial',
        'Soportes y herrajes a medida',
        'Control dimensional en taller',
      ],
      imagen: 'img/servicio-fabricacion.svg',
      imagenAlt: 'Taller con estructuras metálicas en fabricación',
    },
    {
      id: 'montaje',
      nombre: 'Montaje y puesta en marcha',
      resumen:
        'Montaje mecánico, conexiones y puesta en marcha con personal propio.',
      descripcion:
        'Llevamos el equipo a planta, lo instalamos y lo dejamos operando. Coordinamos grúas, permisos de trabajo y pruebas finales.',
      items: [
        'Montaje mecánico de equipos',
        'Conexiones y pruebas de hermeticidad',
        'Puesta en marcha asistida',
        'Capacitación básica al personal',
      ],
      imagen: 'img/servicio-montaje.svg',
      imagenAlt: 'Equipo de montaje instalando un reactor en planta',
    },
    {
      id: 'mantenimiento',
      nombre: 'Mantenimiento y postventa',
      resumen:
        'Soporte técnico, repuestos y mejoras una vez que la planta está en marcha.',
      descripcion:
        'Cuando algo falla o hay que ampliar, conocemos la instalación porque la armamos nosotros. Repuestos, visitas técnicas y mejoras puntuales.',
      items: [
        'Visitas técnicas programadas',
        'Repuestos y modificaciones',
        'Ampliaciones de línea',
        'Informes de estado',
      ],
      imagen: 'img/servicio-mantenimiento.svg',
      imagenAlt: 'Técnico revisando un tablero industrial',
    },
  ],

  diferenciales: [
    {
      titulo: 'Un solo equipo',
      texto: 'Ingeniería, taller y montaje bajo la misma dirección técnica.',
    },
    {
      titulo: 'Precio cerrado',
      texto: 'Cotizamos con alcance claro antes de empezar. Sin sorpresas a mitad de obra.',
    },
    {
      titulo: 'Documentación útil',
      texto: 'Planos y listas que sirven para operar y ampliar, no solo para archivar.',
    },
    {
      titulo: 'Respuesta en planta',
      texto: 'Después de la puesta en marcha seguimos con soporte y visitas técnicas.',
    },
  ],

  proceso: [
    {
      paso: '01',
      titulo: 'Relevamiento',
      texto: 'Visitamos la planta, medimos y armamos el alcance con vos.',
    },
    {
      paso: '02',
      titulo: 'Ingeniería',
      texto: 'Planos, listas de materiales y cronograma aprobados antes de fabricar.',
    },
    {
      paso: '03',
      titulo: 'Fabricación',
      texto: 'Armamos en taller lo que se pueda, para acortar el tiempo en planta.',
    },
    {
      paso: '04',
      titulo: 'Montaje',
      texto: 'Instalamos, conectamos y dejamos la línea lista para operar.',
    },
  ],

  obras: [
    {
      titulo: 'Línea de envasado — Alimentos del Sur',
      lugar: 'Villa Constitución, Santa Fe',
      texto:
        'Estructura, piping y montaje de la línea de envasado. Puesta en marcha en 9 semanas.',
      imagen: 'img/obra-1.svg',
      imagenAlt: 'Línea de envasado industrial instalada',
    },
    {
      titulo: 'Piping de proceso — Planta Norte',
      lugar: 'San Lorenzo, Santa Fe',
      texto:
        'Troncales y derivaciones de acero inoxidable para tres puestos de dosificación.',
      imagen: 'img/obra-2.svg',
      imagenAlt: 'Cañerías de proceso en acero inoxidable',
    },
    {
      titulo: 'Ampliación de taller — Metalúrgica Paraná',
      lugar: 'Paraná, Entre Ríos',
      texto:
        'Plataformas, puente grúa auxiliar y layout de circulación revisado.',
      imagen: 'img/obra-3.svg',
      imagenAlt: 'Plataforma metálica en taller metalúrgico',
    },
  ],

  clientes: [
    'Alimentos del Sur',
    'Planta Norte',
    'Metalúrgica Paraná',
    'Agrodelta',
    'Química Litoral',
    'Envases Río',
  ],

  // Solo testimonios ficticios de demostración; en producción: reales o nada
  testimonios: [
    {
      texto:
        'Cotizaron con un alcance claro y cumplieron el plazo de montaje. El piping quedó documentado para la próxima ampliación.',
      autor: 'Laura Méndez',
      cargo: 'Jefa de planta, Alimentos del Sur',
    },
    {
      texto:
        'Un solo interlocutor desde el plano hasta la puesta en marcha. Eso nos ahorró semanas de coordinación entre proveedores.',
      autor: 'Diego Vargas',
      cargo: 'Gerente de operaciones, Planta Norte',
    },
  ],

  nosotros: {
    seo: {
      title: 'Quiénes somos | Industrias Ejemplo SRL — Rosario',
      description:
        'Equipo de ingeniería y montaje industrial en Rosario. Oficina y taller propios desde 2012.',
    },
    h1: 'Quiénes somos',
    intro:
      'Somos un equipo chico de ingeniería y oficio. Oficina y taller en Rosario; obras en Santa Fe, Entre Ríos y Córdoba.',
    cuerpo: [
      'Industrias Ejemplo nació en 2012 cuando Ana Ríos y Martín Soler, que se conocieron en obra, decidieron armar un taller propio para no depender de tres contratistas por cada proyecto.',
      'Hoy hacemos el cálculo, la fabricación y el montaje con personal propio. Atendemos pymes industriales que necesitan un interlocutor técnico serio, no una agencia de intermediarios.',
    ],
    sectores: [
      {
        titulo: 'Alimentos',
        texto: 'Líneas de proceso, piping sanitario y estructuras de soporte.',
      },
      {
        titulo: 'Química liviana',
        texto: 'Dosificación, tanques y plataformas de acceso.',
      },
      {
        titulo: 'Metalurgia',
        texto: 'Layouts de taller, puentes auxiliares y piping de servicios.',
      },
      {
        titulo: 'Agroindustria',
        texto: 'Montajes de temporada y ampliaciones de planta.',
      },
    ],
    imagen: 'img/nosotros.svg',
    imagenAlt: 'Equipo de Industrias Ejemplo en el taller de Rosario',
  },

  ctaFinal: {
    titulo: 'Pedí una cotización',
    texto:
      'Contanos qué necesitás. Te respondemos con alcance, plazos y precio cerrado.',
    boton: 'Ir a contacto',
    href: 'contacto.html',
  },

  contactoPagina: {
    seo: {
      title: 'Contacto | Industrias Ejemplo SRL — Rosario',
      description:
        'Pedí una cotización o visita técnica. WhatsApp, mail y formulario desde Rosario, Santa Fe.',
    },
    h1: 'Pedí una cotización',
    intro:
      'Completá el formulario o escribinos por WhatsApp. Respondemos en días hábiles.',
  },

  serviciosPagina: {
    seo: {
      title: 'Servicios de ingeniería y montaje | Industrias Ejemplo',
      description:
        'Ingeniería de detalle, fabricación, montaje y mantenimiento industrial en Rosario y el Litoral.',
    },
    h1: 'Servicios',
    intro:
      'Cuatro familias de trabajo. Podés contratar una o el proyecto completo.',
  },

  pagina404: {
    seo: {
      title: 'Página no encontrada | Industrias Ejemplo',
      description: 'La página que buscás no existe o se movió.',
    },
    h1: 'No encontramos esa página',
    texto: 'Puede que el enlace esté vencido o que hayas tipeado mal la dirección.',
  },

  pie: {
    texto: 'Ingeniería, fabricación y montaje industrial desde Rosario.',
    credito: '', // opcional: "Sitio por Teo Palatini" — solo si el cliente lo aprueba
  },

  analytics: {
    // Dejá vacío hasta tener el ID real del cliente
    ga4: '',
  },
};
