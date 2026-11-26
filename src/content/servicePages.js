export const SERVICE_PAGES = {
  '/servicios/software-a-la-medida': {
    slug: 'software-a-la-medida',
    image: '/images/services/srv-software.webp',
    defaultNeedIndex: 0,
    specialType: 'software-planta',
    es: {
      breadcrumbName: 'Software a la medida y planta',
      eyebrow: 'Software operativo',
      titleStart: 'Sistemas a la medida para ',
      titleHighlight: 'tu empresa o tu planta',
      description:
        'Creamos plataformas web y móviles pensadas para cómo trabaja hoy tu equipo. Cambiamos hojas de papel, chats de WhatsApp y archivos de Excel por un sistema tuyo y auditable. Además, no pagas renta por usuario.',
      ctaPrimary: 'Cotizar este servicio',
      ctaWhatsapp: 'Escribir por WhatsApp',
      whatsappText:
        'Hola SYNX LAB, me interesa cotizar un sistema a la medida para mi empresa o planta.',
      includesEyebrow: 'Qué incluye',
      includesTitle: 'Plataformas hechas para el ritmo real de tu operación',
      includesSubtitle:
        'Cada módulo se adapta a tus áreas, turnos, aprobaciones y equipos en campo.',
      includes: [
        {
          icon: 'Wrench',
          title: 'Órdenes de mantenimiento',
          text: 'Reportes de paro con QR, tiempos de atención y firma en pantalla.',
        },
        {
          icon: 'ClipboardCheck',
          title: 'Calidad y NOM-059',
          text: 'Checklists digitales, trazabilidad por lote y bitácoras para auditoría.',
        },
        {
          icon: 'Users',
          title: 'RRHH y capacitación',
          text: 'Expedientes, exámenes técnicos con cronómetro y control de asistencia.',
        },
        {
          icon: 'Package',
          title: 'Inventarios y punto de venta',
          text: 'Entradas y salidas con código de barras, alertas de mínimo y cortes de caja.',
        },
        {
          icon: 'Printer',
          title: 'Escáneres e impresoras Zebra',
          text: 'Lectores Bluetooth o USB e impresión de etiquetas ZPL desde el navegador.',
        },
        {
          icon: 'BarChart3',
          title: 'Tableros para dirección',
          text: 'Indicadores por línea o sucursal con descarga a Excel y PDF.',
        },
      ],
      hardwareBlock: {
        eyebrow: 'Equipos en campo',
        title: 'Tu sistema conectado con los equipos físicos de tu planta',
        subtitle:
          'Conectamos el software directo con las herramientas que tus operadores ya usan en piso.',
        items: [
          {
            title: 'Lectores 1D, 2D y QR',
            text: 'Escaneo inmediato con pistolas USB, Bluetooth o cámara del celular, directo en el navegador.',
          },
          {
            title: 'Impresoras térmicas Zebra',
            text: 'Impresión automática de etiquetas de lote, tarima y activo fijo desde el sistema.',
          },
          {
            title: 'Tablets y terminales en línea',
            text: 'Pantallas con botones grandes y alto contraste pensadas para operarse con guantes en producción.',
          },
          {
            title: 'Registro de quién hizo qué y cuándo',
            text: 'Historial de usuario, fecha, hora y firma electrónica que te deja la evidencia para auditorías ISO 9001 y NOM-059-SSA1.',
          },
        ],
      },
      steps: [
        {
          number: '01',
          title: 'Levantamiento en piso u oficina',
          description:
            'Vemos cómo registran hoy la información y qué pasos frenan a tu equipo.',
        },
        {
          number: '02',
          title: 'Alcance y precio fijo por escrito',
          description:
            'Definimos módulos, roles, calendario y presupuesto cerrado antes de empezar.',
        },
        {
          number: '03',
          title: 'Prototipo interactivo de pantallas',
          description:
            'Tu equipo prueba el flujo de pantallas antes de escribir el código final.',
        },
        {
          number: '04',
          title: 'Programación y pruebas con equipo',
          description:
            'Construimos la plataforma y probamos lectores QR, impresoras, roles y reportes con tus datos reales.',
        },
        {
          number: '05',
          title: 'Arranque y capacitación grabada',
          description:
            'Ponemos el sistema en marcha y capacitamos a operadores, supervisores y administradores.',
        },
      ],
      costFactors: [
        {
          label: 'Número de roles y módulos:',
          text: 'Cuántas áreas usan el sistema: mantenimiento, almacén, calidad o dirección.',
        },
        {
          label: 'Equipos o ERP a conectar:',
          text: 'Si enlazamos lectores de código, impresoras térmicas o tu ERP actual.',
        },
        {
          label: 'Migración de catálogos:',
          text: 'Si importamos tu historial de máquinas, productos o clientes desde Excel.',
        },
        {
          label: 'Requisitos de auditoría:',
          text: 'Si necesitas formatos controlados y firmas para auditorías ISO 9001 o NOM-059.',
        },
      ],
      faqs: [
        {
          q: '¿Cobran renta mensual por cada usuario que use el sistema?',
          a: 'No. El sistema queda a nombre de tu empresa. Puedes dar de alta todos los usuarios que necesites sin pagar licencias mensuales por persona.',
        },
        {
          q: '¿Los operadores en planta tienen que instalar una app en su celular?',
          a: 'No hace falta. El sistema abre desde el navegador del celular o tablet en cuanto escanean el código QR de la máquina.',
        },
        {
          q: '¿Cuánto tiempo toma hacer un sistema a la medida?',
          a: 'Un primer módulo funcionando (MVP) toma entre 4 y 6 semanas. Las plataformas completas para varias áreas toman de 6 a 10 semanas, con entregas cada semana.',
        },
        {
          q: '¿Puede correr en nuestro servidor local o en la nube?',
          a: 'En cualquiera de los dos. Lo instalamos en la nube (AWS, Google Cloud, Cloudflare o VPS) o dentro de tu red local y cuarto de servidores (SITE).',
        },
        {
          q: '¿Entregan el código fuente y los manuales al terminar?',
          a: 'Sí. Te entregamos el repositorio del código fuente, la base de datos, los accesos del servidor y videos de capacitación.',
        },
      ],
    },
    en: {
      breadcrumbName: 'Custom software and plant systems',
      eyebrow: 'Operational software',
      titleStart: 'Custom systems built for ',
      titleHighlight: 'your business or plant floor',
      description:
        'We build web and mobile platforms around how your team actually works. We replace paper sheets, WhatsApp chats, and loose spreadsheets with an auditable system 100% owned by you. There are no per-user monthly fees.',
      ctaPrimary: 'Quote this service',
      ctaWhatsapp: 'Chat on WhatsApp',
      whatsappText:
        'Hello SYNX LAB, I would like to quote a custom system for my business or plant.',
      includesEyebrow: 'What is included',
      includesTitle: 'Platforms built for the pace of your operation',
      includesSubtitle:
        'Each module fits your departments, shifts, approvals, and shop-floor equipment.',
      includes: [
        {
          icon: 'Wrench',
          title: 'Maintenance work orders',
          text: 'Machine stops via QR scan, response timers, and on-screen sign-off.',
        },
        {
          icon: 'ClipboardCheck',
          title: 'Quality and compliance',
          text: 'Digital checklists, lot traceability, and audit-ready logs.',
        },
        {
          icon: 'Users',
          title: 'HR and training',
          text: 'Staff files, timed technical exams, and attendance control.',
        },
        {
          icon: 'Package',
          title: 'Inventory and point of sale',
          text: 'Barcode in and out, minimum-stock alerts, and cash closeouts.',
        },
        {
          icon: 'Printer',
          title: 'Zebra scanners and printers',
          text: 'Bluetooth or USB scanners and ZPL label printing from the browser.',
        },
        {
          icon: 'BarChart3',
          title: 'Management dashboards',
          text: 'Metrics by line or branch with Excel and PDF export.',
        },
      ],
      hardwareBlock: {
        eyebrow: 'Shop-floor equipment',
        title: 'Your web system connected to equipment on the floor',
        subtitle:
          'We link the software directly to the scanners, printers, and tablets your operators already use.',
        items: [
          {
            title: '1D, 2D, and QR scanners',
            text: 'Fast scanning from USB or Bluetooth guns and phone cameras, right in the browser.',
          },
          {
            title: 'Zebra thermal printers',
            text: 'Automatic printing of batch, pallet, and asset labels straight from the web app.',
          },
          {
            title: 'Line tablets and terminals',
            text: 'High-contrast screens with large buttons designed for gloved operators on the line.',
          },
          {
            title: 'Record of who did what and when',
            text: 'User, timestamp, and e-signature logs (audit trail) that keep evidence ready for ISO 9001 and NOM-059 audits.',
          },
        ],
      },
      steps: [
        {
          number: '01',
          title: 'On-site or remote scoping',
          description:
            'We review how data is logged today and which steps slow your team down.',
        },
        {
          number: '02',
          title: 'Written scope and fixed price',
          description:
            'We define modules, user roles, schedule, and a locked budget before we start.',
        },
        {
          number: '03',
          title: 'Interactive screen prototype',
          description:
            'Your team tests and approves the screen flow before we write final code.',
        },
        {
          number: '04',
          title: 'Coding and hardware testing',
          description:
            'We build the platform and test QR scanners, printers, roles, and reports with your real data.',
        },
        {
          number: '05',
          title: 'Launch and recorded training',
          description:
            'We go live in production and train operators, supervisors, and administrators.',
        },
      ],
      costFactors: [
        {
          label: 'Number of roles and modules:',
          text: 'How many departments use the system: maintenance, warehouse, quality, or management.',
        },
        {
          label: 'Hardware or ERP links:',
          text: 'Whether it connects barcode scanners, thermal printers, or syncs with your ERP.',
        },
        {
          label: 'Catalog migration:',
          text: 'Whether we import historical machines, products, or clients from Excel.',
        },
        {
          label: 'Audit requirements:',
          text: 'Whether you need controlled formats and signatures for ISO 9001 or NOM-059 audits.',
        },
      ],
      faqs: [
        {
          q: 'Do you charge a monthly fee per user?',
          a: 'No. Your company owns 100% of the system. You can add all the users you need without paying monthly per-seat licenses.',
        },
        {
          q: 'Do plant operators need to install an app on their phones?',
          a: 'No. The system opens right in any phone or tablet browser as soon as they scan the machine QR code.',
        },
        {
          q: 'How long does custom software take?',
          a: 'A first working module (MVP) takes 4 to 6 weeks. Full multi-department platforms typically take 6 to 10 weeks with weekly demos.',
        },
        {
          q: 'Can it run on our local server or in the cloud?',
          a: 'Both. We can host it in the cloud (AWS, Google Cloud, Cloudflare, or VPS) or inside your on-site server room (SITE).',
        },
        {
          q: 'Do we get the source code and manuals at the end?',
          a: 'Yes. We hand over the full source code repository, database, server credentials, and recorded training videos.',
        },
      ],
    },
  },

  '/servicios/automatizacion-ia': {
    slug: 'automatizacion-ia',
    image: '/images/services/srv-ia.webp',
    defaultNeedIndex: 1,
    specialType: 'automatizacion-ia',
    es: {
      breadcrumbName: 'Automatización e IA aplicada',
      eyebrow: 'Robots e inteligencia artificial',
      titleStart: 'Automatiza lo repetitivo con ',
      titleHighlight: 'robots e inteligencia artificial',
      description:
        '¿Tu equipo pierde horas bajando tablas del ERP, limpiando Excel o copiando datos de correos y PDFs? Programamos robots en Python y agentes de IA que hacen ese trabajo en segundos y lo probamos con tus datos reales.',
      ctaPrimary: 'Cotizar automatización',
      ctaWhatsapp: 'Escribir por WhatsApp',
      whatsappText:
        'Hola SYNX LAB, me interesa cotizar automatización de procesos o agentes de IA.',
      includesEyebrow: 'Qué incluye',
      includesTitle: 'Quita el trabajo repetitivo sin cambiar tu ERP actual',
      includesSubtitle:
        'Conectamos las herramientas que ya usas para que los datos pasen solos entre áreas.',
      includes: [
        {
          icon: 'Bot',
          title: 'Robots sobre tu ERP',
          text: 'Descargan, cruzan y capturan datos en Intelisis, SAP, Aspel o portales del SAT.',
        },
        {
          icon: 'FileSpreadsheet',
          title: 'Reportes sin Excel',
          text: 'Llegan limpios a tu correo o WhatsApp a las 7:00 AM.',
        },
        {
          icon: 'Cpu',
          title: 'Agente con tus documentos',
          text: 'Responde dudas usando tus manuales, catálogos y listas de precios.',
        },
        {
          icon: 'ScanText',
          title: 'Lectura de PDFs y facturas',
          text: 'Pasa órdenes de compra y facturas XML o PDF directo a tu base de datos.',
        },
        {
          icon: 'Webhook',
          title: 'Conexiones entre sistemas',
          text: 'Unen formularios, WhatsApp, CRM y facturación con APIs para evitar captura doble.',
        },
        {
          icon: 'BellRing',
          title: 'Alertas operativas',
          text: 'Te avisan si un indicador se desvía o se acaba el inventario.',
        },
      ],
      erpBlock: {
        eyebrow: 'Con tu ERP actual',
        title: 'Automatizamos tu ERP sin cambiarlo',
        text: 'Muchas empresas usan un ERP viejo y nadie quiere migrarlo. Nuestro robot entra igual que una persona de tu equipo: abre la pantalla, baja el reporte, cruza los datos y los captura donde toca. Tu ERP sigue tal cual.',
        bullets: [
          'Lo probamos primero en un ambiente de pruebas, con tus datos reales.',
          'Cada corrida deja bitácora y te avisa por correo o WhatsApp si algo falla.',
          'Si el ERP cambia una pantalla, recibimos la alerta y ajustamos el robot.',
        ],
        imageAlt: 'Robot de automatización conectado a un ERP',
      },
      steps: [
        {
          number: '01',
          title: 'Revisión de tu tarea manual',
          description:
            'En 20 minutos nos muestras qué pasos hace hoy tu equipo en Excel, ERP o correo.',
        },
        {
          number: '02',
          title: 'Propuesta y ahorro de tiempo',
          description:
            'Definimos qué se automatiza, cuántas horas ahorra por semana y el precio fijo.',
        },
        {
          number: '03',
          title: 'Programación del robot o agente',
          description:
            'Escribimos el flujo en Python, Playwright o APIs de IA en un entorno de pruebas.',
        },
        {
          number: '04',
          title: 'Pruebas con tus datos reales',
          description:
            'Comparamos lo que saca el robot contra tu operación diaria para ajustar cualquier detalle.',
        },
        {
          number: '05',
          title: 'Ejecución programada y bitácora',
          description:
            'El robot corre solo por horario o evento, con registro de cada corrida y alertas.',
        },
      ],
      costFactors: [
        {
          label: 'Cantidad de sistemas:',
          text: 'Si el robot entra a 1 solo portal o ERP, o si cruza varias fuentes.',
        },
        {
          label: 'Tipo de documentos:',
          text: 'Si lee tablas ordenadas (Excel, CSV, SQL) o documentos variables con IA (PDFs y fotos).',
        },
        {
          label: 'Frecuencia de corrida:',
          text: 'Si corre una vez al día o cada vez que entra una solicitud.',
        },
        {
          label: 'Tablero de consulta:',
          text: 'Si quieres además una pantalla web para ver historiales y bajar reportes.',
        },
      ],
      faqs: [
        {
          q: '¿Qué pasa si mi ERP es viejo y no tiene API moderna?',
          a: 'Se puede automatizar igual. Con Python y Playwright el robot opera la pantalla o la base de datos como lo haría una persona, mucho más rápido y evitando errores de dedo.',
        },
        {
          q: '¿Mis datos confidenciales están seguros si usamos IA?',
          a: 'Sí. Usamos conexiones empresariales privadas donde tus datos no entrenan modelos externos, o modelos aislados bajo acuerdo de confidencialidad (NDA).',
        },
        {
          q: '¿En cuánto tiempo queda lista una automatización?',
          a: 'La mayoría de los robots de reportes, extracción de ERP y flujos de IA quedan operando entre 2 y 4 semanas.',
        },
        {
          q: '¿Tengo que comprar licencias caras como UiPath o Power Automate?',
          a: 'No. Programamos los robots en código propio (Python o Node.js) para que no pagues miles de dólares al año en licencias de automatización (RPA).',
        },
        {
          q: '¿Qué pasa si un portal externo cambia de diseño después?',
          a: 'El sistema nos manda una alerta automática y ajustamos el robot dentro de tu garantía o póliza de soporte.',
        },
      ],
    },
    en: {
      breadcrumbName: 'Process automation and AI',
      eyebrow: 'Bots and artificial intelligence',
      titleStart: 'Automate repetitive work with ',
      titleHighlight: 'bots and artificial intelligence',
      description:
        'Does your team lose hours exporting ERP tables, cleaning Excel sheets, or copying data from emails and PDFs? We build Python bots and AI agents that do that work in seconds, tested against your real data.',
      ctaPrimary: 'Quote automation',
      ctaWhatsapp: 'Chat on WhatsApp',
      whatsappText:
        'Hello SYNX LAB, I would like to quote process automation or AI agents.',
      includesEyebrow: 'What is included',
      includesTitle: 'Cut repetitive manual work without replacing your ERP',
      includesSubtitle:
        'We connect the tools you already use so data moves across departments on its own.',
      includes: [
        {
          icon: 'Bot',
          title: 'Bots on top of your ERP',
          text: 'They download, cross-check, and enter data in Intelisis, SAP, Aspel, or tax portals.',
        },
        {
          icon: 'FileSpreadsheet',
          title: 'Reports without Excel',
          text: 'Delivered ready to your email or WhatsApp at 7:00 AM.',
        },
        {
          icon: 'Cpu',
          title: 'Agent with your documents',
          text: 'Answers questions using your manuals, catalogs, and price lists.',
        },
        {
          icon: 'ScanText',
          title: 'PDF and invoice reading',
          text: 'Moves purchase orders and XML or PDF invoices straight into your database.',
        },
        {
          icon: 'Webhook',
          title: 'Connections between tools',
          text: 'Link forms, WhatsApp, CRM, and billing via APIs to stop double entry.',
        },
        {
          icon: 'BellRing',
          title: 'Operational alerts',
          text: 'They warn you when a KPI drifts or stock runs out.',
        },
      ],
      erpBlock: {
        eyebrow: 'With your current ERP',
        title: 'How we automate your ERP without replacing it',
        text: 'Many companies run an old ERP that nobody wants to migrate. Our bot signs in the way someone on your team would: it opens the screen, downloads the report, cross-checks the data, and enters it where it belongs. Your ERP stays as it is.',
        bullets: [
          'We test it first in a staging environment with your real data.',
          'Every run leaves a log and alerts you by email or WhatsApp if something fails.',
          'If the ERP changes a screen, we get the alert and adjust the bot.',
        ],
        imageAlt: 'Automation bot connected to an ERP',
      },
      steps: [
        {
          number: '01',
          title: 'Reviewing the manual task',
          description:
            'In 20 minutes you show us the exact steps your team does in Excel, your ERP, or email.',
        },
        {
          number: '02',
          title: 'Proposal and time saved',
          description:
            'We define what gets automated, how many hours it saves each week, and the fixed price.',
        },
        {
          number: '03',
          title: 'Building the bot or AI agent',
          description:
            'We write the workflow in Python, Playwright, or AI APIs inside a staging environment.',
        },
        {
          number: '04',
          title: 'Testing with your real data',
          description:
            'We compare the bot output against your daily operation and tune any edge case.',
        },
        {
          number: '05',
          title: 'Scheduled runs and logs',
          description:
            'The bot runs on a schedule or trigger, keeping a log of every run and sending alerts.',
        },
      ],
      costFactors: [
        {
          label: 'Number of systems:',
          text: 'Whether the bot works on 1 portal or ERP, or cross-checks several sources.',
        },
        {
          label: 'Document types:',
          text: 'Whether it reads structured tables (Excel, CSV, SQL) or variable files with AI (PDFs and photos).',
        },
        {
          label: 'Run frequency:',
          text: 'Whether it runs once a day or each time a new request arrives.',
        },
        {
          label: 'Web dashboard:',
          text: 'Whether you also want a web view to check logs and download reports.',
        },
      ],
      faqs: [
        {
          q: 'What if our ERP is old and has no modern API?',
          a: 'We can still automate it. Using Python and Playwright, the bot operates the screen or database like a person would, much faster and avoiding manual typos.',
        },
        {
          q: 'Is our confidential company data safe when using AI?',
          a: 'Yes. We use private enterprise API connections where your data does not train external models, or isolated models under a Non-Disclosure Agreement (NDA).',
        },
        {
          q: 'How long does an automation project take?',
          a: 'Most reporting bots, ERP extractions, and AI flows go live in 2 to 4 weeks.',
        },
        {
          q: 'Do we need expensive licenses like UiPath or Power Automate?',
          a: 'No. We build automations in custom Python or Node.js code you own, so you avoid paying thousands of dollars a year in automation (RPA) licenses.',
        },
        {
          q: 'What happens if an external portal changes its layout later?',
          a: 'The system sends us an automatic alert and we adjust the bot under your warranty or support plan.',
        },
      ],
    },
  },

  '/servicios/desarrollo-web-ecommerce': {
    slug: 'desarrollo-web-ecommerce',
    image: '/images/services/srv-ecommerce.webp',
    defaultNeedIndex: 2,
    specialType: 'ecommerce-web',
    es: {
      breadcrumbName: 'Sitios web y tiendas en línea',
      eyebrow: 'Sitios web y tiendas',
      titleStart: 'Sitios web y tiendas en línea ',
      titleHighlight: 'para vender en México',
      description:
        'Diseñamos y programamos sitios web y tiendas listas para cobrar 24/7 en México. Incluyen tarjeta, SPEI, OXXO, facturación CFDI 4.0, cálculo de envíos y carga rápida en celular.',
      ctaPrimary: 'Cotizar sitio o tienda',
      ctaWhatsapp: 'Escribir por WhatsApp',
      whatsappText:
        'Hola SYNX LAB, me interesa cotizar un sitio web o tienda en línea.',
      includesEyebrow: 'Qué incluye',
      includesTitle: 'Todo listo para recibir clientes y cobrar desde el día uno',
      includesSubtitle:
        'Programamos un sitio ligero y ordenado, pensado para aparecer en Google y facilitar cada compra.',
      includes: [
        {
          icon: 'Globe',
          title: 'Sitio corporativo y landing',
          text: 'Diseño a tu marca, formularios hacia WhatsApp o CRM y carga rápida.',
        },
        {
          icon: 'ShoppingBag',
          title: 'Tienda en línea y portal B2B',
          text: 'Variantes, precios por volumen y un panel sencillo para subir productos.',
        },
        {
          icon: 'CreditCard',
          title: 'Pagos para México',
          text: 'Tarjeta, meses sin intereses, SPEI y efectivo en OXXO.',
        },
        {
          icon: 'Receipt',
          title: 'Facturación CFDI 4.0',
          text: 'Portal para que tus clientes descarguen su XML y PDF.',
        },
        {
          icon: 'Truck',
          title: 'Envíos y guías',
          text: 'Tarifa por código postal y guías con DHL, Estafeta, FedEx y 99minutos.',
        },
        {
          icon: 'SearchCheck',
          title: 'Base técnica para Google',
          text: 'Imágenes WebP, metadatos, mapa del sitio y Schema.org para que Google te lea bien.',
        },
      ],
      ecommerceComparison: {
        eyebrow: 'Comparativa de opciones',
        title: '¿Shopify, WooCommerce o desarrollo a la medida?',
        subtitle:
          'Te ayudamos a elegir e instalar la opción que mejor va con tus ventas y tu operación.',
        columns: [
          'Criterio',
          'Shopify',
          'WooCommerce',
          'A la medida (SYNX LAB)',
        ],
        rows: [
          {
            criterion: 'Renta y comisiones',
            col1: 'Renta mensual en USD y comisión por cada venta',
            col2: 'Sin renta de plataforma, pero requiere plugins de pago',
            col3: 'Pagas el desarrollo y es tuyo, sin renta mensual de plataforma',
          },
          {
            criterion: 'Velocidad en celular',
            col1: 'Buena, depende de las apps que instales',
            col2: 'Suele ponerse lenta al sumar plugins pesados',
            col3: 'Carga en < 1.5s, hecha a la medida',
          },
          {
            criterion: 'Tiempo de entrega',
            col1: '2 a 3 semanas',
            col2: '3 a 5 semanas',
            col3: '4 a 7 semanas',
          },
          {
            criterion: 'Personalización y B2B',
            col1: 'Limitada a lo que deja la plantilla',
            col2: 'Media, depende de plugins de terceros',
            col3: 'Total: precios por mayoreo, cotizadores y reglas propias',
          },
          {
            criterion: 'Conexión con ERP y CFDI 4.0',
            col1: 'Pide apps mensuales extra',
            col2: 'Plugins estándar con soporte variable',
            col3: 'Conexión directa a tu ERP, inventario y proveedor fiscal (PAC) CFDI 4.0',
          },
        ],
      },
      mexicoIntegrations: {
        eyebrow: 'Integraciones para México',
        title: 'Listo para cobrar, enviar y facturar en México',
        items: [
          {
            badge: 'Pagos',
            title: 'Stripe, Mercado Pago, PayPal, SPEI y OXXO',
            text: 'Cobra con Visa, Mastercard y Amex, meses sin intereses, transferencias SPEI y efectivo en OXXO.',
          },
          {
            badge: 'SAT y CFDI 4.0',
            title: 'Timbrado automático de facturas',
            text: 'Valida RFC, régimen fiscal y uso de CFDI según las reglas vigentes del SAT.',
          },
          {
            badge: 'Logística',
            title: 'DHL, Estafeta, FedEx y 99minutos',
            text: 'Genera guías prepagadas desde tu panel y manda el número de rastreo por correo y WhatsApp.',
          },
          {
            badge: 'Inventario',
            title: 'Conexión con tu almacén o punto de venta',
            text: 'Descuenta existencias al momento para no vender agotados entre tu tienda física y tu web.',
          },
        ],
      },
      steps: [
        {
          number: '01',
          title: 'Estructura y catálogo',
          description:
            'Definimos páginas, categorías, pasarela de pago y reglas de envío.',
        },
        {
          number: '02',
          title: 'Diseño para tu marca',
          description:
            'Revisas y apruebas cómo se verá en celular y computadora antes de programar.',
        },
        {
          number: '03',
          title: 'Programación e integraciones',
          description:
            'Armamos el sitio o tienda y conectamos Stripe o Mercado Pago, CFDI 4.0 y paqueterías.',
        },
        {
          number: '04',
          title: 'Carga inicial y base SEO',
          description:
            'Subimos tus primeros productos, afinamos la velocidad y conectamos Google Analytics y Search Console.',
        },
        {
          number: '05',
          title: 'Publicación y capacitación',
          description:
            'Lo publicamos en tu dominio con candado SSL y te enseñamos a manejar pedidos y precios.',
        },
      ],
      costFactors: [
        {
          label: 'Tipo de proyecto:',
          text: 'Si es un sitio informativo B2B o una tienda completa con carrito y pagos.',
        },
        {
          label: 'Tamaño del catálogo:',
          text: 'Cantidad de productos, variantes (tallas, colores, mayoreo) o configuradores.',
        },
        {
          label: 'Facturación y ERP:',
          text: 'Si lleva autofacturación CFDI 4.0 o conexión en vivo con tu inventario.',
        },
        {
          label: 'Fotos, textos y 3D:',
          text: 'Si ya tienes fotos y textos o prefieres que los produzcamos nosotros.',
        },
      ],
      faqs: [
        {
          q: '¿Puedo cambiar precios, fotos y productos sin saber programar?',
          a: 'Sí. Te dejamos un panel sencillo y un video grabado para que tu equipo cambie productos, precios, banners y pedidos en minutos.',
        },
        {
          q: '¿Incluye dominio, certificado SSL y correo empresarial?',
          a: 'Sí. Dejamos listo tu dominio (.com o .com.mx), certificado SSL (candado HTTPS), protección Cloudflare y tus cuentas de correo.',
        },
        {
          q: '¿Cuánto cobra Stripe o Mercado Pago por venta en México?',
          a: 'Solo cobran su comisión bancaria estándar (aprox. 3.5% + IVA) y el dinero cae directo en tu cuenta. SYNX LAB no cobra comisión por venta.',
        },
        {
          q: '¿Mi página aparecerá en Google cuando busquen mis servicios?',
          a: 'Dejamos lista la base técnica que Google pide: etiquetas meta, datos Schema.org, mapa XML, alta en Search Console y carga rápida.',
        },
        {
          q: '¿Pueden rediseñar mi sitio actual sin perder visitas de Google?',
          a: 'Sí. Mapeamos tus URLs actuales y ponemos redirecciones 301 para conservar tu posicionamiento mientras renovamos el diseño y la velocidad.',
        },
      ],
    },
    en: {
      breadcrumbName: 'Websites and online stores',
      eyebrow: 'Websites and stores',
      titleStart: 'Websites and online stores ',
      titleHighlight: 'built to sell in Mexico',
      description:
        'We design and build websites and online stores ready to take payments 24/7 in Mexico. They include cards, SPEI, OXXO, CFDI 4.0 tax invoicing, shipping rates, and fast mobile loading.',
      ctaPrimary: 'Quote website or store',
      ctaWhatsapp: 'Chat on WhatsApp',
      whatsappText:
        'Hello SYNX LAB, I would like to quote a website or online store.',
      includesEyebrow: 'What is included',
      includesTitle: 'Everything ready to bring in clients and take orders from day one',
      includesSubtitle:
        'We build a fast, well-structured site made for Google indexing and smooth checkout.',
      includes: [
        {
          icon: 'Globe',
          title: 'Corporate site and landing pages',
          text: 'Brand-matched design, forms to WhatsApp or CRM, and fast loading.',
        },
        {
          icon: 'ShoppingBag',
          title: 'Online store and B2B portal',
          text: 'Variants, volume pricing, and a simple panel to upload products.',
        },
        {
          icon: 'CreditCard',
          title: 'Payments for Mexico',
          text: 'Cards, interest-free installments, SPEI, and cash at OXXO.',
        },
        {
          icon: 'Receipt',
          title: 'CFDI 4.0 invoicing',
          text: 'A portal where customers download their XML and PDF.',
        },
        {
          icon: 'Truck',
          title: 'Shipping and labels',
          text: 'Zip-code rates and labels with DHL, Estafeta, FedEx, and 99minutos.',
        },
        {
          icon: 'SearchCheck',
          title: 'Technical setup for Google',
          text: 'WebP images, metadata, sitemap, and Schema.org so Google reads your site clearly.',
        },
      ],
      ecommerceComparison: {
        eyebrow: 'Compare options',
        title: 'Shopify, WooCommerce, or custom web development?',
        subtitle:
          'We help you pick and set up the option that best matches your sales volume and workflow.',
        columns: [
          'Criterion',
          'Shopify',
          'WooCommerce',
          'Custom build (SYNX LAB)',
        ],
        rows: [
          {
            criterion: 'Monthly fees and commissions',
            col1: 'Monthly USD fee plus extra fee per sale',
            col2: 'No platform rent, but relies on paid plugins',
            col3: '100% yours, with no monthly platform rent',
          },
          {
            criterion: 'Mobile speed',
            col1: 'Good, depends on installed apps',
            col2: 'Often slows down as heavy plugins pile up',
            col3: 'Loads in < 1.5s, custom built',
          },
          {
            criterion: 'Delivery timeline',
            col1: '2 to 3 weeks',
            col2: '3 to 5 weeks',
            col3: '4 to 7 weeks',
          },
          {
            criterion: 'Customization and B2B',
            col1: 'Limited by the template',
            col2: 'Medium, depends on third-party plugins',
            col3: 'Full control: wholesale tiers, quoters, and custom rules',
          },
          {
            criterion: 'ERP and CFDI 4.0 link',
            col1: 'Needs paid monthly add-on apps',
            col2: 'Standard plugins with mixed support',
            col3: 'Direct link to your ERP, stock, and CFDI 4.0 tax provider (PAC)',
          },
        ],
      },
      mexicoIntegrations: {
        eyebrow: 'Integrations for Mexico',
        title: 'Ready to sell, ship, and invoice in Mexico',
        items: [
          {
            badge: 'Payments',
            title: 'Stripe, Mercado Pago, PayPal, SPEI, and OXXO',
            text: 'Accept Visa, Mastercard, and Amex, interest-free installments, SPEI transfers, and OXXO cash payments.',
          },
          {
            badge: 'SAT and CFDI 4.0',
            title: 'Automated tax invoice stamping',
            text: 'Checks RFC, tax regime, and CFDI usage under current SAT rules.',
          },
          {
            badge: 'Shipping',
            title: 'DHL, Estafeta, FedEx, and 99minutos',
            text: 'Create prepaid labels from your panel and send tracking links by email and WhatsApp.',
          },
          {
            badge: 'Inventory',
            title: 'Sync with your warehouse or POS',
            text: 'Updates stock in real time so you avoid overselling across physical and online stores.',
          },
        ],
      },
      steps: [
        {
          number: '01',
          title: 'Structure and catalog',
          description:
            'We define pages, product categories, payment gateways, and shipping rules.',
        },
        {
          number: '02',
          title: 'Design for your brand',
          description:
            'You review and approve the phone and desktop screens before we write code.',
        },
        {
          number: '03',
          title: 'Coding and integrations',
          description:
            'We build the site or store and connect Stripe or Mercado Pago, CFDI 4.0, and carriers.',
        },
        {
          number: '04',
          title: 'Initial catalog and SEO setup',
          description:
            'We upload your first products, tune loading speed, and set up Analytics and Search Console.',
        },
        {
          number: '05',
          title: 'Launch and training',
          description:
            'We publish on your domain with SSL and show your team how to manage orders and prices.',
        },
      ],
      costFactors: [
        {
          label: 'Project type:',
          text: 'Whether it is a B2B corporate site or a full online store with checkout.',
        },
        {
          label: 'Catalog size:',
          text: 'Number of products, variants (sizes, colors, wholesale tiers), or configurators.',
        },
        {
          label: 'Invoicing and ERP:',
          text: 'Whether it needs automated CFDI 4.0 invoicing or live inventory sync.',
        },
        {
          label: 'Photos, copy, and 3D:',
          text: 'Whether you already have photos and copy or want us to create them.',
        },
      ],
      faqs: [
        {
          q: 'Can I update prices, photos, and products myself without coding?',
          a: 'Yes. You get a simple admin panel and a recorded walkthrough so your team can update products, prices, banners, and orders in minutes.',
        },
        {
          q: 'Does it include domain setup, SSL security, and business email?',
          a: 'Yes. We configure your domain (.com or .com.mx), HTTPS SSL certificate, Cloudflare protection, and corporate email accounts.',
        },
        {
          q: 'Does SYNX LAB charge a commission on my sales?',
          a: 'No. Only the payment processor (Stripe or Mercado Pago) charges its standard banking fee per transaction, and funds go straight to your bank account.',
        },
        {
          q: 'Will my website show up on Google when people search for my services?',
          a: 'We set up the technical foundation Google looks for: meta tags, Schema.org data, XML sitemap, Search Console, and fast mobile loading.',
        },
        {
          q: 'Can you redesign our current site without losing our Google rankings?',
          a: 'Yes. We map your current URLs and set up 301 redirects to keep your search traffic while updating the design and speed.',
        },
      ],
    },
  },

  '/servicios/catalogos-3d-ar': {
    slug: 'catalogos-3d-ar',
    image: '/images/services/srv-3d.webp',
    defaultNeedIndex: 3,
    specialType: 'catalogos-3d',
    es: {
      breadcrumbName: 'Catálogos 3D y realidad aumentada',
      eyebrow: 'Modelado 3D y simuladores',
      titleStart: 'Catálogos 3D interactivos, ',
      titleHighlight: 'realidad aumentada y simuladores',
      description:
        'Tus clientes pueden ver muebles, maquinaria o equipos a tamaño real en su espacio usando la cámara del celular, sin bajar apps. También creamos simuladores 3D de capacitación en Unity y Roblox.',
      ctaPrimary: 'Cotizar proyecto 3D o AR',
      ctaWhatsapp: 'Escribir por WhatsApp',
      whatsappText:
        'Hola SYNX LAB, me interesa cotizar un catálogo 3D, realidad aumentada o simulador.',
      includesEyebrow: 'Qué incluye',
      includesTitle: 'Visualización 3D para vender mejor y capacitar a tu equipo',
      includesSubtitle:
        'Aligeramos cada modelo para que abra rápido en celular, navegador web o motor gráfico.',
      includes: [
        {
          icon: 'Rotate3d',
          title: 'Catálogos con realidad aumentada',
          text: 'El cliente gira el producto y lo ve a tamaño real desde Safari o Chrome.',
        },
        {
          icon: 'Gamepad2',
          title: 'Simuladores en Unity y Roblox',
          text: 'Mecánicas, física y mundos multijugador, con más de 16M de visitas.',
        },
        {
          icon: 'Layers',
          title: 'Modelado 3D desde planos CAD',
          text: 'Convertimos planos y piezas en modelos ligeros con texturas realistas (PBR).',
        },
        {
          icon: 'Smartphone',
          title: 'Funciona en iOS y Android',
          text: 'Archivos USDZ y GLB con compresión ligera (Draco) para abrir rápido con datos móviles.',
        },
        {
          icon: 'Sliders',
          title: 'Configuradores de producto',
          text: 'Cambio de color, material y medidas conectado a tu cotizador.',
        },
        {
          icon: 'Boxes',
          title: 'Renders isométricos',
          text: 'Ilustraciones 3D para explicar maquinaria y procesos en tu web.',
        },
      ],
      steps: [
        {
          number: '01',
          title: 'Planos, fotos o medidas',
          description:
            'Revisamos tus archivos CAD, fotos o medidas reales de cada producto.',
        },
        {
          number: '02',
          title: 'Modelado 3D y aligerado de malla',
          description:
            'Modelamos en Blender a escala exacta en centímetros y limpiamos la malla (retopología) para que pese poco.',
        },
        {
          number: '03',
          title: 'Materiales e iluminación',
          description:
            'Aplicamos metal, madera, vidrio o plástico realista y guardamos las sombras en la textura (horneado de luz) para que abra rápido.',
        },
        {
          number: '04',
          title: 'Integración en web o simulador',
          description:
            'Insertamos el visor 3D y realidad aumentada en tu web, o programamos la física en Unity.',
        },
        {
          number: '05',
          title: 'Pruebas en iPhone y Android',
          description:
            'Revisamos que corra fluido a 60 FPS y a escala real en teléfonos iOS y Android.',
        },
      ],
      costFactors: [
        {
          label: 'Cantidad de piezas 3D:',
          text: 'Cuántos productos lleva el catálogo y qué nivel de detalle tiene cada uno.',
        },
        {
          label: 'Materiales y variantes:',
          text: 'Si cada pieza lleva un acabado fijo o permite cambiar colores y texturas en vivo.',
        },
        {
          label: 'Nivel de interactividad:',
          text: 'Si es un visor web para catálogo o un simulador con física en Unity o Roblox.',
        },
        {
          label: 'Material inicial:',
          text: 'Si ya tienes planos CAD o STEP, o si modelamos desde cero con fotos y medidas.',
        },
      ],
      faqs: [
        {
          q: '¿Mis clientes tienen que bajar una app para ver la realidad aumentada?',
          a: 'No. Usamos realidad aumentada desde el navegador (WebAR en iOS Quick Look y Android Scene Viewer). Solo tocan "Ver en mi espacio" y abre la cámara.',
        },
        {
          q: '¿Los modelos 3D hacen lenta mi página web?',
          a: 'Aligeramos la malla 3D (retopología) y usamos compresión Google Draco. Así cada modelo pesa pocos megabytes y carga solo cuando el visitante lo abre.',
        },
        {
          q: '¿Necesito planos CAD para que modelen mis productos?',
          a: 'No es obligatorio. Si tienes planos CAD los aprovechamos; si no, modelamos con precisión a partir de fotos y las medidas de alto, ancho y fondo.',
        },
        {
          q: '¿Pueden poner el visor 3D en la página o tienda que ya tenemos?',
          a: 'Sí. Lo integramos en tu sitio actual (React, Shopify, WooCommerce o código propio) o armamos el catálogo completo.',
        },
        {
          q: '¿Hacen simuladores de capacitación o mundos en Roblox y Unity?',
          a: 'Sí. Nuestro especialista 3D suma más de 16 millones de visitas en experiencias publicadas en Roblox Studio y desarrolla simuladores técnicos en Unity (C#).',
        },
      ],
    },
    en: {
      breadcrumbName: '3D catalogs and augmented reality',
      eyebrow: '3D modeling and simulators',
      titleStart: 'Interactive 3D catalogs, ',
      titleHighlight: 'augmented reality, and simulators',
      description:
        'Let your buyers see furniture, machinery, or equipment at real size in their own room using their phone camera, with no app to install. We also build interactive 3D training simulators in Unity and Roblox.',
      ctaPrimary: 'Quote 3D or AR project',
      ctaWhatsapp: 'Chat on WhatsApp',
      whatsappText:
        'Hello SYNX LAB, I would like to quote a 3D catalog, augmented reality, or simulator project.',
      includesEyebrow: 'What is included',
      includesTitle: '3D visuals to help you sell and train your team',
      includesSubtitle:
        'We optimize every model so it opens fast on phones, web browsers, or game engines.',
      includes: [
        {
          icon: 'Rotate3d',
          title: 'Augmented reality catalogs',
          text: 'Buyers rotate the product and see it at true scale from Safari or Chrome.',
        },
        {
          icon: 'Gamepad2',
          title: 'Unity and Roblox simulators',
          text: 'Mechanics, physics, and multiplayer worlds, with over 16M visits.',
        },
        {
          icon: 'Layers',
          title: '3D modeling from CAD',
          text: 'Drawings and parts turned into lightweight models with realistic textures (PBR).',
        },
        {
          icon: 'Smartphone',
          title: 'Works on iOS and Android',
          text: 'USDZ and GLB files with light compression (Draco) to load fast on mobile data.',
        },
        {
          icon: 'Sliders',
          title: 'Product configurators',
          text: 'Switch color, material, and dimensions, tied to your quoter.',
        },
        {
          icon: 'Boxes',
          title: 'Isometric renders',
          text: '3D illustrations to explain machinery and processes on your site.',
        },
      ],
      steps: [
        {
          number: '01',
          title: 'Plans, photos, or dimensions',
          description:
            'We review your CAD files, reference photos, and exact measurements for each item.',
        },
        {
          number: '02',
          title: '3D modeling and mesh cleanup',
          description:
            'We model in Blender at exact scale and simplify the 3D mesh (retopology) so files stay light.',
        },
        {
          number: '03',
          title: 'Materials and lighting',
          description:
            'We apply realistic metal, wood, glass, or plastic and bake shadows into textures (light baking) for fast loading.',
        },
        {
          number: '04',
          title: 'Web or simulator integration',
          description:
            'We embed the 3D and AR viewer on your site, or code the simulator physics in Unity.',
        },
        {
          number: '05',
          title: 'Testing on iPhone and Android',
          description:
            'We check smooth 60 FPS performance and accurate scale on iOS and Android phones.',
        },
      ],
      costFactors: [
        {
          label: 'Number of 3D pieces:',
          text: 'Total items in the catalog and how detailed each piece is.',
        },
        {
          label: 'Materials and variants:',
          text: 'Whether each piece has one finish or lets users switch colors and textures live.',
        },
        {
          label: 'Level of interactivity:',
          text: 'Whether it is a browser AR catalog viewer or a full physics simulator in Unity or Roblox.',
        },
        {
          label: 'Starting files:',
          text: 'Whether you already have CAD or STEP files, or we model from photos and dimensions.',
        },
      ],
      faqs: [
        {
          q: 'Do buyers need to download an app to use augmented reality?',
          a: 'No. We use browser-based augmented reality (WebAR with iOS Quick Look and Android Scene Viewer). Users tap "View in your space" and the camera opens.',
        },
        {
          q: 'Will 3D models slow down our website?',
          a: 'We simplify the 3D mesh (retopology) and use Google Draco compression. Each file weighs just a few megabytes and loads only when someone opens it.',
        },
        {
          q: 'Do we need CAD files for you to model our products?',
          a: 'Not required. If you have CAD files we use them; if not, we model accurately from photos and height, width, and depth measurements.',
        },
        {
          q: 'Can you add the 3D viewer to our existing website or store?',
          a: 'Yes. We can add the 3D and AR viewer to your current site (React, Shopify, WooCommerce, or custom code) or build the full catalog.',
        },
        {
          q: 'Do you build training simulators or worlds in Roblox and Unity?',
          a: 'Yes. Our 3D specialist has over 16 million visits across published Roblox Studio experiences and builds technical simulators in Unity (C#).',
        },
      ],
    },
  },

  '/servicios/infraestructura-iso-9001': {
    slug: 'infraestructura-iso-9001',
    image: '/images/services/srv-infra.webp',
    defaultNeedIndex: 4,
    specialType: 'infraestructura-iso',
    es: {
      breadcrumbName: 'Infraestructura TI e ISO 9001',
      eyebrow: 'Redes en planta y normatividad',
      titleStart: 'Redes, cuarto de servidores ',
      titleHighlight: 'y consultoría ISO 9001 / NOM-059',
      description:
        'Si la red en planta se cae o los procesos no están escritos, cualquier software se frena. En sitio ordenamos tu cuarto de servidores (SITE), cableado, cámaras, telefonía IP e impresoras Zebra. También redactamos tus procedimientos de operación (PNOs) para auditorías ISO 9001 y NOM-059-SSA1.',
      ctaPrimary: 'Cotizar redes o consultoría',
      ctaWhatsapp: 'Escribir por WhatsApp',
      whatsappText:
        'Hola SYNX LAB, me interesa cotizar infraestructura TI, redes o consultoría ISO 9001.',
      includesEyebrow: 'Qué incluye',
      includesTitle: 'Red estable en sitio y procesos listos para auditoría',
      includesSubtitle:
        'Unimos el trabajo físico en redes y equipos con la documentación que piden las plantas farmacéuticas y de manufactura.',
      includes: [
        {
          icon: 'Server',
          title: 'Orden de cuarto de servidores',
          text: 'Racks peinados, switches administrables, redes separadas (VLANs), firewall y UPS.',
        },
        {
          icon: 'Network',
          title: 'Cableado y Wi-Fi industrial',
          text: 'Red Cat6 o Cat6A en oficinas y naves para cubrir zonas sin señal.',
        },
        {
          icon: 'ShieldCheck',
          title: 'Procedimientos (PNOs) e ISO 9001',
          text: 'Manuales de operación, diagramas, matrices de riesgo y formatos controlados.',
        },
        {
          icon: 'FileCheck2',
          title: 'NOM-059-SSA1 y validación',
          text: 'Bitácoras auditables y control de cambios en sistemas computarizados.',
        },
        {
          icon: 'PhoneCall',
          title: 'Telefonía IP y cámaras',
          text: 'Conmutadores Grandstream, extensiones entre sucursales y cámaras en tu celular.',
        },
        {
          icon: 'Printer',
          title: 'Impresoras Zebra y escáneres',
          text: 'Calibración de cabezales, lectores 1D y 2D y cámaras de inspección.',
        },
      ],
      infraPillars: {
        eyebrow: 'Trabajo en sitio y en papel',
        title: 'Equipos bien instalados y evidencia lista para auditorías',
        leftTitle: 'Redes y equipo físico en sitio',
        leftItems: [
          'Revisión y orden de racks y cuartos de servidores (SITE)',
          'Separación de redes para oficina, visitas y piso de producción',
          'Telefonía IP Grandstream y enlaces entre plantas',
          'Mantenimiento a impresoras térmicas Zebra, lectores de código y PCs industriales',
        ],
        rightTitle: 'Consultoría ISO 9001:2015 y NOM-059-SSA1',
        rightItems: [
          'Redacción de procedimientos de operación (PNOs) claros que tu personal sí sigue',
          'Paso de formatos en papel a bitácoras electrónicas con folio y firma',
          'Armado de evidencia documental y trazabilidad para auditorías internas y externas',
          'Capacitación al equipo operativo y administrativo sobre el sistema de gestión',
        ],
      },
      steps: [
        {
          number: '01',
          title: 'Visita técnica o revisión documental',
          description:
            'Revisamos el estado de tu cuarto de servidores y red, o el avance de tus manuales y PNOs.',
        },
        {
          number: '02',
          title: 'Plan de trabajo y precio fijo',
          description:
            'Te damos lista de materiales o entregables, calendario por etapas y presupuesto cerrado.',
        },
        {
          number: '03',
          title: 'Trabajo en ventanas planeadas',
          description:
            'Programamos instalaciones y entrevistas en horarios que no frenen tus turnos.',
        },
        {
          number: '04',
          title: 'Pruebas, etiquetado y revisión',
          description:
            'Probamos cada nodo de red, cámara o procedimiento junto con los responsables de área.',
        },
        {
          number: '05',
          title: 'Memoria técnica y entrega',
          description:
            'Entregamos diagrama de red, accesos, procedimientos autorizados y capacitación al equipo.',
        },
      ],
      costFactors: [
        {
          label: 'Tamaño de la planta u oficina:',
          text: 'Metros cuadrados del sitio, cantidad de nodos de red o equipos a atender.',
        },
        {
          label: 'Estado actual de la red:',
          text: 'Si es instalación nueva o si toca ordenar cableado y racks existentes.',
        },
        {
          label: 'Procesos a documentar:',
          text: 'Cuántas áreas, procedimientos (PNOs) y formatos pide tu auditoría ISO o NOM.',
        },
        {
          label: 'Ubicación y horario:',
          text: 'Si trabajamos en horario hábil o en ventanas de fin de semana.',
        },
      ],
      faqs: [
        {
          q: '¿En qué zonas dan servicio presencial de redes e infraestructura?',
          a: 'Vamos en sitio en Morelos: Jiutepec, Cuernavaca y alrededores. Con el resto de México trabajamos a distancia, y la consultoría ISO 9001 puede ser presencial en Morelos o remota.',
        },
        {
          q: '¿Pueden ordenar un cuarto de servidores (SITE) revuelto sin dejar la planta sin internet?',
          a: 'Sí. Programamos el saneamiento y etiquetado en fines de semana o cambios de turno para que el lunes arranques con el rack ordenado y red funcionando.',
        },
        {
          q: '¿Redactan los procedimientos (PNOs) y manuales ISO 9001 desde cero?',
          a: 'Sí. Entrevistamos a los responsables de cada área y redactamos los Procedimientos Normalizados de Operación, diagramas y formatos listos para revisión.',
        },
        {
          q: '¿Dan mantenimiento a impresoras Zebra y lectores de códigos?',
          a: 'Sí. Hacemos limpieza técnica, ajuste o cambio de cabezales y rodillos, calibración de sensores y configuración por red o USB.',
        },
        {
          q: '¿Facturan tanto el servicio como el equipo de red?',
          a: 'Sí. Emitimos factura CFDI 4.0 por ingeniería y consultoría, así como por switches, cableado, cámaras y demás equipo.',
        },
      ],
    },
    en: {
      breadcrumbName: 'IT infrastructure and ISO 9001',
      eyebrow: 'Plant networks and compliance',
      titleStart: 'Networks, server rooms, ',
      titleHighlight: 'and ISO 9001 / NOM-059 consulting',
      description:
        'If your plant network drops or processes live only in memory, software slows down. On site, we organize your server room (SITE), cabling, cameras, IP phones, and Zebra printers. We also write your operating procedures (SOPs) for ISO 9001 and NOM-059-SSA1 audits.',
      ctaPrimary: 'Quote networks or consulting',
      ctaWhatsapp: 'Chat on WhatsApp',
      whatsappText:
        'Hello SYNX LAB, I would like to quote IT infrastructure, networks, or ISO 9001 consulting.',
      includesEyebrow: 'What is included',
      includesTitle: 'Stable on-site networks and audit-ready procedures',
      includesSubtitle:
        'We combine hands-on network and hardware work with the documentation manufacturing and pharma plants require.',
      includes: [
        {
          icon: 'Server',
          title: 'Server room (SITE) cleanup',
          text: 'Tidy racks, managed switches, separate networks (VLANs), firewall, and UPS.',
        },
        {
          icon: 'Network',
          title: 'Cabling and industrial Wi-Fi',
          text: 'Cat6 or Cat6A in offices and warehouses to cover dead zones.',
        },
        {
          icon: 'ShieldCheck',
          title: 'Procedures (SOPs) and ISO 9001',
          text: 'Operating manuals, flowcharts, risk matrices, and controlled forms.',
        },
        {
          icon: 'FileCheck2',
          title: 'NOM-059-SSA1 and validation',
          text: 'Auditable logs and change control for computerized systems.',
        },
        {
          icon: 'PhoneCall',
          title: 'IP phones and cameras',
          text: 'Grandstream PBX, inter-branch extensions, and cameras on your phone.',
        },
        {
          icon: 'Printer',
          title: 'Zebra printers and scanners',
          text: 'Printhead calibration, 1D and 2D scanners, and inspection cameras.',
        },
      ],
      infraPillars: {
        eyebrow: 'On-site work and documentation',
        title: 'Properly installed equipment and clear audit evidence',
        leftTitle: 'Physical networks and equipment on site',
        leftItems: [
          'Inspection and cleanup of server racks and telecom rooms (SITE)',
          'Network separation for office, guests, and production floor',
          'Grandstream IP phones and links between plants',
          'Maintenance for Zebra thermal printers, barcode scanners, and industrial PCs',
        ],
        rightTitle: 'ISO 9001:2015 and NOM-059-SSA1 consulting',
        rightItems: [
          'Writing clear operating procedures (SOPs) your team can actually follow',
          'Moving paper forms into digital logs with numbers and signatures',
          'Putting together documentary evidence and traceability for internal and external audits',
          'Training operational and office staff on the quality management system',
        ],
      },
      steps: [
        {
          number: '01',
          title: 'Site visit or document review',
          description:
            'We check your server room and network, or review the current state of your manuals and SOPs.',
        },
        {
          number: '02',
          title: 'Work plan and fixed quote',
          description:
            'You get a list of materials or deliverables, a phased schedule, and a locked budget.',
        },
        {
          number: '03',
          title: 'Planned maintenance windows',
          description:
            'We schedule installs and interviews around your shifts so production keeps moving.',
        },
        {
          number: '04',
          title: 'Testing, labeling, and review',
          description:
            'We test every network drop, camera, or documented procedure with department leads.',
        },
        {
          number: '05',
          title: 'Technical dossier and handover',
          description:
            'We hand over network diagrams, credentials, approved SOPs, and team training.',
        },
      ],
      costFactors: [
        {
          label: 'Facility size:',
          text: 'Size of your plant or office, number of network drops, or devices covered.',
        },
        {
          label: 'Current network state:',
          text: 'Whether it is a new install or needs reorganizing existing cabling and racks.',
        },
        {
          label: 'Processes to document:',
          text: 'How many departments, procedures (SOPs), and forms your ISO or NOM audit requires.',
        },
        {
          label: 'Location and schedule:',
          text: 'Whether on-site work runs during business hours or weekend windows.',
        },
      ],
      faqs: [
        {
          q: 'Where do you provide on-site network and infrastructure service?',
          a: 'We go on site in Morelos: Jiutepec, Cuernavaca and nearby areas. With the rest of Mexico we work remotely, and ISO 9001 consulting can be on site in Morelos or remote.',
        },
        {
          q: 'Can you clean up a messy server room (SITE) without taking our plant offline?',
          a: 'Yes. We schedule rack cleanup and labeling during weekends or shift changes so your team starts Monday with tidy racks and working internet.',
        },
        {
          q: 'Do you write ISO 9001 procedures (SOPs) and manuals from scratch?',
          a: 'Yes. We interview each process owner and write clear Standard Operating Procedures, flowcharts, and controlled forms ready for review.',
        },
        {
          q: 'Do you service Zebra thermal printers and barcode scanners?',
          a: 'Yes. We handle technical cleaning, printhead and platen replacement, label sensor calibration, and USB or network setup.',
        },
        {
          q: 'Do you issue CFDI 4.0 tax invoices for both service and network hardware?',
          a: 'Yes. We issue CFDI 4.0 invoices for engineering and consulting as well as switches, cabling, cameras, and hardware.',
        },
      ],
    },
  },

  '/servicios/mantenimiento-soporte': {
    slug: 'mantenimiento-soporte',
    image: '/images/services/srv-soporte.webp',
    defaultNeedIndex: 5,
    specialType: 'mantenimiento-soporte',
    es: {
      breadcrumbName: 'Mantenimiento y soporte técnico',
      eyebrow: 'Soporte y continuidad',
      titleStart: 'Mantenimiento, soporte técnico ',
      titleHighlight: 'y capacitación para tu equipo',
      description:
        'Cuidamos tus plataformas web, bases de datos, servidores y equipos en planta para reducir paros y fallas. Incluye mantenimiento preventivo, ajuste de consultas SQL, respaldos automáticos y capacitación, sin contratos forzosos.',
      ctaPrimary: 'Solicitar póliza o soporte',
      ctaWhatsapp: 'Escribir por WhatsApp',
      whatsappText:
        'Hola SYNX LAB, me interesa cotizar mantenimiento, soporte técnico o capacitación.',
      includesEyebrow: 'Qué cuidamos',
      includesTitle: 'Un equipo de ingeniería listo cuando lo necesitas',
      includesSubtitle:
        'Atendemos plataformas hechas por nosotros y sistemas existentes en React, Laravel, PHP, Python o SQL.',
      includes: [
        {
          icon: 'ShieldAlert',
          title: 'Mantenimiento web y nube',
          text: 'Actualizaciones, parches de seguridad, certificados SSL y fallas en producción.',
        },
        {
          icon: 'Database',
          title: 'Bases de datos',
          text: 'Consultas lentas, índices y respaldos diarios fuera del servidor.',
        },
        {
          icon: 'Activity',
          title: 'Diagnóstico de fallas',
          text: 'Buscamos por qué el sistema se cae o se pone lento en horas pico.',
        },
        {
          icon: 'Wrench',
          title: 'Soporte remoto y en sitio',
          text: 'Red, equipos, impresoras térmicas y lectores, en Morelos o a distancia.',
        },
        {
          icon: 'GraduationCap',
          title: 'Capacitación grabada',
          text: 'Manuales cortos y videos para que la rotación no frene tu operación.',
        },
        {
          icon: 'Sparkles',
          title: 'Bolsa de horas',
          text: 'Reportes, validaciones o conexiones nuevas sin abrir otro proyecto.',
        },
      ],
      monitorBlock: {
        eyebrow: 'Antes de que falle',
        title: 'Monitoreo de servidores y bases de datos',
        text: 'Revisamos tus servidores y bases de datos antes de que un fallo llegue a tus usuarios. Medimos espacio en disco, tiempos de respuesta y consultas lentas para avisarte a tiempo.',
        bullets: [
          'Respaldos diarios cifrados fuera del servidor principal, con una prueba de restauración cada mes.',
          'Revisión de consultas lentas, índices y espacio en MySQL, PostgreSQL o SQL Server.',
          'Alertas por correo o WhatsApp si el sitio o sistema deja de responder.',
        ],
        imageAlt: 'Monitoreo de servidores y bases de datos',
      },
      supportModalities: {
        eyebrow: 'Cómo puedes contratarnos',
        title: 'Elige cómo prefieres trabajar con nosotros',
        cards: [
          {
            badge: 'Por evento',
            title: 'Atención puntual de fallas',
            text: 'Para cuando tienes un sistema lento, un fallo urgente en producción, una base saturada o una migración de servidor.',
            bullets: [
              'Diagnóstico rápido del problema',
              'Presupuesto único por la reparación o migración',
              'Reporte de qué lo causó y cómo quedó resuelto',
            ],
          },
          {
            badge: 'Póliza mensual',
            title: 'Soporte mensual y mejoras',
            text: 'Para empresas que buscan revisiones constantes, monitoreo de servidores y horas de ingeniería cada mes.',
            bullets: [
              'Respaldos diarios verificados y monitoreo de disponibilidad',
              'Atención prioritaria directo con ingenieros',
              'Horas cada mes para nuevos módulos o reportes',
            ],
          },
        ],
      },
      steps: [
        {
          number: '01',
          title: 'Revisión del sistema actual',
          description:
            'Inspeccionamos tu servidor, código o base de datos para ubicar riesgos y cuellos de botella.',
        },
        {
          number: '02',
          title: 'Respaldo inicial de seguridad',
          description:
            'Antes de cambiar cualquier línea, guardamos una copia completa de tu código y tu base.',
        },
        {
          number: '03',
          title: 'Corrección y ajuste',
          description:
            'Atendemos errores críticos, afinamos consultas SQL y ordenamos certificados y accesos.',
        },
        {
          number: '04',
          title: 'Monitoreo y revisiones',
          description:
            'Dejamos respaldos automáticos y mantenimiento programado en horarios que no molesten a tus usuarios.',
        },
        {
          number: '05',
          title: 'Reporte mensual y cambios',
          description:
            'Te enviamos un resumen claro del estado del sistema y avanzamos las mejoras que pidas.',
        },
      ],
      costFactors: [
        {
          label: 'Modalidad:',
          text: 'Si es una atención única por evento o una póliza mensual preventiva.',
        },
        {
          label: 'Prioridad y carga:',
          text: 'Tiempo de respuesta que necesitas y cuántos usuarios u operaciones hay al día.',
        },
        {
          label: 'Estado del sistema:',
          text: 'Condición del código actual, versión de base de datos y tipo de servidor.',
        },
        {
          label: 'Horas de mejora:',
          text: 'Cuántas horas al mes quieres dedicar a nuevas funciones o reportes.',
        },
      ],
      faqs: [
        {
          q: '¿Pueden atender un sistema que otro programador dejó a medias?',
          a: 'Sí. Revisamos el código (PHP, Laravel, React, Node.js, Python o MySQL), hacemos un respaldo seguro, documentamos cómo funciona y lo estabilizamos.',
        },
        {
          q: '¿Las pólizas tienen plazo forzoso de 12 meses?',
          a: 'No. Trabajamos mes a mes y puedes cancelar cuando quieras; te quedas mientras el servicio te sirva.',
        },
        {
          q: '¿Qué pasa si un mes no uso todas mis horas de ingeniería?',
          a: 'Las aprovechamos en mantenimiento preventivo, ajuste de base de datos, parches de seguridad o capacitación para gente nueva en tu equipo.',
        },
        {
          q: '¿Cada cuánto respaldan nuestra base de datos?',
          a: 'Programamos respaldos automáticos diarios, o cada pocas horas en operaciones críticas, guardados cifrados fuera del servidor principal.',
        },
        {
          q: '¿Capacitan al personal nuevo cuando entra a nuestra empresa?',
          a: 'Sí. Te entregamos videos grabados por rol y, cuando hace falta, agendamos sesiones en vivo para nuevos supervisores o administradores.',
        },
      ],
    },
    en: {
      breadcrumbName: 'Maintenance and tech support',
      eyebrow: 'Support and continuity',
      titleStart: 'Maintenance, tech support, ',
      titleHighlight: 'and training for your team',
      description:
        'We look after your web platforms, databases, servers, and plant equipment to cut downtime and failures. That includes preventive upkeep, SQL query tuning, automated off-site backups, and practical training, with no long-term contracts.',
      ctaPrimary: 'Request support or retainer',
      ctaWhatsapp: 'Chat on WhatsApp',
      whatsappText:
        'Hello SYNX LAB, I would like to quote maintenance, tech support, or team training.',
      includesEyebrow: 'What we look after',
      includesTitle: 'An engineering team ready when you need it',
      includesSubtitle:
        'We support platforms built by SYNX LAB and existing systems running React, Laravel, PHP, Python, or SQL.',
      includes: [
        {
          icon: 'ShieldAlert',
          title: 'Web and cloud maintenance',
          text: 'Updates, security patches, SSL renewals, and production fixes.',
        },
        {
          icon: 'Database',
          title: 'Databases',
          text: 'Slow queries, indexes, and daily off-server backups.',
        },
        {
          icon: 'Activity',
          title: 'Failure diagnosis',
          text: 'We find why the system crashes or slows down at peak hours.',
        },
        {
          icon: 'Wrench',
          title: 'Remote and on-site support',
          text: 'Network, workstations, thermal printers, and scanners, in Morelos or remote.',
        },
        {
          icon: 'GraduationCap',
          title: 'Recorded training',
          text: 'Quick manuals and videos so staff turnover does not stall operations.',
        },
        {
          icon: 'Sparkles',
          title: 'Hours bank',
          text: 'New reports, checks, or integrations without opening another project.',
        },
      ],
      monitorBlock: {
        eyebrow: 'Before things break',
        title: 'Monitoring for servers and databases',
        text: 'We check your servers and databases before an issue reaches your users. We watch disk space, response times, and slow queries so we can alert you early.',
        bullets: [
          'Encrypted daily backups stored off the main server, plus a test restore every month.',
          'Slow query, index, and storage review on MySQL, PostgreSQL, or SQL Server.',
          'Email or WhatsApp alerts if the site or system stops responding.',
        ],
        imageAlt: 'Server and database monitoring',
      },
      supportModalities: {
        eyebrow: 'How you can work with us',
        title: 'Choose the support format that fits you',
        cards: [
          {
            badge: 'One-time',
            title: 'Targeted incident fixes',
            text: 'For when you have a slow system, an urgent production bug, an overloaded database, or a server migration.',
            bullets: [
              'Fast technical diagnosis of the problem',
              'Single fixed quote for the repair or migration',
              'Report on what caused it and how it was fixed',
            ],
          },
          {
            badge: 'Monthly retainer',
            title: 'Monthly support and improvements',
            text: 'For companies that want regular checkups, server monitoring, and engineering hours every month.',
            bullets: [
              'Verified daily backups and uptime monitoring',
              'Priority response directly from engineers',
              'Monthly hours for new modules or reports',
            ],
          },
        ],
      },
      steps: [
        {
          number: '01',
          title: 'Reviewing your current system',
          description:
            'We inspect your server, code, or database to spot risks and bottlenecks.',
        },
        {
          number: '02',
          title: 'Initial safety backup',
          description:
            'Before changing a single line, we save a full copy of your code and database.',
        },
        {
          number: '03',
          title: 'Fixes and tuning',
          description:
            'We fix critical bugs, tune SQL queries, and organize certificates and credentials.',
        },
        {
          number: '04',
          title: 'Monitoring and scheduled checks',
          description:
            'We set up automated backups and routine checks outside your busy hours.',
        },
        {
          number: '05',
          title: 'Monthly summary and updates',
          description:
            'We send a clear health summary and ship the improvements you request.',
        },
      ],
      costFactors: [
        {
          label: 'Format:',
          text: 'Whether it is a one-time fix or a monthly preventive retainer.',
        },
        {
          label: 'Priority and load:',
          text: 'How fast you need responses and how many daily users or transactions you handle.',
        },
        {
          label: 'System condition:',
          text: 'Current codebase state, database version, and server setup.',
        },
        {
          label: 'Improvement hours:',
          text: 'How many monthly hours you want to spend on new features or reports.',
        },
      ],
      faqs: [
        {
          q: 'Can you support a system another developer left unfinished?',
          a: 'Yes. We review the code (PHP, Laravel, React, Node.js, Python, or MySQL), save a full backup, document how it works, and stabilize it.',
        },
        {
          q: 'Do monthly retainers require a 12-month contract?',
          a: 'No. We work month to month and you can cancel anytime; you stay as long as the service helps your team.',
        },
        {
          q: 'What happens if we do not use all our engineering hours in a month?',
          a: 'We put them into preventive upkeep, database tuning, security updates, or training new team members.',
        },
        {
          q: 'How often do you back up our database?',
          a: 'We schedule automated daily backups, or every few hours for critical operations, stored encrypted off the main server.',
        },
        {
          q: 'Do you train new staff when they join our company?',
          a: 'Yes. You get recorded video guides by role, and we can book live sessions for new supervisors or admins when needed.',
        },
      ],
    },
  },
}
