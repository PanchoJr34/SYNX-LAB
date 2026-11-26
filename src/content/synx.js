// Contact email shown in the footer copy button. Leave empty to hide the button.
export const CONTACT_EMAIL = ''

export const COPY = {
  es: {
    nav: {
      links: [
        { label: 'Servicios', href: '#solutions' },
        { label: 'Caso real', href: '#showcase' },
        { label: 'Proyectos', href: '#projects' },
        { label: 'Laboratorio 3D', href: '#lab' },
        { label: 'Mentorías', href: '#mentorias' },
        { label: 'Contacto', href: '#contact' },
        { label: 'Términos', href: '#terminos', fullLabel: 'Términos y condiciones', isTerms: true },
      ],
      termsLabel: 'Términos y condiciones',
      cta: 'Cotiza tu proyecto',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
    },
    hero: {
      eyebrow: 'Software para todo tipo de negocio · Jiutepec y Cuernavaca, Morelos',
      get badge() {
        return this.eyebrow
      },
      headline: 'Software a la medida para que tu negocio deje el papel y las capturas a mano.',
      headlineHighlightFrom: 8,
      subheadline:
        'Hacemos landing pages, sitios web, puntos de venta, CRM, ERP y apps móviles para tu comercio, escuela, consultorio o fábrica. Vamos a tu planta en Morelos y trabajamos a distancia con todo México.',
      ctaPrimary: 'Platícanos qué necesitas',
      ctaSecondary: 'Ver trabajos reales',
      ctaWhatsapp: 'Escribir por WhatsApp',
      capabilities: [
        { title: 'Sitios y landing pages', text: 'Páginas claras que te presentan y te traen mensajes de clientes.' },
        { title: 'Puntos de venta e inventario', text: 'Cobra, controla tu mostrador y sabe qué te queda en existencia.' },
        { title: 'CRM y ERP a la medida', text: 'Clientes, pedidos y reportes en un solo lugar, con tus reglas.' },
        { title: 'Apps móviles', text: 'Apps para iOS y Android para tu equipo o tus clientes.' },
      ],
      focus: [
        'Sitios y tiendas en línea',
        'Puntos de venta',
        'CRM y ERP',
        'Automatización con IA',
        'Soporte y redes (Morelos)',
      ],
    },
    showcase: {
      eyebrow: 'Caso real en planta',
      heading: 'De libretas y hojas de Excel a un sistema en vivo',
      subheading:
        'Así cambiamos las bitácoras en papel y los avisos por radio en Grupo AMDOSA por una plataforma que responde en segundos y sirve en auditorías NOM-059.',
    },
    solutions: {
      eyebrow: 'Servicios',
      heading: 'Qué podemos construir para tu empresa',
      subheading:
        'Para comercios, consultorios, escuelas, servicios y fábricas. Software que sigue las reglas de tu negocio y trae solo lo que vas a usar.',
      cards: [
        {
          id: 'enterprise-systems',
          title: 'CRM, ERP y puntos de venta',
          description:
            'Sistemas hechos para cómo trabajas de verdad. Clientes, inventario, ventas y órdenes en un solo lugar.',
          tags: ['CRM y ERP', 'Punto de venta', 'Portales internos'],
        },
        {
          id: 'ai-agents-automation',
          title: 'Automatización con IA',
          description:
            'Conectamos las herramientas que ya usas para quitar capturas repetidas, ordenar tus datos y resumir información con agentes de IA.',
          tags: ['Automatización', 'Agentes de IA', 'Flujos de datos'],
        },
        {
          id: 'industrial-iot-scada',
          title: 'Control de producción y NOM-059',
          description:
            'Para fábricas: seguimiento de máquinas, registro de fallas con códigos QR o de barras y bitácoras electrónicas listas para auditorías.',
          tags: ['Monitoreo en planta', 'Trazabilidad NOM-059', 'Lectores de código'],
        },
        {
          id: 'cloud-architecture',
          title: 'Nube y tableros de datos',
          description:
            'Bases de datos seguras y tableros en Power BI. Lo montamos en Firebase, Google Cloud, AWS o Azure, según lo que necesite tu negocio.',
          tags: ['Firebase y GCP', 'AWS y Azure', 'Power BI'],
        },
        {
          id: 'mobile-web-engineering',
          title: 'Landing pages, sitios, tiendas y apps',
          description:
            'Landing pages, sitios web, tiendas en línea y apps para iOS y Android que cargan rápido, incluso con poca señal.',
          tags: ['Landing pages', 'Tiendas en línea', 'iOS y Android'],
        },
        {
          id: 'onsite-infrastructure',
          title: 'Redes y equipo en sitio',
          description:
            'Cableado de red, cámaras de seguridad y servidores locales. Vamos en sitio en Morelos y el resto lo vemos a distancia.',
          tags: ['CCTV y cámaras IP', 'Cableado estructurado', 'Solo en Morelos'],
        },
        {
          id: 'qa-testing',
          title: 'Pruebas y control de calidad (QA)',
          description:
            'Revisamos que el sistema funcione, aguante la carga y no pierda datos: pruebas de estrés, transacciones críticas, bases de datos y APIs, antes de cada lanzamiento.',
          tags: ['Pruebas de estrés', 'Integridad SQL y APIs', 'Regresión E2E'],
        },
      ],
    },
    projects: {
      eyebrow: 'Proyectos',
      heading: 'Sistemas que ya están trabajando',
      subheading: 'Lo que hemos construido para plantas, comercios y escuelas.',
    },
    method: {
      eyebrow: 'Así trabajamos',
      heading: 'Un proceso claro, sin sorpresas',
      subheading:
        'Te vamos entregando avances que pruebas en tu navegador, y hablas directo con el ingeniero a cargo.',
      steps: [
        {
          number: '01',
          title: 'Diagnóstico y alcance',
          description:
            'Vemos cómo trabaja hoy tu equipo, dónde se atoran las cosas y qué solución resuelve mejor el problema.',
          deliverables: [
            'Lista de requerimientos',
            'Diagrama de cómo se conecta todo',
            'Plan de trabajo con fechas',
          ],
        },
        {
          number: '02',
          title: 'Diseño de datos y pantallas',
          description:
            'Ordenamos la base de datos, las conexiones entre sistemas y las pantallas que van a usar los operadores.',
          deliverables: [
            'Modelo de la base de datos',
            'Conexiones entre tus sistemas',
            'Pantallas de prueba para que las revises',
          ],
        },
        {
          number: '03',
          title: 'Desarrollo y pruebas',
          description:
            'Programamos por módulos y probamos en un entorno privado, para que valides cada avance antes de usarlo en tu operación.',
          deliverables: [
            'Código fuente documentado',
            'Pruebas de funcionamiento',
            'Entorno de pruebas activo',
          ],
        },
        {
          number: '04',
          title: 'Puesta en marcha y soporte',
          description:
            'Lo instalamos, capacitamos a tus usuarios y dejamos un soporte acordado para los ajustes que salgan.',
          deliverables: [
            'Instalación en tu operación',
            'Manual técnico y de usuario',
            'Póliza de soporte acordada',
          ],
        },
      ],
    },
    impact: {
      eyebrow: 'Lo que puedes esperar',
      heading: 'Claridad desde el primer contacto',
      subheading:
        'Te respondemos a tiempo, firmamos confidencialidad antes de empezar y puedes revisar nuestros proyectos con código real.',
      stats: [
        {
          value: 24,
          prefix: '< ',
          suffix: ' h',
          label: 'Tiempo de respuesta',
          note: 'Revisamos tu requerimiento y te contestamos al siguiente día hábil.',
        },
        {
          value: 6,
          prefix: '',
          suffix: '',
          label: 'Proyectos documentados',
          note: 'Sistemas con capturas, código y resultados que se pueden comprobar.',
        },
        {
          value: 6,
          prefix: '',
          suffix: '',
          label: 'Áreas de trabajo técnico',
          note: 'Sistemas web, móviles, plantas industriales, nube, IA y redes locales.',
        },
        {
          value: 32,
          prefix: '',
          suffix: '',
          label: 'Estados con atención remota',
          note: 'Reuniones presenciales en Morelos y atención en línea en todo México.',
        },
      ],
    },
    pricing: {
      eyebrow: 'Presupuesto',
      heading: 'Cómo podemos trabajar juntos',
      subheading:
        'El software a la medida no tiene precio de catálogo, pero sí alcances claros para que sepas en qué inviertes.',
    },
    cta: {
      eyebrow: 'Contacto directo',
      heading: 'Hablemos de tu proyecto',
      subheading: 'Cuéntanos qué necesitas construir o mejorar en tu empresa',
      description:
        'Revisamos tu caso y te contestamos con una propuesta clara, tiempos estimados y opciones para desarrollarlo.',
      trust: [
        'Respuesta técnica en menos de 24 horas',
        'Acuerdo de confidencialidad (NDA) antes de iniciar',
        'Atención presencial en Morelos y remota en todo México',
      ],
      directLabel: 'O escríbenos directo a',
      name: 'Nombre completo',
      email: 'Correo electrónico',
      budgetLabel: 'Presupuesto estimado',
      typeLabel: 'Tipo de proyecto',
      message: 'Cuéntanos qué problema quieres resolver o qué proyecto tienes en mente',
      terms: 'Acepto los',
      termsLink: 'términos y condiciones',
      and: 'y el',
      privacyLink: 'aviso de privacidad',
      send: 'Enviar por WhatsApp',
      sent: 'Listo, se abrió WhatsApp',
      subject: 'Consulta de proyecto SYNX LAB',
      newContact: 'Nuevo contacto',
      projectTypes: [
        'Landing page, sitio web o tienda en línea',
        'CRM, ERP o punto de venta a la medida',
        'App móvil',
        'Automatización con IA y agentes',
        'Sistemas para planta (monitoreo y sensores)',
        'Nube y tableros de datos',
        'Redes y cámaras en sitio (Morelos)',
        'Pruebas y control de calidad (QA)',
        'Videojuegos desde cero, simuladores 3D o WebAR',
        'Mentoría (tesis, proyecto escolar o personal)',
        'Otro',
      ],
    },
    footer: {
      tagline:
        'Estudio de software para todo tipo de negocio en Jiutepec y Cuernavaca, Morelos.',
      ctaQuestion: '¿Todavía llevas algún proceso en papel o en Excel? Platiquemos.',
      ctaButton: 'Platícanos tu caso',
      copyEmail: 'Copiar correo',
      emailCopied: 'Correo copiado ✓',
      base: 'Estamos en Jiutepec y Cuernavaca, Morelos. Vamos a tu planta en Morelos y trabajamos a distancia con todo México.',
      columns: [
        {
          title: 'Servicios',
          links: [
            { label: 'Servicios a la medida', href: '#solutions' },
            { label: 'Caso real en planta', href: '#showcase' },
            { label: 'Laboratorio 3D', href: '#lab' },
            { label: 'Mentorías', href: '#mentorias' },
          ],
        },
        {
          title: 'Estudio',
          links: [
            { label: 'Proyectos', href: '#projects' },
            { label: 'Cómo trabajamos', href: '#method' },
            { label: 'Presupuesto', href: '#pricing' },
          ],
        },
        {
          title: 'Contacto',
          links: [{ label: 'Cotiza tu proyecto', href: '#contact' }],
        },
      ],
      legal: [
        { label: 'Términos y condiciones', to: '/terminos' },
        { label: 'Aviso de privacidad', to: '/privacidad' },
      ],
      location: 'Morelos, México',
      rights: 'Todos los derechos reservados.',
    },
    whatsappLabel: 'Escríbenos por WhatsApp',
  },
  en: {
    nav: {
      links: [
        { label: 'Services', href: '#solutions' },
        { label: 'Real case', href: '#showcase' },
        { label: 'Projects', href: '#projects' },
        { label: '3D lab', href: '#lab' },
        { label: 'Mentoring', href: '#mentorias' },
        { label: 'Contact', href: '#contact' },
        { label: 'Terms', href: '#terminos', fullLabel: 'Terms and conditions', isTerms: true },
      ],
      termsLabel: 'Terms and conditions',
      cta: 'Get a quote',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      eyebrow: 'Software for every kind of business · Jiutepec and Cuernavaca, Morelos',
      get badge() {
        return this.eyebrow
      },
      headline: 'Custom software to get your business off paper and manual data entry.',
      headlineHighlightFrom: 6,
      subheadline:
        'We build landing pages, websites, point-of-sale systems, CRM, ERP and mobile apps for your shop, school, clinic or factory. We come to your plant in Morelos and work remotely with all of Mexico.',
      ctaPrimary: 'Tell us what you need',
      ctaSecondary: 'See real work',
      ctaWhatsapp: 'Chat on WhatsApp',
      capabilities: [
        { title: 'Websites and landing pages', text: 'Clear pages that present you and bring in messages from customers.' },
        { title: 'Point of sale and inventory', text: 'Take payments, run your counter and know what you have in stock.' },
        { title: 'Custom CRM and ERP', text: 'Customers, orders and reports in one place, built on your rules.' },
        { title: 'Mobile apps', text: 'iOS and Android apps for your team or your customers.' },
      ],
      focus: [
        'Websites and online stores',
        'Point of sale',
        'CRM and ERP',
        'AI automation',
        'Support and networks (Morelos)',
      ],
    },
    showcase: {
      eyebrow: 'Real plant case',
      heading: 'From notebooks and Excel sheets to a live system',
      subheading:
        'How we replaced paper logs and radio calls at Grupo AMDOSA with a platform that responds in seconds and holds up in NOM-059 audits.',
    },
    solutions: {
      eyebrow: 'Services',
      heading: 'What we can build for your company',
      subheading:
        'For shops, clinics, schools, service businesses and factories. Software that follows your business rules and includes only what you will use.',
      cards: [
        {
          id: 'enterprise-systems',
          title: 'CRM, ERP and point of sale',
          description:
            'Systems built around how you actually work. Clients, stock, sales and orders in one place.',
          tags: ['CRM & ERP', 'Point of sale', 'Internal portals'],
        },
        {
          id: 'ai-agents-automation',
          title: 'Automation with AI',
          description:
            'We connect the tools you already use to cut repeated data entry, organize your records and summarize reports with AI agents.',
          tags: ['Automation', 'AI agents', 'Data workflows'],
        },
        {
          id: 'industrial-iot-scada',
          title: 'Production control and NOM-059',
          description:
            'For factories: machine tracking, fault logging with QR codes or barcodes, and electronic logs ready for audits.',
          tags: ['Plant monitoring', 'NOM-059 audit trails', 'Barcode scanning'],
        },
        {
          id: 'cloud-architecture',
          title: 'Cloud and dashboards',
          description:
            'Secure databases and Power BI dashboards. We set it up on Firebase, Google Cloud, AWS or Azure, depending on what your business needs.',
          tags: ['Firebase & GCP', 'AWS & Azure', 'Power BI'],
        },
        {
          id: 'mobile-web-engineering',
          title: 'Landing pages, websites, stores and apps',
          description:
            'Landing pages, websites, online stores and iOS and Android apps that load fast, even with weak signal.',
          tags: ['Landing pages', 'Online stores', 'iOS & Android'],
        },
        {
          id: 'onsite-infrastructure',
          title: 'Networks and equipment on site',
          description:
            'Network cabling, security cameras and local servers. We come on site in Morelos and handle the rest remotely.',
          tags: ['CCTV & IP cameras', 'Structured cabling', 'Morelos on-site'],
        },
        {
          id: 'qa-testing',
          title: 'Testing and quality assurance (QA)',
          description:
            'We check that the system works, handles the load and does not lose data: stress tests, critical transactions, databases and APIs, before every release.',
          tags: ['Load & stress testing', 'SQL & API integrity', 'E2E regression'],
        },
      ],
    },
    projects: {
      eyebrow: 'Projects',
      heading: 'Systems already at work',
      subheading: 'What we have built for plants, shops and schools.',
    },
    method: {
      eyebrow: 'How we work',
      heading: 'A clear process, no surprises',
      subheading:
        'We hand over progress you can test in your browser, and you talk directly with the engineer in charge.',
      steps: [
        {
          number: '01',
          title: 'Discovery and scope',
          description:
            'We look at how your team works today, where things get stuck, and which solution fits the problem best.',
          deliverables: [
            'List of requirements',
            'Diagram of how everything connects',
            'Work plan with dates',
          ],
        },
        {
          number: '02',
          title: 'Data and screen design',
          description:
            'We organize the database, the connections between systems and the screens your operators will use.',
          deliverables: [
            'Database model',
            'Connections between your systems',
            'Clickable screens for you to review',
          ],
        },
        {
          number: '03',
          title: 'Development and testing',
          description:
            'We build in modules and test in a private environment, so you can check each step before it reaches your operation.',
          deliverables: [
            'Documented source code',
            'Functional tests',
            'Live test environment',
          ],
        },
        {
          number: '04',
          title: 'Launch and support',
          description:
            'We install it, train your users, and set up the support we agreed on for any adjustments.',
          deliverables: [
            'Installation in your operation',
            'Technical and user manual',
            'Agreed support plan',
          ],
        },
      ],
    },
    impact: {
      eyebrow: 'What to expect',
      heading: 'Clarity from the first contact',
      subheading:
        'We reply on time, sign a confidentiality agreement before we start, and you can review our projects with real code.',
      stats: [
        {
          value: 24,
          prefix: '< ',
          suffix: ' hrs',
          label: 'Response time',
          note: 'We review your request and reply by the next business day.',
        },
        {
          value: 6,
          prefix: '',
          suffix: '',
          label: 'Documented projects',
          note: 'Systems with screenshots, source code and results you can check.',
        },
        {
          value: 6,
          prefix: '',
          suffix: '',
          label: 'Technical focus areas',
          note: 'Web, mobile, industrial plants, cloud, AI and on-site networking.',
        },
        {
          value: 32,
          prefix: '',
          suffix: '',
          label: 'Mexican states served remotely',
          note: 'In-person meetings in Morelos and remote work across Mexico.',
        },
      ],
    },
    pricing: {
      eyebrow: 'Pricing',
      heading: 'How we can work together',
      subheading:
        'Custom software has no catalog price, but it does have a clear scope, so you know what you are paying for.',
    },
    cta: {
      eyebrow: 'Direct contact',
      heading: "Let's talk about your project",
      subheading: 'Tell us what you want to build or improve in your business',
      description:
        'We review your case and reply with a clear proposal, estimated timelines and options for building it.',
      trust: [
        'Technical response in under 24 hours',
        'NDA available before sharing confidential details',
        'In person in Morelos and remote across Mexico',
      ],
      directLabel: 'Or reach us directly at',
      name: 'Full name',
      email: 'Email address',
      budgetLabel: 'Estimated budget',
      typeLabel: 'Project type',
      message: 'Tell us what problem you want to solve or what project you have in mind',
      terms: 'I agree to the',
      termsLink: 'terms and conditions',
      and: 'and the',
      privacyLink: 'privacy notice',
      send: 'Send via WhatsApp',
      sent: 'Done, WhatsApp opened',
      subject: 'SYNX LAB project inquiry',
      newContact: 'New contact',
      projectTypes: [
        'Landing page, website or online store',
        'Custom CRM, ERP or point of sale',
        'Mobile app',
        'Automation with AI and agents',
        'Plant systems (monitoring and sensors)',
        'Cloud and data dashboards',
        'On-site networks and cameras (Morelos)',
        'Testing and quality assurance (QA)',
        'Video games from scratch, 3D simulators or WebAR',
        'Mentoring (thesis, school or personal project)',
        'Other',
      ],
    },
    footer: {
      tagline:
        'A software studio for every kind of business in Jiutepec and Cuernavaca, Morelos.',
      ctaQuestion: "Still running a process on paper or in Excel? Let's talk.",
      ctaButton: 'Tell us about it',
      copyEmail: 'Copy email',
      emailCopied: 'Email copied ✓',
      base: 'Based in Jiutepec and Cuernavaca, Morelos. We come to your plant in Morelos and work remotely with all of Mexico.',
      columns: [
        {
          title: 'Services',
          links: [
            { label: 'Custom development', href: '#solutions' },
            { label: 'Real plant case', href: '#showcase' },
            { label: '3D lab', href: '#lab' },
            { label: 'Mentoring', href: '#mentorias' },
          ],
        },
        {
          title: 'Studio',
          links: [
            { label: 'Projects', href: '#projects' },
            { label: 'How we work', href: '#method' },
            { label: 'Pricing', href: '#pricing' },
          ],
        },
        {
          title: 'Contact',
          links: [{ label: 'Get a quote', href: '#contact' }],
        },
      ],
      legal: [
        { label: 'Terms and conditions', to: '/terminos' },
        { label: 'Privacy notice', to: '/privacidad' },
      ],
      location: 'Morelos, Mexico',
      rights: 'All rights reserved.',
    },
    whatsappLabel: 'Chat on WhatsApp',
  },
}
