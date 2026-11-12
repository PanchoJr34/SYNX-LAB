// Photos go in /public/team/<id>.jpg (e.g. '/team/francisco.jpg'); set `photo` to that path.
export const TEAM_MEMBERS = [
  {
    id: 'francisco',
    name: 'Francisco Jimenez Salgado',
    shortName: 'Francisco',
    initials: 'FJ',
    badgeId: 'SNX-001',
    photo: null,
    role: 'Especialista en IA y Transformación Digital',
    education: 'Ingeniero en Tecnologías de la Información (UPEMOR) · Maestría en Innovación Estratégica con IA (UTEL, en curso)',
    bio: 'Desarrollo, despliego y mantengo sistemas web en producción con Python, JavaScript y MySQL. Lo que más me gusta es construir agentes de IA que quitan trabajo repetitivo: extraer datos de un ERP, comparar proveedores o preparar contenido sin que nadie lo capture a mano. Cuando algo falla en una aplicación, un servidor o una base de datos, busco la causa raíz y dejo documentado el cambio.',
    experience: [
      {
        role: 'Especialista en IA y Transformación Digital',
        org: 'Grupo AMDO',
        period: 'Jun 2026 – hoy',
        points: [
          'Extracción automatizada de datos del ERP web hacia reportes diarios con Python, Playwright y pandas, en lugar de captura manual.',
          'Plataformas internas en producción: evaluaciones psicométricas y panel de Recursos Humanos.',
          'CRM de mantenimiento y producción para dar seguimiento a órdenes de trabajo entre áreas.',
        ],
      },
      {
        role: 'Consultor en licitaciones y soporte de infraestructura de TI',
        org: 'CompuColor',
        period: 'Ago 2026 – hoy',
        points: [
          'Soporte y mantenimiento de equipo para clientes del sector público y apoyo técnico en propuestas de licitación.',
        ],
      },
    ],
    projects: [
      { name: 'SICAE', text: 'Sistema web para reportar y dar seguimiento a casos de acoso escolar, con roles y autenticación.' },
      { name: 'Agente de noticias con Gemini', text: 'Busca, filtra y prepara noticias del sector para el sitio web de la empresa.' },
      { name: 'Búsqueda de proveedores', text: 'Scripts en Python que comparan proveedores de maquinaria de soplado e inyección para compras.' },
    ],
    recognition: '1er lugar, Rally Latinoamericano de Innovación ANFEI 2024',
    tags: ['Python', 'Agentes de IA', 'JavaScript / TypeScript', 'React', 'Laravel', 'Node.js', 'MySQL', 'Firebase', 'Docker', 'Cloudflare', 'NOM-059-SSA1'],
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
    role: 'Supervisor de Sistemas · Front-End e Infraestructura',
    education: 'Licenciatura en Informática Administrativa (Universidad Aztlán, en curso) · Certificación DELL Compliance',
    bio: 'Desde 2018 trabajo entre el soporte industrial, la infraestructura y el desarrollo. Hoy conecto el software con lo que pasa en piso: programas de escaneo en planta y embarques, el CRM de mantenimiento y el front-end del nuevo ERP. También documento los procesos de sistemas para ISO 9001 y coordino al equipo que mantiene la red, el SITE y la telefonía.',
    experience: [
      {
        role: 'Encargado / Supervisor de Sistemas',
        org: 'Grupo AMDO',
        period: 'Dic 2023 – hoy',
        points: [
          'Programa de escaneo de tickets en planta y de cajas para embarque.',
          'CRM de tickets de mantenimiento con escaneo de etiquetas de producción, y arquitectura front-end inicial del nuevo ERP.',
          'PNO, manuales y formatos del área de sistemas para la certificación ISO 9001.',
          'Administración del SITE, switches, CCTV y telefonía IP Grandstream; supervisión del personal del área.',
        ],
      },
      {
        role: 'Especialista en Sistemas de Visión',
        org: 'ALUCAPS Mexicana',
        period: '2022 – 2023',
        points: ['Configuración de sistemas de visión para verificar pallets de salida y control métrico diario con máquina de coordenadas.'],
      },
      {
        role: 'Soporte técnico',
        org: 'Bridgestone México',
        period: '2022',
        points: ['Soporte a equipos, escáneres e impresoras térmicas Zebra en líneas de producción; tickets en ServiceNow.'],
      },
      {
        role: 'Encargado de soporte técnico',
        org: 'Internet Móvil (IMO)',
        period: '2020 – 2022',
        points: ['Mantenimiento de equipos RICOH en el Ayuntamiento de Cuernavaca, personal técnico y proveedores.'],
      },
    ],
    tags: ['Front-End ERP / CRM', 'ISO 9001 (PNO)', 'Sistemas de visión', 'Zebra', 'Redes y CCTV', 'Telefonía IP', 'ServiceNow / Intelisis', 'PHP / .NET'],
    links: {},
  },
  {
    id: 'victor',
    name: 'Victor Ochoa Zavala',
    shortName: 'Victor',
    initials: 'VO',
    badgeId: 'SNX-003',
    photo: null,
    role: 'Ingeniería de Software & Arquitectura Web',
    education: 'Ingeniero en Desarrollo de Software',
    bio: 'Diseño y construyo el núcleo técnico de nuestras aplicaciones web y bases de datos, cuidando que las plataformas sean rápidas, seguras y fáciles de mantener a medida que la operación del cliente crece.',
    highlights: [
      'Desarrollo de aplicaciones web a la medida y APIs de integración',
      'Modelado y optimización de bases de datos relacionales',
    ],
    tags: ['Desarrollo Full-Stack', 'Arquitectura de APIs', 'Bases de Datos', 'Aplicaciones Web'],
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
    education: 'Ingeniero en Sistemas Computacionales',
    bio: 'Implemento módulos críticos de software y doy soporte técnico directo a la infraestructura del proyecto, asegurando que el despliegue funcione sin interrupciones en el entorno real del cliente.',
    highlights: [
      'Implementación de sistemas internos y flujos de datos operativos',
      'Soporte técnico, despliegue y continuidad operativa',
    ],
    tags: ['Sistemas Empresariales', 'Desarrollo Web', 'Infraestructura', 'Soporte & Despliegue'],
    links: {
      linkedin:
        'https://www.linkedin.com/in/gabriel-p%C3%A9rez-b%C3%A1rcenas-472307194/',
    },
  },
];
