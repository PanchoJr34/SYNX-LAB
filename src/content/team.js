// Perfiles del equipo técnico de SYNX LAB
// Enfocados en niveles técnicos, arquitectura y capacidades clave.

export const TEAM_MEMBERS = [
  {
    id: 'francisco',
    name: 'Francisco Jimenez Salgado',
    shortName: 'Francisco',
    initials: 'FJ',
    badgeId: 'SNX-001',
    photo: null,
    role: 'Especialista en IA, Automatización y Arquitectura Cloud',
    technicalHeadline:
      'Diseño y despliegue de sistemas de software resilientes, pipelines de automatización con agentes de IA autónomos y plataformas web cloud de alta disponibilidad.',
    specialties: [
      {
        title: 'Agentes de IA & Protocolo MCP',
        description:
          'Construcción de arquitecturas multiagente autónomas con Claude Code, Gemini y Antigravity. Herramientas MCP deterministas, prompts estructurados y flujos sin fricción.',
        badge: 'Orquestación LLM',
      },
      {
        title: 'Automatización Industrial & Extracción de Datos',
        description:
          'Integración directa con ERPs empresariales, scraping headless automatizado con Python y Playwright, y pipelines de datos hacia bases relacionales y dashboards.',
        badge: 'Pipelines & ETL',
      },
      {
        title: 'Arquitectura Cloud & Full-Stack',
        description:
          'Despliegue de aplicaciones web con React, Vite, Node.js y Python. Infraestructura serverless en Cloudflare (Pages, Workers), contenedores Docker y bases de datos MySQL/Firebase.',
        badge: 'Cloud & Edge',
      },
    ],
    tags: [
      'Agentes IA (MCP)',
      'Python',
      'JavaScript / TypeScript',
      'React / Vite',
      'Node.js',
      'Cloudflare Pages / Workers',
      'Docker',
      'MySQL / Firestore',
      'Automatización ERP',
      'Playwright',
    ],
    links: {
      linkedin: 'https://www.linkedin.com/in/francisco-j-214254355/',
      github: 'https://github.com/PanchoJr34',
      cv: 'https://cv-digital-802.pages.dev',
    },
  },
  {
    id: 'david',
    name: 'David Arturo Escobar Vergara',
    shortName: 'David',
    initials: 'DE',
    badgeId: 'SNX-002',
    photo: null,
    role: 'Arquitectura Front-End, Control Operativo & Redes',
    technicalHeadline:
      'Especialista en conectar el software con la realidad operativa del piso de planta. Interfaces de control en tiempo real, escaneo industrial e infraestructura de comunicaciones críticas.',
    specialties: [
      {
        title: 'Interfaces Operativas para Planta',
        description:
          'Desarrollo de front-end para ERPs y CRMs industriales, módulos de control de mantenimiento, trazabilidad de tickets y captura de datos en piso con lectores QR y códigos de barras.',
        badge: 'Front-End Industrial',
      },
      {
        title: 'Infraestructura de Redes & SITE',
        description:
          'Administración física y lógica de centros de cómputo (SITE), switches administrables, topologías LAN/WLAN para entornos de manufactura, CCTV y telefonía IP corporativa.',
        badge: 'Infraestructura Crítica',
      },
      {
        title: 'Sistemas de Visión & Hardware Industrial',
        description:
          'Configuración de sistemas de visión para verificación automática de producto, calibración en línea, integración con impresoras térmicas industriales Zebra y terminales portátiles.',
        badge: 'Hardware & IoT',
      },
    ],
    tags: [
      'Front-End ERP / CRM',
      'Escaneo QR / Barcode',
      'Redes & Switches L2/L3',
      'SITE & Servidores',
      'Sistemas de Visión',
      'Zebra & Termoimpresión',
      'Telefonía IP',
      'Arquitectura de Planta',
    ],
    links: {},
  },
  {
    id: 'victor',
    name: 'Victor Ochoa Zavala',
    shortName: 'Victor',
    initials: 'VO',
    badgeId: 'SNX-003',
    photo: null,
    role: 'Ingeniería de Software & Arquitectura de APIs',
    technicalHeadline:
      'Desarrollo del núcleo backend de aplicaciones web distribuidas. Enfoque riguroso en rendimiento de consultas, modelado relacional, contratos de APIs robustos y alta concurrencia.',
    specialties: [
      {
        title: 'Diseño de APIs REST & Microservicios',
        description:
          'Construcción de contratos de datos seguros, autenticación tokenizada, rate limiting, validación estricta de esquemas y endpoints preparados para alta demanda.',
        badge: 'Backend Core',
      },
      {
        title: 'Modelado y Optimización de Bases de Datos',
        description:
          'Arquitectura relacional en PostgreSQL y MySQL, diseño de esquemas normalizados, optimización de índices y prevención de cuellos de botella en lectura/escritura.',
        badge: 'Database Engineering',
      },
      {
        title: 'Patrones de Software & Seguridad',
        description:
          'Implementación de lógica de negocio desacoplada, arquitectura limpia, manejo seguro de sesiones y auditoría preventiva de vulnerabilidades web.',
        badge: 'Clean Architecture',
      },
    ],
    tags: [
      'Desarrollo Full-Stack',
      'Arquitectura de APIs',
      'PostgreSQL / MySQL',
      'Node.js',
      'Optimización de Queries',
      'Seguridad de APIs',
      'Patrones de Diseño',
    ],
    links: {
      linkedin: 'https://www.linkedin.com/in/victor-ochoa-zavala-4656a6210/',
    },
  },
  {
    id: 'gabriel',
    name: 'Gabriel Pérez Bárcenas',
    shortName: 'Gabriel',
    initials: 'GP',
    badgeId: 'SNX-004',
    photo: null,
    role: 'Ingeniería de Sistemas & Soluciones Empresariales',
    technicalHeadline:
      'Implementación de soluciones de gestión empresarial a la medida, módulos de inventario y continuidad operativa con despliegues web confiables.',
    specialties: [
      {
        title: 'Sistemas de Gestión & Control Administrativo',
        description:
          'Desarrollo de módulos operativos para administración de inventarios, catálogos transaccionales, generación de reportes analíticos y exportaciones estructuradas.',
        badge: 'Sistemas Empresariales',
      },
      {
        title: 'Despliegues Web & Disponibilidad',
        description:
          'Configuración de entornos de producción, gestión de respaldos automatizados, configuración de servidores web y monitoreo preventivo de servicios.',
        badge: 'DevOps & Despliegue',
      },
      {
        title: 'Control de Acceso & Gobernanza de Datos',
        description:
          'Implementación de esquemas de autenticación basados en roles (RBAC), trazabilidad de acciones de usuario y diseño de interfaces funcionales para administración.',
        badge: 'Seguridad & RBAC',
      },
    ],
    tags: [
      'Sistemas Empresariales',
      'Desarrollo Web Full-Stack',
      'PHP / Laravel',
      'JavaScript',
      'Control de Inventarios',
      'MySQL',
      'Monitoreo & Respaldo',
      'RBAC',
    ],
    links: {
      linkedin:
        'https://www.linkedin.com/in/gabriel-p%C3%A9rez-b%C3%A1rcenas-472307194/',
      github: 'https://github.com/GabrielpBSow',
    },
  },
];
