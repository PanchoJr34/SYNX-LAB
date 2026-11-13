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
      cta: 'Iniciar proyecto',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
    },
    hero: {
      eyebrow: 'Ingeniería de software y automatización en Morelos',
      get badge() {
        return this.eyebrow
      },
      headline: 'Digitalizamos la operación de tu empresa. Sin papel ni captura manual.',
      headlineHighlightFrom: 6,
      subheadline:
        'Desarrollamos software a la medida, conectamos tu ERP con agentes de IA y desplegamos infraestructura directamente en piso de planta y oficinas.',
      ctaPrimary: 'Agendar diagnóstico de automatización',
      ctaSecondary: 'Explorar arquitectura y equipo',
      ctaWhatsapp: 'Escribir por WhatsApp',
      capabilities: [
        { title: 'Extracción automatizada ERP', text: 'Pipelines en Python e IA que reemplazan la captura manual.' },
        { title: 'Sistemas web en piso', text: 'CRMs de mantenimiento, órdenes de trabajo y lectura QR/1D/2D.' },
        { title: 'Cumplimiento normativo', text: 'Plataformas y procesos alineados a ISO 9001 y NOM-059-SSA1.' },
        { title: 'Infraestructura física', text: 'Redes industriales, SITE, CCTV y soporte directo en Morelos.' },
      ],
      focus: [
        'Sistemas internos y CRM',
        'Automatización e IA',
        'Plantas industriales y NOM',
        'Cloud y tableros',
        'Soporte en sitio (Morelos)',
      ],
    },
    showcase: {
      eyebrow: 'Caso real en planta',
      heading: 'De hojas de cálculo y papel a un sistema en vivo',
      subheading:
        'Así sustituimos bitácoras en papel y reportes por radio en Grupo AMDOSA por una plataforma que responde en segundos y cumple con la norma NOM-059.',
    },
    solutions: {
      eyebrow: 'Servicios de ingeniería',
      heading: 'Sistemas a la medida para resolver tu operación diaria',
      subheading:
        'Desarrollamos software que se adapta a las reglas de tu negocio, sin rentas por usuario ni funciones que nadie usa.',
      cards: [
        {
          id: 'enterprise-systems',
          title: 'Sistemas y portales a la medida',
          description:
            'Plataformas ERP y CRM diseñadas para tus flujos reales. Administra inventario, órdenes y clientes en un solo lugar sin pagar licencias mensuales por cada usuario.',
          tags: ['ERP y CRM', 'Portales internos', 'Bases de datos'],
        },
        {
          id: 'ai-agents-automation',
          title: 'Automatización y agentes de IA',
          description:
            'Conectamos herramientas existentes para eliminar capturas repetitivas, organizar datos operativos y resumir información con modelos de lenguaje.',
          tags: ['Automatización', 'Agentes de IA', 'Flujos de datos'],
        },
        {
          id: 'industrial-iot-scada',
          title: 'Plataformas industriales y NOM-059',
          description:
            'Monitoreo de maquinaria en piso de producción, registro de fallas por código de barras o QR y bitácoras electrónicas listas para auditorías de calidad.',
          tags: ['Monitoreo en planta', 'Trazabilidad NOM-059', 'Lectores de código'],
        },
        {
          id: 'cloud-architecture',
          title: 'Arquitectura cloud y tableros de datos',
          description:
            'Bases de datos seguras y tableros en Power BI. Integramos infraestructura en Firebase, Google Cloud, AWS o Azure según los requerimientos de tu empresa.',
          tags: ['Firebase y GCP', 'AWS y Azure', 'Power BI'],
        },
        {
          id: 'mobile-web-engineering',
          title: 'Aplicaciones web y móviles',
          description:
            'Sistemas web y aplicaciones móviles para iOS y Android que funcionan rápido en campo, incluso en zonas de planta con poca señal o sin conexión a internet.',
          tags: ['iOS y Android', 'Web con React', 'Modo sin conexión'],
        },
        {
          id: 'onsite-infrastructure',
          title: 'Infraestructura de TI en sitio',
          description:
            'Cableado de red, instalación de cámaras de seguridad y configuración de servidores locales. Servicio técnico presencial disponible únicamente en Morelos.',
          tags: ['CCTV y cámaras IP', 'Cableado estructurado', 'Solo en Morelos'],
        },
        {
          id: 'qa-testing',
          title: 'Testing técnico y aseguramiento de calidad (QA)',
          description:
            'Auditoría funcional, pruebas de carga y estrés, validación de transacciones críticas e integridad de bases de datos y APIs antes de cada despliegue a producción.',
          tags: ['Pruebas de estrés', 'Integridad SQL y APIs', 'Regresión E2E'],
        },
      ],
    },
    projects: {
      eyebrow: 'Casos reales',
      heading: 'Sistemas funcionando en producción',
      subheading:
        'Plataformas operando en fábricas, portales corporativos y proyectos técnicos entregados a clientes reales.',
    },
    method: {
      eyebrow: 'Forma de trabajo',
      heading: 'Un proceso claro y sin sorpresas',
      subheading:
        'Avanzamos con entregas periódicas que puedes probar en tu navegador y comunicación directa con el ingeniero a cargo.',
      steps: [
        {
          number: '01',
          title: 'Diagnóstico y alcance',
          description:
            'Revisamos cómo trabaja tu equipo hoy, qué cuellos de botella existen y definimos la arquitectura técnica que mejor resuelve el problema.',
          deliverables: [
            'Levantamiento de requerimientos',
            'Diagrama de arquitectura',
            'Plan de trabajo con fechas',
          ],
        },
        {
          number: '02',
          title: 'Diseño de base de datos e interfaz',
          description:
            'Organizamos la estructura de la base de datos, las conexiones entre sistemas y las pantallas que usarán los operadores.',
          deliverables: [
            'Modelo de base de datos',
            'Definición de APIs y servicios',
            'Pantallas funcionales para revisión',
          ],
        },
        {
          number: '03',
          title: 'Desarrollo y pruebas',
          description:
            'Programamos el sistema por módulos y realizamos pruebas en un entorno privado para que puedas validar cada avance antes de salir a producción.',
          deliverables: [
            'Código fuente documentado',
            'Pruebas de funcionamiento',
            'Ambiente de pruebas activo',
          ],
        },
        {
          number: '04',
          title: 'Puesta en marcha y soporte',
          description:
            'Instalamos en producción, capacitamos a los usuarios y dejamos soporte técnico acordado para responder ante cualquier ajuste.',
          deliverables: [
            'Despliegue en producción',
            'Manual técnico y de usuario',
            'Póliza de soporte acordada',
          ],
        },
      ],
    },
    impact: {
      eyebrow: 'Compromiso de trabajo',
      heading: 'Claridad desde el primer contacto',
      subheading:
        'Te damos tiempos de respuesta puntuales, acuerdos de confidencialidad antes de iniciar y proyectos verificables con código real.',
      stats: [
        {
          value: 24,
          prefix: '< ',
          suffix: ' h',
          label: 'Tiempo de respuesta técnica',
          note: 'Revisamos tu requerimiento y te contestamos al siguiente día hábil.',
        },
        {
          value: 6,
          prefix: '',
          suffix: '',
          label: 'Proyectos documentados',
          note: 'Sistemas con capturas, código y resultados comprobables.',
        },
        {
          value: 6,
          prefix: '',
          suffix: '',
          label: 'Áreas de trabajo técnico',
          note: 'Sistemas web, móviles, plantas industriales, cloud, IA y redes locales.',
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
      eyebrow: 'Presupuesto y esquemas',
      heading: 'Formas de trabajar según tu proyecto',
      subheading:
        'El desarrollo a la medida no tiene un costo fijo de catálogo, pero sí alcances claros para que sepas en qué inviertes.',
    },
    cta: {
      eyebrow: 'Contacto directo',
      heading: 'Hablemos de tu proyecto',
      subheading: 'Cuéntanos qué necesitas construir o mejorar en tu empresa',
      description:
        'Revisamos tu caso y te contestamos con una propuesta técnica clara, tiempos estimados y opciones de desarrollo.',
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
      termsLink: 'Términos y Condiciones',
      and: 'y el',
      privacyLink: 'Aviso de Privacidad',
      send: 'Enviar por WhatsApp',
      sent: 'Listo, se abrió WhatsApp',
      subject: 'Consulta de proyecto SYNX LAB',
      newContact: 'Nuevo contacto',
      projectTypes: [
        'Sistemas empresariales a la medida (ERP o CRM)',
        'IA y agentes para automatización de procesos',
        'Plataformas industriales (SCADA e IoT)',
        'Arquitectura cloud y tableros de datos',
        'Desarrollo web y aplicaciones móviles',
        'Infraestructura de TI y cámaras en sitio (Morelos)',
        'Testing técnico y aseguramiento de calidad (QA)',
        'Videojuegos desde 0, simuladores 3D o WebAR',
        'Mentoría (tesis, proyecto escolar o personal)',
        'Otro',
      ],
    },
    footer: {
      tagline:
        'Estudio de ingeniería de software, automatización e infraestructura técnica en Morelos, México.',
      ctaQuestion: '¿Listo para eliminar el papel y automatizar la operación de tu planta o empresa?',
      ctaButton: 'Agendar diagnóstico',
      copyEmail: 'Copiar correo',
      emailCopied: 'Correo copiado ✓',
      base: 'Con base en Jiutepec y Cuernavaca, Morelos. Atendemos proyectos en planta y remoto en todo México.',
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
            { label: 'Equipo', href: '#equipo' },
            { label: 'Forma de trabajo', href: '#method' },
            { label: 'Inversión', href: '#pricing' },
          ],
        },
        {
          title: 'Contacto',
          links: [{ label: 'Iniciar proyecto', href: '#contact' }],
        },
      ],
      legal: [
        { label: 'Términos y Condiciones', to: '/terminos' },
        { label: 'Aviso de Privacidad', to: '/privacidad' },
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
        { label: 'Real Case', href: '#showcase' },
        { label: 'Projects', href: '#projects' },
        { label: '3D Lab', href: '#lab' },
        { label: 'Mentoring', href: '#mentorias' },
        { label: 'Contact', href: '#contact' },
        { label: 'Terms', href: '#terminos', fullLabel: 'Terms & Conditions', isTerms: true },
      ],
      termsLabel: 'Terms & Conditions',
      cta: 'Start a project',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      eyebrow: 'Software engineering and automation in Morelos, Mexico',
      get badge() {
        return this.eyebrow
      },
      headline: 'We digitize how your company runs. No paper, no manual data entry.',
      headlineHighlightFrom: 6,
      subheadline:
        'We build custom software, connect your ERP to AI agents, and deploy infrastructure right on the plant floor and in your offices.',
      ctaPrimary: 'Book an automation assessment',
      ctaSecondary: 'Explore architecture and team',
      ctaWhatsapp: 'Chat on WhatsApp',
      capabilities: [
        { title: 'Automated ERP extraction', text: 'Python and AI pipelines that replace manual data entry.' },
        { title: 'Shop-floor web systems', text: 'Maintenance CRMs, work orders and QR/1D/2D scanning.' },
        { title: 'Regulatory compliance', text: 'Platforms and processes aligned with ISO 9001 and NOM-059-SSA1.' },
        { title: 'Physical infrastructure', text: 'Industrial networks, server rooms, CCTV and on-site support in Morelos.' },
      ],
      focus: [
        'Internal tools and CRM',
        'Process automation and AI',
        'Industrial plants and NOM',
        'Cloud and dashboards',
        'On-site IT (Morelos)',
      ],
    },
    showcase: {
      eyebrow: 'Real plant case',
      heading: 'From paper logs and spreadsheets to a live system',
      subheading:
        'How we replaced handwritten logs and radio callouts at Grupo AMDOSA with a responsive platform that tracks maintenance and meets NOM-059 audits.',
    },
    solutions: {
      eyebrow: 'Engineering services',
      heading: 'Tailored systems built around your daily workflow',
      subheading:
        'We build software that fits how your team already works, without per-seat licensing fees or bloated features.',
      cards: [
        {
          id: 'enterprise-systems',
          title: 'Custom enterprise systems',
          description:
            'Tailored ERP and CRM platforms built for your real workflows. Manage stock, purchase orders, and clients in one place without per-seat monthly license fees.',
          tags: ['ERP & CRM', 'Internal portals', 'Databases'],
        },
        {
          id: 'ai-agents-automation',
          title: 'Automation and AI agents',
          description:
            'We connect your existing tools to eliminate manual data entry, organize operational records, and summarize reports using language models.',
          tags: ['Automation', 'AI agents', 'Data workflows'],
        },
        {
          id: 'industrial-iot-scada',
          title: 'Industrial platforms and NOM-059',
          description:
            'Shop floor machinery tracking, barcode and QR fault logging, and electronic records ready for formal quality audits.',
          tags: ['Plant monitoring', 'NOM-059 audit trails', 'Barcode scanning'],
        },
        {
          id: 'cloud-architecture',
          title: 'Cloud architecture and dashboards',
          description:
            'Secure databases and Power BI dashboards. We set up infrastructure on Firebase, Google Cloud, AWS, or Azure depending on your team requirements.',
          tags: ['Firebase & GCP', 'AWS & Azure', 'Power BI'],
        },
        {
          id: 'mobile-web-engineering',
          title: 'Web and mobile applications',
          description:
            'Fast web platforms and mobile apps for iOS and Android designed to work on the go, even in plant zones with poor internet reception.',
          tags: ['iOS & Android', 'React web apps', 'Offline-first'],
        },
        {
          id: 'onsite-infrastructure',
          title: 'On-site IT infrastructure',
          description:
            'Network cabling, security camera installation, and on-premise server setup. Physical on-site service available exclusively in Morelos.',
          tags: ['CCTV & IP cameras', 'Structured cabling', 'Morelos on-site'],
        },
        {
          id: 'qa-testing',
          title: 'Technical testing and quality assurance (QA)',
          description:
            'Functional verification, load and stress testing, critical transaction audits, and database/API integrity checks prior to production release.',
          tags: ['Load & stress testing', 'SQL & API integrity', 'E2E regression'],
        },
      ],
    },
    projects: {
      eyebrow: 'Case studies',
      heading: 'Systems running in production',
      subheading:
        'Software active on factory floors, corporate portals, and delivered technical projects.',
    },
    method: {
      eyebrow: 'How we work',
      heading: 'A clear process with no surprises',
      subheading:
        'We work through weekly milestones you can test in your browser, with direct communication with the lead engineer.',
      steps: [
        {
          number: '01',
          title: 'Discovery and scope',
          description:
            'We review how your team currently works, identify bottlenecks, and plan the architecture that solves the problem cleanly.',
          deliverables: [
            'Requirements breakdown',
            'System architecture plan',
            'Timeline with milestones',
          ],
        },
        {
          number: '02',
          title: 'Database and interface design',
          description:
            'We design the database schema, define API contracts, and draft the screens operators will use daily.',
          deliverables: [
            'Database schema',
            'API and service specifications',
            'Clickable interface previews',
          ],
        },
        {
          number: '03',
          title: 'Development and testing',
          description:
            'We build in modular stages and test in a private staging environment so you can verify each feature before launch.',
          deliverables: [
            'Documented source code',
            'Functional verification tests',
            'Live staging environment',
          ],
        },
        {
          number: '04',
          title: 'Deployment and support',
          description:
            'We launch the system, train your staff, and provide agreed ongoing technical support for adjustments.',
          deliverables: [
            'Production release',
            'Handover documentation',
            'Support agreement',
          ],
        },
      ],
    },
    impact: {
      eyebrow: 'Our commitment',
      heading: 'Clarity from day one',
      subheading:
        'We provide prompt response times, non-disclosure agreements before reviewing sensitive details, and verifiable systems with real code.',
      stats: [
        {
          value: 24,
          prefix: '< ',
          suffix: ' hrs',
          label: 'Technical response time',
          note: 'We review your request and reply by the next business day.',
        },
        {
          value: 6,
          prefix: '',
          suffix: '',
          label: 'Documented projects',
          note: 'Systems with screenshots, source code, and verified workflows.',
        },
        {
          value: 6,
          prefix: '',
          suffix: '',
          label: 'Technical focus areas',
          note: 'Web, mobile, industrial platforms, cloud, AI, and on-site networking.',
        },
        {
          value: 32,
          prefix: '',
          suffix: '',
          label: 'Mexican states served remotely',
          note: 'In-person meetings in Morelos and remote delivery across Mexico.',
        },
      ],
    },
    pricing: {
      eyebrow: 'Pricing models',
      heading: 'Engagement models for your project',
      subheading:
        'Custom software does not come with an off-the-shelf price tag, but we define milestones so you know exactly what you pay for.',
    },
    cta: {
      eyebrow: 'Direct contact',
      heading: "Let's discuss your project",
      subheading: 'Tell us what you want to build or improve in your business',
      description:
        'We will review your requirements and provide a clear technical proposal, estimated timelines, and development options.',
      trust: [
        'Technical response in under 24 hours',
        'NDA available before sharing confidential details',
        'In-person in Morelos and remote across Mexico',
      ],
      directLabel: 'Or reach us directly at',
      name: 'Full name',
      email: 'Email address',
      budgetLabel: 'Estimated budget',
      typeLabel: 'Project type',
      message: 'Tell us what problem you want to solve or what project you have in mind',
      terms: 'I agree to the',
      termsLink: 'Terms and Conditions',
      and: 'and the',
      privacyLink: 'Privacy Notice',
      send: 'Send via WhatsApp',
      sent: 'Done, WhatsApp opened',
      subject: 'SYNX LAB project inquiry',
      newContact: 'New contact',
      projectTypes: [
        'Custom enterprise systems (ERP or CRM)',
        'AI agents and process automation',
        'Industrial platforms (SCADA & IoT)',
        'Cloud architecture and data dashboards',
        'Web development and mobile applications',
        'On-site IT infrastructure and CCTV (Morelos)',
        'Technical testing and quality assurance (QA)',
        'Video games from scratch, 3D simulators or WebAR',
        'Mentoring (thesis, school or personal project)',
        'Other',
      ],
    },
    footer: {
      tagline:
        'Software engineering studio, workflow automation, and technical infrastructure in Morelos, Mexico.',
      ctaQuestion: 'Ready to eliminate paper and automate your plant or company operations?',
      ctaButton: 'Book an assessment',
      copyEmail: 'Copy email',
      emailCopied: 'Email copied ✓',
      base: 'Based in Jiutepec and Cuernavaca, Morelos. We take on on-site and remote projects across Mexico.',
      columns: [
        {
          title: 'Services',
          links: [
            { label: 'Custom development', href: '#solutions' },
            { label: 'Real plant case', href: '#showcase' },
            { label: '3D Lab', href: '#lab' },
            { label: 'Mentoring', href: '#mentorias' },
          ],
        },
        {
          title: 'Studio',
          links: [
            { label: 'Projects', href: '#projects' },
            { label: 'Team', href: '#equipo' },
            { label: 'How we work', href: '#method' },
            { label: 'Investment', href: '#pricing' },
          ],
        },
        {
          title: 'Contact',
          links: [{ label: 'Start a project', href: '#contact' }],
        },
      ],
      legal: [
        { label: 'Terms and Conditions', to: '/terminos' },
        { label: 'Privacy Notice', to: '/privacidad' },
      ],
      location: 'Morelos, Mexico',
      rights: 'All rights reserved.',
    },
    whatsappLabel: 'Chat on WhatsApp',
  },
}
