export const SERVICE_PAGES = {
  '/servicios/software-a-la-medida': {
    slug: 'software-a-la-medida',
    image: '/images/services/srv-software.webp',
    defaultNeedIndex: 0,
    specialType: 'software-planta',
    es: {
      breadcrumbName: 'Software a la Medida y Planta',
      eyebrow: 'DESARROLLO DE SOFTWARE OPERATIVO',
      titleStart: 'Software a la Medida y ',
      titleHighlight: 'Sistemas en Piso de Planta',
      description:
        'Desarrollamos plataformas web y móviles diseñadas alrededor de cómo opera realmente tu empresa o fábrica. Reemplazamos las hojas de papel, grupos de WhatsApp y archivos de Excel sueltos por sistemas rápidos, auditables y tuyos, sin rentas por usuario.',
      ctaPrimary: 'Cotizar este servicio',
      ctaWhatsapp: 'Escribir por WhatsApp',
      whatsappText:
        'Hola SYNX LAB, me interesa cotizar un Sistema Web a la Medida / Sistema en Planta.',
      includesEyebrow: 'QUÉ DESARROLLAMOS',
      includesTitle: 'Plataformas hechas para el ritmo real de tu operación',
      includesSubtitle:
        'Cada módulo se construye a la medida de tus áreas, turnos, aprobaciones y equipos físicos.',
      includes: [
        {
          icon: 'Wrench',
          title: 'Órdenes de mantenimiento',
          text: 'Paros de máquina con QR, tiempos de atención y firma en pantalla.',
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
          text: 'Entradas y salidas por código de barras, stock mínimo y cortes de caja.',
        },
        {
          icon: 'Printer',
          title: 'Escáneres e impresoras Zebra',
          text: 'Lectores Bluetooth o USB e impresión de etiquetas ZPL desde el navegador.',
        },
        {
          icon: 'BarChart3',
          title: 'Tableros para dirección',
          text: 'Métricas por línea o sucursal con exportación a Excel y PDF.',
        },
      ],
      hardwareBlock: {
        eyebrow: 'CONEXIÓN CON FIERROS EN CAMPO',
        title: 'Tu sistema web conectado con los equipos físicos de tu planta',
        subtitle:
          'No nos quedamos solo en la pantalla: integramos el software con el hardware que usan tus operadores en piso.',
        items: [
          {
            title: 'Lectores 1D / 2D y QR',
            text: 'Escaneo instantáneo desde pistolas láser USB/Bluetooth o cámaras de celulares sin instalar apps nativas.',
          },
          {
            title: 'Impresoras Térmicas Zebra',
            text: 'Generación e impresión automática de etiquetas de lote, tarima y activo fijo desde el sistema.',
          },
          {
            title: 'Tablets y Terminales en Línea',
            text: 'Interfaces con botones grandes de alto contraste pensadas para usarse con guantes en piso de producción.',
          },
          {
            title: 'Pistas de Auditoría (Audit Trail)',
            text: 'Registro inalterable de usuario, fecha, hora y firma electrónica para cumplir ISO 9001 y NOM-059-SSA1.',
          },
        ],
      },
      steps: [
        {
          number: '01',
          title: 'Levantamiento en piso u oficina',
          description:
            'Vemos cómo registran hoy la información y qué cuellos de botella frenan a tu equipo.',
        },
        {
          number: '02',
          title: 'Alcance y precio fijo por escrito',
          description:
            'Definimos módulos, roles de usuario, calendario y presupuesto cerrado sin sorpresas.',
        },
        {
          number: '03',
          title: 'Prototipo interactivo de pantallas',
          description:
            'Pruebas el flujo de pantallas con tu equipo antes de escribir código definitivo.',
        },
        {
          number: '04',
          title: 'Programación y pruebas con hardware',
          description:
            'Construimos la plataforma y validamos lectores QR, impresoras, roles y reportes.',
        },
        {
          number: '05',
          title: 'Despliegue y capacitación grabada',
          description:
            'Ponemos el sistema en marcha y capacitamos a operadores, supervisores y administradores.',
        },
      ],
      costFactors: [
        {
          label: 'Número de roles y módulos:',
          text: 'Cuántas áreas (mantenimiento, almacén, calidad, dirección) interactúan en el sistema.',
        },
        {
          label: 'Hardware o ERP a conectar:',
          text: 'Si requiere enlazar lectores de código, impresoras térmicas o sincronizar con tu ERP.',
        },
        {
          label: 'Migración de catálogos:',
          text: 'Si importamos tu historial de máquinas, productos o clientes desde hojas de Excel.',
        },
        {
          label: 'Validación normativa:',
          text: 'Si requiere formatos controlados y firmas para auditorías ISO 9001 o NOM-059.',
        },
      ],
      faqs: [
        {
          q: '¿Cobran renta mensual por cada usuario que use el sistema?',
          a: 'No. A diferencia de los SaaS comerciales que te cobran en dólares por cada empleado, el sistema que desarrollamos es propiedad de tu empresa y puedes dar de alta usuarios ilimitados sin pagar licencias.',
        },
        {
          q: '¿Los operadores en planta necesitan instalar alguna app en su celular?',
          a: 'No es necesario. Nuestras plataformas funcionan como Web App progresiva desde cualquier navegador móvil o tablet al escanear el código QR de la máquina.',
        },
        {
          q: '¿Cuánto tiempo toma desarrollar un sistema a la medida?',
          a: 'Un primer módulo operativo (MVP funcional) toma entre 4 y 6 semanas. Plataformas completas multi-área toman típicamente de 6 a 10 semanas con entregas semanales.',
        },
        {
          q: '¿Puede funcionar en nuestro propio servidor local o en la nube?',
          a: 'Ambos. Podemos desplegarlo en la nube (AWS, Google Cloud, Cloudflare, VPS) con acceso seguro desde cualquier lugar, o dentro de tu red local/SITE en planta.',
        },
        {
          q: '¿Entregan el código fuente y manuales al terminar?',
          a: 'Sí. Al concluir entregamos el repositorio completo de código fuente, base de datos, credenciales de servidor y videos de capacitación.',
        },
      ],
    },
    en: {
      breadcrumbName: 'Custom Software & Plant Systems',
      eyebrow: 'OPERATIONAL SOFTWARE ENGINEERING',
      titleStart: 'Custom Software & ',
      titleHighlight: 'Shop-Floor Systems',
      description:
        'We build web and mobile platforms tailored to how your company or factory actually runs. We replace paper sheets, WhatsApp groups, and scattered spreadsheets with fast, auditable systems 100% owned by you—with zero per-seat fees.',
      ctaPrimary: 'Quote this service',
      ctaWhatsapp: 'Chat on WhatsApp',
      whatsappText:
        'Hello SYNX LAB, I would like to quote a Custom Web System / Plant System.',
      includesEyebrow: 'WHAT WE BUILD',
      includesTitle: 'Platforms engineered for the pace of your operation',
      includesSubtitle:
        'Every module is tailored around your departments, shifts, approvals, and physical hardware.',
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
        eyebrow: 'SHOP-FLOOR HARDWARE INTEGRATION',
        title: 'Your web platform connected to physical plant equipment',
        subtitle:
          'We go beyond the screen: we integrate your software with the hardware operators use on the floor.',
        items: [
          {
            title: '1D / 2D & QR Scanners',
            text: 'Instant scanning from USB/Bluetooth laser guns or phone cameras with zero native app installs.',
          },
          {
            title: 'Zebra Thermal Printers',
            text: 'Automated generation and printing of batch, pallet, and asset labels right from the web app.',
          },
          {
            title: 'Line Tablets & Terminals',
            text: 'High-contrast interfaces with large touch targets designed for gloved operators on the floor.',
          },
          {
            title: 'Full Audit Trail',
            text: 'Tamper-evident user, timestamp, and e-signature logs to satisfy ISO 9001 and NOM-059 audits.',
          },
        ],
      },
      steps: [
        {
          number: '01',
          title: 'On-site or remote scoping',
          description:
            'We review how data is logged today and which bottlenecks slow your team down.',
        },
        {
          number: '02',
          title: 'Written scope & fixed price',
          description:
            'We define modules, user roles, schedule, and a locked budget with no surprises.',
        },
        {
          number: '03',
          title: 'Interactive screen prototype',
          description:
            'You test and approve the screen flow with your team before production coding.',
        },
        {
          number: '04',
          title: 'Coding & hardware testing',
          description:
            'We build the platform and validate QR scanners, printers, permissions, and reports.',
        },
        {
          number: '05',
          title: 'Launch & recorded training',
          description:
            'We go live in production and train operators, supervisors, and administrators.',
        },
      ],
      costFactors: [
        {
          label: 'Number of roles & modules:',
          text: 'How many departments (maintenance, warehouse, quality, management) use the system.',
        },
        {
          label: 'Hardware or ERP links:',
          text: 'Whether it connects barcode scanners, thermal printers, or syncs with your ERP.',
        },
        {
          label: 'Catalog migration:',
          text: 'Whether we clean and import historical machines, SKUs, or clients from Excel.',
        },
        {
          label: 'Regulatory validation:',
          text: 'Whether it requires controlled formats and signatures for ISO 9001 or NOM-059.',
        },
      ],
      faqs: [
        {
          q: 'Do you charge a monthly fee per user?',
          a: 'No. Unlike commercial SaaS tools that charge per seat every month, the system we build is 100% owned by your company with unlimited users and zero license fees.',
        },
        {
          q: 'Do plant operators need to install an app on their phones?',
          a: 'No. Our systems run directly in any mobile or tablet browser as a fast web app when scanning the machine QR code.',
        },
        {
          q: 'How long does custom software development take?',
          a: 'An initial operational module takes 4 to 6 weeks. Full multi-department platforms typically take 6 to 10 weeks with weekly testable milestones.',
        },
        {
          q: 'Can it run on our local server or in the cloud?',
          a: 'Both. We can deploy on cloud infrastructure (AWS, Google Cloud, Cloudflare, VPS) or on your on-premise plant server room (SITE).',
        },
        {
          q: 'Do we get the source code and documentation at the end?',
          a: 'Yes. We hand over the full source code repository, database, server credentials, and recorded training sessions.',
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
      breadcrumbName: 'Automatización e IA Aplicada',
      eyebrow: 'AUTOMATIZACIÓN DE PROCESOS E IA',
      titleStart: 'Automatización de Procesos e ',
      titleHighlight: 'Inteligencia Artificial Aplicada',
      description:
        'Si tu equipo pierde horas todos los días descargando tablas de tu ERP, limpiando hojas de Excel o copiando datos de correos y PDFs a mano, programamos robots en Python y agentes de IA que hacen ese trabajo en segundos sin errores.',
      ctaPrimary: 'Cotizar automatización',
      ctaWhatsapp: 'Escribir por WhatsApp',
      whatsappText:
        'Hola SYNX LAB, me interesa cotizar Automatización de Procesos / Agentes de IA.',
      includesEyebrow: 'SOLUCIONES DE IA Y PYTHON',
      includesTitle: 'Elimina las tareas repetitivas sin cambiar tu ERP actual',
      includesSubtitle:
        'Conectamos lo que ya usas hoy para que la información fluya sola entre departamentos.',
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
          text: 'Responde dudas con tus manuales, catálogos y listas de precios.',
        },
        {
          icon: 'ScanText',
          title: 'Lectura de PDFs y facturas',
          text: 'Pasa órdenes de compra y facturas XML o PDF directo a tu base de datos.',
        },
        {
          icon: 'Webhook',
          title: 'APIs y webhooks',
          text: 'Conectan formularios, WhatsApp, CRM y facturación sin captura doble.',
        },
        {
          icon: 'BellRing',
          title: 'Alertas operativas',
          text: 'Te avisan si un indicador se desvía o se acaba el inventario.',
        },
      ],
      erpBlock: {
        eyebrow: 'SIN CAMBIAR TU SISTEMA ACTUAL',
        title: 'Cómo automatizamos tu ERP sin cambiar tu sistema actual',
        text: 'Muchas empresas siguen en un ERP viejo y nadie quiere migrarlo. No hace falta. Nuestro robot entra al sistema como lo haría una persona de tu equipo: abre la pantalla, descarga el reporte, cruza los datos y los captura donde toca. Tu ERP no se toca ni se reinstala.',
        bullets: [
          'Lo probamos primero en un ambiente de pruebas, con tus datos reales.',
          'Cada corrida deja una bitácora y te avisa por correo o WhatsApp si algo falla.',
          'Si el ERP cambia una pantalla, nos llega la alerta y ajustamos el robot.',
        ],
        imageAlt: 'Robot de automatización conectado a un ERP',
      },
      steps: [
        {
          number: '01',
          title: 'Mapeo de la tarea manual',
          description:
            'Nos muestras en 20 minutos qué pasos hace hoy tu equipo en Excel, ERP o correo.',
        },
        {
          number: '02',
          title: 'Propuesta y retorno de tiempo',
          description:
            'Definimos qué se automatiza, cuántas horas ahorra por semana y el costo cerrado.',
        },
        {
          number: '03',
          title: 'Construcción del bot o agente IA',
          description:
            'Programamos el flujo en Python/Playwright o APIs de IA en un entorno de pruebas seguro.',
        },
        {
          number: '04',
          title: 'Validación con datos reales',
          description:
            'Comparamos los resultados automáticos contra tu operación real para confirmar que no hay diferencias.',
        },
        {
          number: '05',
          title: 'Ejecución programada y monitoreo',
          description:
            'El robot queda corriendo solo por horario o evento, con bitácora y alertas de éxito.',
        },
      ],
      costFactors: [
        {
          label: 'Cantidad de sistemas involucrados:',
          text: 'Si el robot interactúa con 1 solo portal/ERP o cruza información de varias fuentes.',
        },
        {
          label: 'Tipo de documentos:',
          text: 'Si procesa tablas estructuradas (Excel/CSV/SQL) o documentos variables con IA (PDFs/fotos).',
        },
        {
          label: 'Frecuencia de ejecución:',
          text: 'Si corre una vez al día por lote o en tiempo real cada vez que entra una solicitud.',
        },
        {
          label: 'Tablero de control:',
          text: 'Si requiere una interfaz web adicional para consultar historiales y descargar reportes.',
        },
      ],
      faqs: [
        {
          q: '¿Qué pasa si mi ERP es antiguo y no tiene API moderna?',
          a: 'No hay problema. Con Python y Playwright programamos agentes que operan la interfaz o base de datos igual que un usuario humano, pero a velocidad máquina y sin errores de dedo.',
        },
        {
          q: '¿La información confidencial de mi empresa está segura al usar IA?',
          a: 'Sí. Configuramos conexiones empresariales privadas (API empresarial con cero entrenamiento sobre tus datos) o modelos aislados bajo convenio de confidencialidad (NDA).',
        },
        {
          q: '¿En cuánto tiempo queda lista una automatización?',
          a: 'La mayoría de los robots de reportes, extracción de ERP y flujos de IA quedan funcionando en producción entre 2 y 4 semanas.',
        },
        {
          q: '¿Necesito comprar licencias caras como UiPath o Power Automate?',
          a: 'No. Desarrollamos las automatizaciones en código propio (Python / Node.js) para que no tengas que pagar miles de dólares anuales en licencias de RPA.',
        },
        {
          q: '¿Qué ocurre si el portal externo o formato cambia en el futuro?',
          a: 'El sistema envía una alerta automática a ingeniería y lo ajustamos rápidamente dentro de tu garantía o póliza de soporte.',
        },
      ],
    },
    en: {
      breadcrumbName: 'Process Automation & AI',
      eyebrow: 'PROCESS AUTOMATION & APPLIED AI',
      titleStart: 'Process Automation & ',
      titleHighlight: 'Applied Artificial Intelligence',
      description:
        'If your team loses hours every day exporting tables from your ERP, cleaning spreadsheets, or copying data from emails and PDFs by hand, we build Python bots and AI agents that complete that work in seconds with zero typos.',
      ctaPrimary: 'Quote automation',
      ctaWhatsapp: 'Chat on WhatsApp',
      whatsappText:
        'Hello SYNX LAB, I would like to quote Process Automation / AI Agents.',
      includesEyebrow: 'AI & PYTHON SOLUTIONS',
      includesTitle: 'Eliminate repetitive manual work without replacing your ERP',
      includesSubtitle:
        'We connect the tools you already run today so data flows automatically across departments.',
      includes: [
        {
          icon: 'Bot',
          title: 'Bots on top of your ERP',
          text: 'They download, cross-check, and enter data in Intelisis, SAP, Aspel, or tax portals.',
        },
        {
          icon: 'FileSpreadsheet',
          title: 'Reports without Excel',
          text: 'Delivered clean to your email or WhatsApp at 7:00 AM.',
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
          title: 'APIs and webhooks',
          text: 'Connect forms, WhatsApp, CRM, and billing with no double entry.',
        },
        {
          icon: 'BellRing',
          title: 'Operational alerts',
          text: 'They warn you when a KPI drifts or stock runs out.',
        },
      ],
      erpBlock: {
        eyebrow: 'WITHOUT REPLACING YOUR CURRENT SYSTEM',
        title: 'How we automate your ERP without replacing it',
        text: 'Many companies run an old ERP that nobody wants to migrate. You do not have to. Our bot signs in the way someone on your team would: it opens the screen, downloads the report, cross-checks the data, and enters it where it belongs. Your ERP stays as it is.',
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
          title: 'Manual workflow mapping',
          description:
            'In 20 minutes you show us the exact steps your team performs in Excel, ERP, or email.',
        },
        {
          number: '02',
          title: 'Proposal & time ROI',
          description:
            'We define what gets automated, how many hours it saves weekly, and the fixed cost.',
        },
        {
          number: '03',
          title: 'Bot or AI agent engineering',
          description:
            'We code the workflow in Python/Playwright or AI APIs inside a safe staging environment.',
        },
        {
          number: '04',
          title: 'Validation with real data',
          description:
            'We benchmark automated outputs against your real operation to confirm there are no discrepancies.',
        },
        {
          number: '05',
          title: 'Scheduled execution & logs',
          description:
            'The bot runs automatically on a schedule or trigger with execution logs and alerts.',
        },
      ],
      costFactors: [
        {
          label: 'Number of connected systems:',
          text: 'Whether the bot interacts with 1 portal/ERP or reconciles multiple data sources.',
        },
        {
          label: 'Document complexity:',
          text: 'Whether it parses structured tables (Excel/SQL) or variable documents with AI (PDFs/images).',
        },
        {
          label: 'Execution frequency:',
          text: 'Whether it runs once daily in batch mode or in real time per incoming request.',
        },
        {
          label: 'Management dashboard:',
          text: 'Whether it includes a web dashboard to inspect logs and download reports.',
        },
      ],
      faqs: [
        {
          q: 'What if our ERP is legacy software without a modern API?',
          a: 'No problem. Using Python and Playwright we build agents that operate the interface or database just like a human user, at machine speed with zero typos.',
        },
        {
          q: 'Is our confidential company data safe when using AI?',
          a: 'Yes. We use private enterprise API connections (with zero model training on your data) under a strict Non-Disclosure Agreement (NDA).',
        },
        {
          q: 'How long does an automation project take?',
          a: 'Most reporting bots, ERP extractions, and AI workflows launch to production in 2 to 4 weeks.',
        },
        {
          q: 'Do we need expensive licenses like UiPath or Power Automate?',
          a: 'No. We build automations in clean Python / Node.js code that you own, avoiding thousands of dollars in annual RPA license fees.',
        },
        {
          q: 'What happens if an external portal changes its layout later?',
          a: 'The system sends an automated alert and our engineers update the selector quickly under your warranty or support retainer.',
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
      breadcrumbName: 'Desarrollo Web y Tiendas en Línea',
      eyebrow: 'SITIOS CORPORATIVOS Y E-COMMERCE',
      titleStart: 'Desarrollo Web Profesional y ',
      titleHighlight: 'Tiendas en Línea en México',
      description:
        'Diseñamos y programamos sitios web corporativos de alta conversión y tiendas en línea listas para vender 24/7 en México: con cobro por tarjeta, SPEI y OXXO, facturación automática CFDI 4.0, cálculo de envíos y carga ultra rápida en celular.',
      ctaPrimary: 'Cotizar sitio o tienda',
      ctaWhatsapp: 'Escribir por WhatsApp',
      whatsappText:
        'Hola SYNX LAB, me interesa cotizar un Sitio Web Corporativo o Tienda en Línea (E-Commerce).',
      includesEyebrow: 'QUÉ INCLUYE TU PROYECTO WEB',
      includesTitle: 'Todo listo para captar clientes y cobrar desde el día uno',
      includesSubtitle:
        'Sin plantillas lentas ni plugins rotos: arquitectura limpia pensada para posicionar en Google y convertir visitas en ventas.',
      includes: [
        {
          icon: 'Globe',
          title: 'Sitio corporativo y landing',
          text: 'Diseño a tu marca, formularios a WhatsApp o CRM y carga rápida.',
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
          title: 'SEO técnico',
          text: 'Imágenes WebP, metadatos, sitemap y Schema.org para que Google te encuentre.',
        },
      ],
      ecommerceComparison: {
        eyebrow: 'COMPARATIVA DE PLATAFORMAS',
        title: '¿Shopify, WooCommerce o Desarrollo Web a la Medida?',
        subtitle:
          'Te ayudamos a elegir e implementar la tecnología que mejor se adapta a tu volumen de ventas y operación.',
        columns: [
          'Criterio',
          'Shopify',
          'WooCommerce',
          'Desarrollo a la Medida (SYNX LAB)',
        ],
        rows: [
          {
            criterion: 'Renta y comisiones',
            col1: 'Renta mensual en USD + comisión por cada venta',
            col2: 'Sin renta de plataforma, pero requiere plugins de pago',
            col3: 'Es tuyo: sin rentas de plataforma ni comisiones extra',
          },
          {
            criterion: 'Velocidad en móvil',
            col1: 'Buena, limitada por apps instaladas',
            col2: 'Suele volverse lenta al acumular plugins pesados',
            col3: 'Ultra rápida (< 1.5s), optimizada en código limpio',
          },
          {
            criterion: 'Tiempo de entrega',
            col1: '2 a 3 semanas',
            col2: '3 a 5 semanas',
            col3: '4 a 7 semanas',
          },
          {
            criterion: 'Personalización y reglas B2B',
            col1: 'Limitada a lo que permite la plantilla',
            col2: 'Media (depende de plugins de terceros)',
            col3: 'Total: precios mayoristas, cotizadores y flujos propios',
          },
          {
            criterion: 'Conexión con ERP y CFDI 4.0',
            col1: 'Requiere apps mensuales adicionales',
            col2: 'Plugins estándar con soporte variable',
            col3: 'Integración directa con tu ERP, inventario y PAC CFDI 4.0',
          },
        ],
      },
      mexicoIntegrations: {
        eyebrow: 'ECOSISTEMA COMERCIAL EN MÉXICO',
        title: 'Integraciones listas para operar y facturar en México',
        items: [
          {
            badge: 'PAGOS',
            title: 'Stripe, Mercado Pago, PayPal, SPEI y OXXO',
            text: 'Acepta tarjetas Visa, Mastercard y Amex, Meses Sin Intereses, transferencias SPEI referenciadas y efectivo en tiendas OXXO.',
          },
          {
            badge: 'SAT / CFDI 4.0',
            title: 'Timbrado Automático de Facturas',
            text: 'Validación automática de RFC, régimen fiscal y uso de CFDI conforme a las reglas vigentes del SAT.',
          },
          {
            badge: 'LOGÍSTICA',
            title: 'DHL, Estafeta, FedEx y 99minutos',
            text: 'Genera guías prepagadas desde tu panel y envía el número de rastreo automáticamente por correo y WhatsApp.',
          },
          {
            badge: 'INVENTARIO',
            title: 'Sincronización con tu Almacén o POS',
            text: 'Descuenta existencias en tiempo real para evitar vender productos agotados entre tu tienda física y digital.',
          },
        ],
      },
      steps: [
        {
          number: '01',
          title: 'Arquitectura y catálogo',
          description:
            'Definimos estructura de páginas, categorías de producto, pasarela de pago y envíos.',
        },
        {
          number: '02',
          title: 'Diseño UI/UX a tu marca',
          description:
            'Diseñamos la experiencia móvil y de escritorio para que la apruebes antes del desarrollo.',
        },
        {
          number: '03',
          title: 'Programación e integraciones',
          description:
            'Construimos el sitio o tienda y conectamos Stripe/Mercado Pago, CFDI 4.0 y paqueterías.',
        },
        {
          number: '04',
          title: 'Carga de catálogo y SEO técnico',
          description:
            'Subimos tus primeros productos, optimizamos velocidad y configuramos Google Analytics / Search Console.',
        },
        {
          number: '05',
          title: 'Lanzamiento y capacitación',
          description:
            'Publicamos en tu dominio con SSL y te enseñamos a administrar pedidos, precios y promociones.',
        },
      ],
      costFactors: [
        {
          label: 'Tipo de proyecto:',
          text: 'Si es un sitio informativo/corporativo B2B o una tienda completa con carrito y pagos.',
        },
        {
          label: 'Tamaño del catálogo:',
          text: 'Cantidad de productos, variantes (tallas, colores, precios por mayoreo) o configuradores.',
        },
        {
          label: 'Integraciones fiscales y ERP:',
          text: 'Si requiere autofacturación CFDI 4.0 o sincronización en vivo con tu inventario/ERP.',
        },
        {
          label: 'Contenido y fotografía / 3D:',
          text: 'Si ya cuentas con fotos y textos o nosotros redactamos el copy comercial y renders.',
        },
      ],
      faqs: [
        {
          q: '¿Podré cambiar precios, fotos y productos yo mismo sin saber programar?',
          a: 'Sí. Te entregamos un panel de administración intuitivo y un video tutorial grabado para que tu equipo actualice productos, precios, banners y pedidos en minutos.',
        },
        {
          q: '¿Incluye dominio, certificado de seguridad SSL y correo empresarial?',
          a: 'Sí, dejamos configurado tu dominio (.com o .com.mx), certificado SSL (candado HTTPS), protección Cloudflare y tus cuentas de correo corporativo.',
        },
        {
          q: '¿Cuánto cobra Stripe o Mercado Pago por transacción en México?',
          a: 'Las pasarelas cobran únicamente su comisión estándar bancaria por venta procesada (aprox. 3.5% + IVA), y el dinero se deposita directo en la cuenta bancaria de tu empresa. SYNX LAB no te cobra ninguna comisión por venta.',
        },
        {
          q: '¿Mi página aparecerá en Google cuando busquen mis servicios?',
          a: 'Sí. Todos nuestros desarrollos incluyen SEO técnico de base: etiquetas meta, datos estructurados Schema.org, mapa del sitio XML, alta en Google Search Console y velocidad optimizada.',
        },
        {
          q: '¿Pueden rediseñar mi sitio actual sin perder mi posicionamiento en Google?',
          a: 'Sí. Realizamos el mapeo de URLs y redirecciones 301 para conservar tu autoridad actual mientras modernizamos el diseño y la velocidad.',
        },
      ],
    },
    en: {
      breadcrumbName: 'Web Development & E-Commerce',
      eyebrow: 'CORPORATE WEB & E-COMMERCE',
      titleStart: 'Professional Web Development & ',
      titleHighlight: 'Online Stores in Mexico',
      description:
        'We design and engineer high-converting corporate websites and online stores ready to sell 24/7 in Mexico: featuring card, SPEI, and OXXO payments, automated CFDI 4.0 tax invoicing, shipping calculators, and ultra-fast mobile performance.',
      ctaPrimary: 'Quote website or store',
      ctaWhatsapp: 'Chat on WhatsApp',
      whatsappText:
        'Hello SYNX LAB, I would like to quote a Corporate Website or Online Store (E-Commerce).',
      includesEyebrow: 'WHAT YOUR WEB PROJECT INCLUDES',
      includesTitle: 'Everything ready to capture leads and process orders from day one',
      includesSubtitle:
        'No bloated templates or broken plugins: clean architecture built to rank on Google and convert visitors.',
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
          title: 'Technical SEO',
          text: 'WebP images, metadata, sitemap, and Schema.org so Google finds you.',
        },
      ],
      ecommerceComparison: {
        eyebrow: 'PLATFORM COMPARISON',
        title: 'Shopify, WooCommerce, or Custom Web Development?',
        subtitle:
          'We help you select and implement the technology that best fits your sales volume and workflow.',
        columns: [
          'Criterion',
          'Shopify',
          'WooCommerce',
          'Custom Development (SYNX LAB)',
        ],
        rows: [
          {
            criterion: 'Monthly fees & commissions',
            col1: 'Monthly USD fee + extra transaction fee per sale',
            col2: 'No platform rent, but relies on paid plugins',
            col3: '100% yours, zero platform rent or extra commissions',
          },
          {
            criterion: 'Mobile speed',
            col1: 'Good, constrained by installed third-party apps',
            col2: 'Often slows down as heavy plugins accumulate',
            col3: 'Ultra-fast (< 1.5s), engineered in clean modern code',
          },
          {
            criterion: 'Delivery timeline',
            col1: '2 to 3 weeks',
            col2: '3 to 5 weeks',
            col3: '4 to 7 weeks',
          },
          {
            criterion: 'Customization & B2B rules',
            col1: 'Limited to template constraints',
            col2: 'Medium (depends on third-party plugins)',
            col3: 'Complete: wholesale tiers, custom quoters & workflows',
          },
          {
            criterion: 'ERP & CFDI 4.0 integration',
            col1: 'Requires paid monthly add-on apps',
            col2: 'Standard plugins with variable support',
            col3: 'Direct integration with your ERP, stock & CFDI 4.0 PAC',
          },
        ],
      },
      mexicoIntegrations: {
        eyebrow: 'MEXICAN COMMERCE ECOSYSTEM',
        title: 'Integrations ready to sell and invoice in Mexico',
        items: [
          {
            badge: 'PAYMENTS',
            title: 'Stripe, Mercado Pago, PayPal, SPEI & OXXO',
            text: 'Accept Visa, Mastercard, Amex, interest-free installments, referenced SPEI transfers, and OXXO cash vouchers.',
          },
          {
            badge: 'SAT / CFDI 4.0',
            title: 'Automated Tax Invoice Stamping',
            text: 'Automatic validation of RFC, tax regime, and CFDI usage compliant with current SAT regulations.',
          },
          {
            badge: 'LOGISTICS',
            title: 'DHL, Estafeta, FedEx & 99minutos',
            text: 'Generate prepaid shipping labels from your admin panel and send tracking links automatically.',
          },
          {
            badge: 'INVENTORY',
            title: 'Live Warehouse or POS Sync',
            text: 'Deduct stock in real time to prevent overselling across your physical branches and online store.',
          },
        ],
      },
      steps: [
        {
          number: '01',
          title: 'Architecture & catalog planning',
          description:
            'We define page hierarchy, product categories, payment gateways, and shipping rules.',
        },
        {
          number: '02',
          title: 'Brand UI/UX design',
          description:
            'We design the mobile and desktop experience for your approval before coding.',
        },
        {
          number: '03',
          title: 'Development & integrations',
          description:
            'We build the site or store and connect Stripe/Mercado Pago, CFDI 4.0, and carriers.',
        },
        {
          number: '04',
          title: 'Catalog upload & technical SEO',
          description:
            'We load your initial catalog, tune performance, and set up Analytics & Search Console.',
        },
        {
          number: '05',
          title: 'Launch & staff training',
          description:
            'We go live on your domain with SSL and train your team to manage orders and products.',
        },
      ],
      costFactors: [
        {
          label: 'Project type:',
          text: 'Whether it is a B2B corporate site or a full e-commerce store with checkout.',
        },
        {
          label: 'Catalog size:',
          text: 'Number of products, variants (sizes, colors, wholesale tiers), or configurators.',
        },
        {
          label: 'Tax & ERP integrations:',
          text: 'Whether it requires automated CFDI 4.0 invoicing or live ERP inventory sync.',
        },
        {
          label: 'Content & photography / 3D:',
          text: 'Whether you have ready assets or need commercial copywriting and 3D renders.',
        },
      ],
      faqs: [
        {
          q: 'Will I be able to update prices, photos, and products myself?',
          a: 'Yes. We deliver an intuitive admin dashboard and a recorded training video so your team can update products, prices, banners, and orders in minutes.',
        },
        {
          q: 'Does it include domain setup, SSL security, and business email?',
          a: 'Yes, we configure your domain (.com or .com.mx), HTTPS SSL certificate, Cloudflare protection, and corporate email accounts.',
        },
        {
          q: 'Does SYNX LAB charge a commission on my sales?',
          a: 'Never. Only the payment processor (Stripe or Mercado Pago) charges its standard banking fee per transaction, and funds go straight to your company bank account.',
        },
        {
          q: 'Will my website rank on Google when clients search for my services?',
          a: 'Yes. Every site includes foundational technical SEO: meta tags, Schema.org structured data, XML sitemap, Google Search Console setup, and fast Core Web Vitals.',
        },
        {
          q: 'Can you redesign our current site without losing our Google rankings?',
          a: 'Yes. We map existing URLs and configure 301 redirects to preserve your search authority while upgrading design and speed.',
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
      breadcrumbName: 'Catálogos 3D y Realidad Aumentada',
      eyebrow: 'INGENIERÍA ESPACIAL, WEBAR Y SIMULADORES',
      titleStart: 'Catálogos 3D Interactivos, ',
      titleHighlight: 'Realidad Aumentada y Simuladores',
      description:
        'Permite que tus clientes vean tus muebles, maquinaria o desarrollos a escala real en su propio espacio usando la cámara de su celular sin instalar aplicaciones, o entrena a tu personal en simuladores 3D interactivos desarrollados en Unity y Roblox.',
      ctaPrimary: 'Cotizar proyecto 3D / AR',
      ctaWhatsapp: 'Escribir por WhatsApp',
      whatsappText:
        'Hola SYNX LAB, me interesa cotizar un Catálogo 3D / Realidad Aumentada / Simulador.',
      includesEyebrow: 'QUÉ CONSTRUIMOS EN 3D',
      includesTitle: 'Visualización tridimensional que acelera tus ventas e ingeniería',
      includesSubtitle:
        'Optimizamos cada modelo para que cargue rápido en cualquier teléfono, navegador web o motor gráfico.',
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
          title: 'Modelado 3D desde CAD',
          text: 'Planos y piezas convertidos en modelos ligeros con texturas PBR.',
        },
        {
          icon: 'Smartphone',
          title: 'Compatibilidad iOS y Android',
          text: 'Archivos USDZ y GLB con compresión Draco para cargar rápido con datos.',
        },
        {
          icon: 'Sliders',
          title: 'Configuradores de producto',
          text: 'Cambio de color, material y medidas, conectado a tu cotizador.',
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
          title: 'Recepción de planos, fotos o medidas',
          description:
            'Revisamos tus archivos CAD, fotografías o medidas reales de los productos a modelar.',
        },
        {
          number: '02',
          title: 'Modelado 3D y retopología',
          description:
            'Construimos la geometría limpia en Blender cuidando la escala exacta en centímetros y el peso del archivo.',
        },
        {
          number: '03',
          title: 'Texturizado PBR e iluminación',
          description:
            'Aplicamos materiales reales (metal, madera, vidrio, plástico industrial) y horneamos mapas de luz.',
        },
        {
          number: '04',
          title: 'Integración WebAR, Three.js o Unity',
          description:
            'Conectamos el visor 3D/AR en tu sitio web o programamos las físicas e interacción del simulador.',
        },
        {
          number: '05',
          title: 'Pruebas en iOS y Android',
          description:
            'Validamos rendimiento a 60 FPS y escala real en teléfonos iPhone y Android antes de publicar.',
        },
      ],
      costFactors: [
        {
          label: 'Cantidad de piezas o modelos 3D:',
          text: 'Número de productos del catálogo y nivel de detalle geométrico de cada pieza.',
        },
        {
          label: 'Materiales y variantes:',
          text: 'Si cada modelo tiene un acabado fijo o permite cambiar colores y texturas en vivo.',
        },
        {
          label: 'Tipo de interactividad:',
          text: 'Si es un visor WebAR para catálogo o un simulador completo con físicas en Unity/Roblox.',
        },
        {
          label: 'Insumos iniciales:',
          text: 'Si ya cuentas con modelos CAD/STEP o modelamos desde cero a partir de fotos y medidas.',
        },
      ],
      faqs: [
        {
          q: '¿Mis clientes tienen que descargar una app de la App Store para ver la Realidad Aumentada?',
          a: 'No. Usamos tecnología WebAR nativa (iOS Quick Look y Android Scene Viewer), por lo que el cliente solo toca el botón "Ver en mi espacio" desde la página web y se abre su cámara al instante.',
        },
        {
          q: '¿Los modelos 3D hacen lenta mi página web?',
          a: 'No. Aplicamos retopología limpia y compresión Google Draco para que cada modelo pese apenas unos pocos megabytes y cargue bajo demanda sin afectar la velocidad del sitio.',
        },
        {
          q: '¿Necesito tener planos CAD para que puedan modelar mis productos?',
          a: 'No es obligatorio. Si tienes planos CAD los aprovechamos, pero también modelamos con precisión a partir de fotografías de referencia y las medidas (alto, ancho y fondo) de tu producto.',
        },
        {
          q: '¿Pueden agregar el visor 3D a la página web o tienda que ya tenemos?',
          a: 'Sí. Podemos incrustar el visor 3D y botón de Realidad Aumentada en tu sitio actual (React, Shopify, WooCommerce o código propio) o construir el catálogo completo.',
        },
        {
          q: '¿Desarrollan simuladores de capacitación o experiencias en Roblox y Unity?',
          a: 'Sí. Nuestro especialista 3D cuenta con más de 16 millones de visitas acumuladas en experiencias publicadas en Roblox Studio y desarrollo de simuladores técnicos en Unity (C#).',
        },
      ],
    },
    en: {
      breadcrumbName: '3D Catalogs & Augmented Reality',
      eyebrow: 'SPATIAL ENGINEERING, WEBAR & SIMULATORS',
      titleStart: 'Interactive 3D Catalogs, ',
      titleHighlight: 'Augmented Reality & Simulators',
      description:
        'Let your buyers inspect your furniture, machinery, or equipment at true scale in their own room using their phone camera with zero app downloads, or train your staff in interactive 3D simulators built in Unity and Roblox.',
      ctaPrimary: 'Quote 3D / AR project',
      ctaWhatsapp: 'Chat on WhatsApp',
      whatsappText:
        'Hello SYNX LAB, I would like to quote a 3D Catalog / Augmented Reality / Simulator project.',
      includesEyebrow: 'WHAT WE BUILD IN 3D',
      includesTitle: 'Three-dimensional visualization that accelerates sales & training',
      includesSubtitle:
        'Every asset is optimized to load fast on any smartphone, browser, or real-time engine.',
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
          text: 'Drawings and parts turned into lightweight models with PBR textures.',
        },
        {
          icon: 'Smartphone',
          title: 'iOS and Android support',
          text: 'USDZ and GLB files with Draco compression to load fast on mobile data.',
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
          title: 'CAD, photo, or dimension intake',
          description:
            'We review your CAD files, reference photos, and exact physical dimensions.',
        },
        {
          number: '02',
          title: '3D modeling & retopology',
          description:
            'We build clean geometry in Blender maintaining true-to-life scale and low polygon budgets.',
        },
        {
          number: '03',
          title: 'PBR texturing & lighting bake',
          description:
            'We apply realistic materials (metal, wood, glass, industrial polymers) and bake lighting maps.',
        },
        {
          number: '04',
          title: 'WebAR, Three.js, or Unity integration',
          description:
            'We embed the 3D/AR viewer into your site or program the simulator physics and interactions.',
        },
        {
          number: '05',
          title: 'iOS & Android device QA',
          description:
            'We verify 60 FPS performance and accurate scale on iPhone and Android devices before launch.',
        },
      ],
      costFactors: [
        {
          label: 'Number of 3D models:',
          text: 'Total SKU count and geometric complexity of each piece.',
        },
        {
          label: 'Materials & variants:',
          text: 'Whether models use static finishes or support live color/material switching.',
        },
        {
          label: 'Interactivity level:',
          text: 'Whether it is a WebAR catalog viewer or a full physics simulator in Unity/Roblox.',
        },
        {
          label: 'Source files:',
          text: 'Whether you provide CAD/STEP files or we model from scratch using photos and dimensions.',
        },
      ],
      faqs: [
        {
          q: 'Do buyers need to download an app to use Augmented Reality?',
          a: 'No. We use native WebAR (iOS Quick Look and Android Scene Viewer), so users simply tap "View in your space" on your webpage and their camera opens immediately.',
        },
        {
          q: 'Will 3D models slow down our website?',
          a: 'No. We apply clean retopology and Google Draco compression so each asset weighs only a few megabytes and loads on demand.',
        },
        {
          q: 'Do we need CAD files for you to model our products?',
          a: 'Not required. If you have CAD files we use them, but we also model accurately from reference photos and physical dimensions (height, width, depth).',
        },
        {
          q: 'Can you add the 3D viewer to our existing website or store?',
          a: 'Yes. We can embed the 3D/AR viewer into your current site (React, Shopify, WooCommerce, or custom code) or build the full catalog.',
        },
        {
          q: 'Do you build training simulators or experiences in Roblox and Unity?',
          a: 'Yes. Our 3D specialist has over 16 million accumulated visits across published Roblox Studio experiences and builds custom simulators in Unity (C#).',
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
      eyebrow: 'INFRAESTRUCTURA EN CAMPO Y NORMATIVIDAD',
      titleStart: 'Infraestructura TI, Redes ',
      titleHighlight: 'y Consultoría ISO 9001 / NOM-059',
      description:
        'Un buen software falla si la red en planta se cae o los procesos no están documentados. Configuramos presencialmente tu cuarto de servidores (SITE), cableado estructurado, CCTV, telefonía IP e impresoras Zebra, y elaboramos tus manuales y PNOs para auditorías ISO 9001 y NOM-059-SSA1.',
      ctaPrimary: 'Cotizar infraestructura o consultoría',
      ctaWhatsapp: 'Escribir por WhatsApp',
      whatsappText:
        'Hola SYNX LAB, me interesa cotizar Infraestructura TI / Redes / Consultoría ISO 9001.',
      includesEyebrow: 'QUÉ RESOLVEMOS EN SITIO Y DOCUMENTACIÓN',
      includesTitle: 'Conectividad física confiable y procesos listos para auditoría',
      includesSubtitle:
        'Unimos ingeniería de redes y hardware en campo con el rigor normativo de la industria farmacéutica y manufacturera.',
      includes: [
        {
          icon: 'Server',
          title: 'Orden de SITE y racks',
          text: 'Racks peinados, switches administrables, VLANs, firewall y UPS.',
        },
        {
          icon: 'Network',
          title: 'Cableado y Wi-Fi industrial',
          text: 'Red Cat6 o Cat6A en oficinas y naves, sin zonas sin señal.',
        },
        {
          icon: 'ShieldCheck',
          title: 'PNOs y manuales ISO 9001',
          text: 'Procedimientos, diagramas, matrices de riesgo y formatos controlados.',
        },
        {
          icon: 'FileCheck2',
          title: 'NOM-059-SSA1 y validación',
          text: 'Bitácoras auditables y control de cambios en sistemas computarizados.',
        },
        {
          icon: 'PhoneCall',
          title: 'Telefonía IP y CCTV',
          text: 'Conmutadores Grandstream, extensiones entre sucursales y cámaras en tu celular.',
        },
        {
          icon: 'Printer',
          title: 'Soporte a Zebra y escáneres',
          text: 'Calibración de cabezales, lectores 1D/2D y cámaras de inspección.',
        },
      ],
      infraPillars: {
        eyebrow: 'DOBLE ESPECIALIDAD EN PLANTA',
        title: 'Fierros bien instalados + Documentación que pasa auditorías',
        leftTitle: 'Infraestructura Física y Redes en Sitio',
        leftItems: [
          'Diagnóstico y saneamiento de racks y cuartos de telecomunicaciones (SITE)',
          'Segmentación de redes corporativas, invitados y piso de producción',
          'Configuración de telefonía IP Grandstream y enlaces entre plantas',
          'Mantenimiento a impresoras térmicas Zebra, lectores de código y PCs industriales',
        ],
        rightTitle: 'Consultoría ISO 9001:2015 y NOM-059-SSA1',
        rightItems: [
          'Levantamiento y redacción de PNOs claros que tu personal sí puede seguir',
          'Digitalización de formatos en papel a bitácoras electrónicas con folio y firma',
          'Preparación de evidencia documental y trazabilidad para auditorías internas y externas',
          'Capacitación al personal operativo y administrativo sobre el sistema de gestión',
        ],
      },
      steps: [
        {
          number: '01',
          title: 'Visita técnica o diagnóstico documental',
          description:
            'Revisamos el estado físico de tu SITE/red o el nivel actual de tus manuales y PNOs.',
        },
        {
          number: '02',
          title: 'Plan de trabajo y cotización cerrada',
          description:
            'Entregamos lista de materiales/entregables, cronograma por etapas y presupuesto fijo.',
        },
        {
          number: '03',
          title: 'Ejecución sin detener tu operación',
          description:
            'Realizamos instalaciones o levantamientos planeados para no frenar tus turnos productivos.',
        },
        {
          number: '04',
          title: 'Pruebas, etiquetado y validación',
          description:
            'Probamos cada nodo de red, cámara o procedimiento documentado con los responsables de área.',
        },
        {
          number: '05',
          title: 'Memoria técnica y entrega formal',
          description:
            'Entregamos diagrama de red, credenciales, PNOs autorizados y capacitación al equipo.',
        },
      ],
      costFactors: [
        {
          label: 'Dimensión de las instalaciones:',
          text: 'Metros cuadrados de nave u oficina, número de nodos de red o equipos a intervenir.',
        },
        {
          label: 'Estado actual del SITE o red:',
          text: 'Si es una instalación nueva o requiere reestructurar cableado y equipos existentes.',
        },
        {
          label: 'Cantidad de procesos a documentar:',
          text: 'Número de departamentos, PNOs y formatos requeridos para la auditoría ISO / NOM.',
        },
        {
          label: 'Ubicación y horario de ventana:',
          text: 'Si los trabajos en planta se realizan en horario hábil o en ventanas de fin de semana.',
        },
      ],
      faqs: [
        {
          q: '¿En qué zonas dan servicio presencial de infraestructura y redes?',
          a: 'Atendemos de forma presencial en Cuernavaca, Jiutepec, CIVAC, Cuautla y todo el estado de Morelos, así como en CDMX, Estado de México, Puebla y Querétaro bajo programación. La consultoría documental ISO 9001 también puede llevarse de forma híbrida o remota.',
        },
        {
          q: '¿Pueden arreglar un SITE que hoy tiene cables revueltos sin dejar sin internet a la planta?',
          a: 'Sí. Planeamos el saneamiento y etiquetado en ventanas programadas (fines de semana o cambios de turno) para que el lunes tu operación arranque sin interrupciones y con el rack ordenado.',
        },
        {
          q: '¿Ustedes redactan los PNOs y manuales para ISO 9001 desde cero?',
          a: 'Sí. Entrevistamos a los líderes de cada proceso en tu empresa y redactamos los Procedimientos Normalizados de Operación, diagramas y formatos listos para revisión y auditoría.',
        },
        {
          q: '¿Dan mantenimiento a impresoras de etiquetas Zebra y lectores de códigos?',
          a: 'Sí, realizamos limpieza técnica, ajuste y reemplazo de cabezales/rodillos, calibración de sensores de etiqueta y configuración en red o USB.',
        },
        {
          q: '¿Facturan tanto el servicio como el equipamiento de red?',
          a: 'Sí, emitimos factura fiscal CFDI 4.0 tanto por mano de obra de ingeniería y consultoría como por suministros, switches, cableado, cámaras y equipos.',
        },
      ],
    },
    en: {
      breadcrumbName: 'IT Infrastructure & ISO 9001',
      eyebrow: 'FIELD INFRASTRUCTURE & COMPLIANCE',
      titleStart: 'IT Infrastructure, Networks ',
      titleHighlight: '& ISO 9001 / NOM-059 Consulting',
      description:
        'Great software fails if the plant network drops or processes lack documentation. We configure your server room (SITE), structured cabling, CCTV, IP telephony, and Zebra printers on site, and author your SOPs and manuals for ISO 9001 and NOM-059-SSA1 audits.',
      ctaPrimary: 'Quote infrastructure or consulting',
      ctaWhatsapp: 'Chat on WhatsApp',
      whatsappText:
        'Hello SYNX LAB, I would like to quote IT Infrastructure / Networks / ISO 9001 Consulting.',
      includesEyebrow: 'ON-SITE & COMPLIANCE CAPABILITIES',
      includesTitle: 'Reliable physical connectivity and audit-ready procedures',
      includesSubtitle:
        'We combine field network engineering with the regulatory rigor of manufacturing and pharma operations.',
      includes: [
        {
          icon: 'Server',
          title: 'SITE and rack cleanup',
          text: 'Tidy racks, managed switches, VLANs, firewall, and UPS.',
        },
        {
          icon: 'Network',
          title: 'Cabling and industrial Wi-Fi',
          text: 'Cat6 or Cat6A in offices and warehouses, with no dead zones.',
        },
        {
          icon: 'ShieldCheck',
          title: 'SOPs and ISO 9001 manuals',
          text: 'Procedures, flowcharts, risk matrices, and controlled forms.',
        },
        {
          icon: 'FileCheck2',
          title: 'NOM-059-SSA1 and validation',
          text: 'Auditable logs and change control for computerized systems.',
        },
        {
          icon: 'PhoneCall',
          title: 'IP telephony and CCTV',
          text: 'Grandstream PBX, inter-branch extensions, and cameras on your phone.',
        },
        {
          icon: 'Printer',
          title: 'Zebra and scanner support',
          text: 'Printhead calibration, 1D/2D scanners, and inspection cameras.',
        },
      ],
      infraPillars: {
        eyebrow: 'DUAL PLANT EXPERTISE',
        title: 'Properly installed hardware + Documentation that passes audits',
        leftTitle: 'Physical Infrastructure & On-Site Networks',
        leftItems: [
          'Diagnosis and reorganization of server racks and telecom rooms (SITE)',
          'Network segmentation across corporate, guest, and production floor VLANs',
          'Grandstream IP telephony setup and inter-branch links',
          'Maintenance for Zebra thermal printers, barcode scanners, and industrial PCs',
        ],
        rightTitle: 'ISO 9001:2015 & NOM-059-SSA1 Consulting',
        rightItems: [
          'Scoping and writing clear SOPs your staff can actually follow',
          'Digitizing paper forms into electronic logs with folios and signatures',
          'Preparing documentary evidence and traceability for internal and external audits',
          'Training operational and administrative teams on the quality management system',
        ],
      },
      steps: [
        {
          number: '01',
          title: 'Technical site visit or document audit',
          description:
            'We inspect your physical SITE/network or assess the current state of your manuals and SOPs.',
        },
        {
          number: '02',
          title: 'Work plan & fixed quote',
          description:
            'We provide a bill of materials/deliverables, phased schedule, and locked budget.',
        },
        {
          number: '03',
          title: 'Zero-downtime execution',
          description:
            'We schedule installations and walkthroughs so production shifts are never interrupted.',
        },
        {
          number: '04',
          title: 'Testing, labeling & validation',
          description:
            'We test every network node, camera, or documented procedure with department leads.',
        },
        {
          number: '05',
          title: 'Technical dossier & handover',
          description:
            'We deliver network diagrams, credentials, approved SOPs, and staff training.',
        },
      ],
      costFactors: [
        {
          label: 'Facility size:',
          text: 'Square footage of plant or office, number of network drops, or devices covered.',
        },
        {
          label: 'Current SITE condition:',
          text: 'Whether it is a greenfield install or requires reorganizing existing cabling and racks.',
        },
        {
          label: 'Processes to document:',
          text: 'Number of departments, SOPs, and controlled forms required for ISO / NOM audits.',
        },
        {
          label: 'Location & maintenance window:',
          text: 'Whether on-site work runs during standard hours or weekend shift windows.',
        },
      ],
      faqs: [
        {
          q: 'Where do you provide on-site infrastructure and network service?',
          a: 'We serve Cuernavaca, Jiutepec, CIVAC, Cuautla, and all of Morelos on-site, as well as CDMX, Estado de México, Puebla, and Querétaro by schedule. ISO 9001 consulting is available both on-site and remotely.',
        },
        {
          q: 'Can you clean up a tangled server rack without taking our plant offline?',
          a: 'Yes. We schedule rack reorganization and labeling during weekend or shift-change windows so your operation starts Monday morning with zero downtime.',
        },
        {
          q: 'Do you write ISO 9001 SOPs and manuals from scratch?',
          a: 'Yes. We interview your process owners and write clear Standard Operating Procedures, flowcharts, and controlled forms ready for audit.',
        },
        {
          q: 'Do you service Zebra thermal printers and barcode scanners?',
          a: 'Yes, we perform technical cleaning, printhead/platen replacement, label sensor calibration, and USB/network setup.',
        },
        {
          q: 'Do you provide Mexican CFDI tax invoices for both labor and hardware?',
          a: 'Yes, we issue formal CFDI 4.0 invoices for engineering services, consulting, switches, cabling, cameras, and hardware.',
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
      breadcrumbName: 'Mantenimiento y Soporte Técnico',
      eyebrow: 'CONTINUIDAD OPERATIVA Y PÓLIZAS',
      titleStart: 'Mantenimiento, Soporte Técnico ',
      titleHighlight: 'y Capacitación a Equipos',
      description:
        'Aseguramos que tus plataformas web, bases de datos, servidores y equipos en planta nunca se detengan. Ofrecemos mantenimiento preventivo y correctivo, optimización de consultas SQL, respaldos automatizados y capacitación práctica sin plazos forzosos.',
      ctaPrimary: 'Solicitar póliza o soporte',
      ctaWhatsapp: 'Escribir por WhatsApp',
      whatsappText:
        'Hola SYNX LAB, me interesa cotizar Mantenimiento, Soporte Técnico o Capacitación.',
      includesEyebrow: 'QUÉ CUIDAMOS POR TI',
      includesTitle: 'Tu departamento de ingeniería listo cuando lo necesitas',
      includesSubtitle:
        'Atendemos tanto plataformas desarrolladas por nosotros como sistemas existentes en React, Laravel, PHP, Python o SQL.',
      includes: [
        {
          icon: 'ShieldAlert',
          title: 'Mantenimiento web y cloud',
          text: 'Actualizaciones, parches de seguridad, certificados SSL y fallas en producción.',
        },
        {
          icon: 'Database',
          title: 'Bases de datos',
          text: 'Consultas lentas, índices y respaldos diarios fuera del servidor.',
        },
        {
          icon: 'Activity',
          title: 'Diagnóstico de causa raíz',
          text: 'Encontramos por qué se cae o se pone lento en horas pico.',
        },
        {
          icon: 'Wrench',
          title: 'Soporte remoto y en sitio',
          text: 'Red, equipos, impresoras térmicas y lectores, en Morelos o a distancia.',
        },
        {
          icon: 'GraduationCap',
          title: 'Capacitación grabada',
          text: 'Manuales rápidos y video para que la rotación no frene la operación.',
        },
        {
          icon: 'Sparkles',
          title: 'Bolsa de horas',
          text: 'Reportes, validaciones o integraciones nuevas sin abrir otro proyecto.',
        },
      ],
      monitorBlock: {
        eyebrow: 'LO QUE NO SE VE, PERO SE CAE',
        title: 'Monitoreo, servidores y bases de datos',
        text: 'Revisamos tus servidores y tus bases de datos antes de que el problema le llegue a un usuario. Medimos espacio en disco, tiempos de respuesta y consultas lentas, y te avisamos cuando algo se sale de lo normal.',
        bullets: [
          'Respaldos diarios cifrados, fuera del servidor principal, y una restauración de prueba cada mes.',
          'Revisión de consultas lentas, índices y espacio en MySQL, PostgreSQL o SQL Server.',
          'Alertas por correo o WhatsApp si el sitio o el sistema deja de responder.',
        ],
        imageAlt: 'Monitoreo de servidores y bases de datos',
      },
      supportModalities: {
        eyebrow: 'ESQUEMAS FLEXIBLES SIN AMARRES',
        title: 'Elige cómo prefieres trabajar con nosotros',
        cards: [
          {
            badge: 'POR EVENTO / DIAGNÓSTICO',
            title: 'Resolución Puntual de Incidentes',
            text: 'Ideal si tienes un sistema lento, un error urgente en producción, una base de datos saturada o necesitas migrar tu servidor.',
            bullets: [
              'Diagnóstico técnico rápido del problema',
              'Presupuesto único por reparación o migración',
              'Entrega de reporte de causa raíz y solución aplicada',
            ],
          },
          {
            badge: 'PÓLIZA MENSUAL',
            title: 'Continuidad Operativa + Mejoras',
            text: 'Para empresas que quieren respaldo garantizado todos los meses, monitoreo de servidores y horas de ingeniería incluidas.',
            bullets: [
              'Respaldos diarios verificados y monitoreo de disponibilidad',
              'Tiempo de respuesta prioritario directo con ingeniería',
              'Horas mensuales incluidas para nuevos módulos o reportes',
            ],
          },
        ],
      },
      steps: [
        {
          number: '01',
          title: 'Auditoría rápida del sistema actual',
          description:
            'Revisamos tu servidor, código o base de datos para detectar riesgos y cuellos de botella.',
        },
        {
          number: '02',
          title: 'Respaldo de seguridad inicial',
          description:
            'Antes de tocar cualquier línea, aseguramos una copia completa de tu código y base de datos.',
        },
        {
          number: '03',
          title: 'Estabilización y optimización',
          description:
            'Corregimos errores críticos, afinamos consultas SQL y aseguramos certificados y accesos.',
        },
        {
          number: '04',
          title: 'Monitoreo y mantenimientos programados',
          description:
            'Configuramos respaldos automáticos y revisiones preventivas sin afectar a tus usuarios.',
        },
        {
          number: '05',
          title: 'Reporte mensual y mejoras',
          description:
            'Te entregamos resumen claro de salud del sistema y aplicamos las mejoras solicitadas.',
        },
      ],
      costFactors: [
        {
          label: 'Modalidad elegida:',
          text: 'Si es una intervención única por evento o una póliza mensual preventiva.',
        },
        {
          label: 'Criticidad y horario:',
          text: 'Nivel de prioridad requerido y volumen de usuarios u operaciones diarias.',
        },
        {
          label: 'Tecnología actual:',
          text: 'Estado del código, versión de base de datos y arquitectura del servidor.',
        },
        {
          label: 'Horas de evolución:',
          text: 'Cuántas horas al mes deseas incluir para desarrollar nuevas funciones o reportes.',
        },
      ],
      faqs: [
        {
          q: '¿Pueden dar soporte a un sistema que otro programador dejó a medias o sin documentar?',
          a: 'Sí. Hacemos una auditoría técnica del código (PHP, Laravel, React, Node.js, Python, MySQL), levantamos un respaldo seguro, documentamos cómo está construido y lo estabilizamos.',
        },
        {
          q: '¿Las pólizas de mantenimiento tienen plazo forzoso de 12 meses?',
          a: 'No. Trabajamos sin plazos forzosos: te quedas con nosotros por los resultados y la tranquilidad operativa de cada mes.',
        },
        {
          q: '¿Qué pasa si no uso todas mis horas de ingeniería en el mes?',
          a: 'Las horas de tu póliza se aprovechan en mantenimiento preventivo, optimización de base de datos, actualizaciones de seguridad o capacitación a nuevos usuarios de tu equipo.',
        },
        {
          q: '¿Cada cuánto hacen respaldos de nuestra base de datos?',
          a: 'Configuramos respaldos automáticos diarios (o cada pocas horas en operaciones críticas) almacenados de forma cifrada fuera del servidor principal.',
        },
        {
          q: '¿Incluyen capacitación cuando entra personal nuevo a nuestra empresa?',
          a: 'Sí. Además de entregarte sesiones grabadas en video por rol, podemos agendar sesiones en vivo para capacitar a tus nuevos supervisores o administradores.',
        },
      ],
    },
    en: {
      breadcrumbName: 'Maintenance & Tech Support',
      eyebrow: 'OPERATIONAL CONTINUITY & RETAINERS',
      titleStart: 'Maintenance, Tech Support ',
      titleHighlight: '& Team Training',
      description:
        'We make sure your web platforms, databases, servers, and plant hardware never grind to a halt. We provide preventive and corrective maintenance, SQL query optimization, automated off-site backups, and hands-on training with no lock-in contracts.',
      ctaPrimary: 'Request support or retainer',
      ctaWhatsapp: 'Chat on WhatsApp',
      whatsappText:
        'Hello SYNX LAB, I would like to quote Maintenance, Tech Support, or Staff Training.',
      includesEyebrow: 'WHAT WE LOOK AFTER',
      includesTitle: 'Your engineering department ready whenever you need it',
      includesSubtitle:
        'We support both platforms built by SYNX LAB and existing systems running React, Laravel, PHP, Python, or SQL.',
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
          title: 'Root-cause diagnosis',
          text: 'We find why it crashes or slows down at peak hours.',
        },
        {
          icon: 'Wrench',
          title: 'Remote and on-site support',
          text: 'Network, workstations, thermal printers, and scanners, in Morelos or remote.',
        },
        {
          icon: 'GraduationCap',
          title: 'Recorded training',
          text: 'Quick manuals and video so staff turnover does not stall operations.',
        },
        {
          icon: 'Sparkles',
          title: 'Hours bank',
          text: 'New reports, validations, or integrations without opening another project.',
        },
      ],
      monitorBlock: {
        eyebrow: 'THE PARTS YOU DO NOT SEE UNTIL THEY FAIL',
        title: 'Monitoring, servers and databases',
        text: 'We check your servers and databases before a problem reaches a user. We track disk space, response times, and slow queries, and we let you know when something drifts from normal.',
        bullets: [
          'Encrypted daily backups stored off the main server, plus a test restore every month.',
          'Slow query, index, and storage review on MySQL, PostgreSQL, or SQL Server.',
          'Email or WhatsApp alerts if the site or system stops responding.',
        ],
        imageAlt: 'Server and database monitoring',
      },
      supportModalities: {
        eyebrow: 'FLEXIBLE PLANS WITH ZERO LOCK-IN',
        title: 'Choose how you prefer to work with us',
        cards: [
          {
            badge: 'ONE-TIME / DIAGNOSTIC',
            title: 'Targeted Incident Resolution',
            text: 'Ideal if you have a slow system, an urgent production bug, a overloaded database, or need a server migration.',
            bullets: [
              'Fast technical diagnosis of the issue',
              'Single fixed quote for the repair or migration',
              'Root-cause report and documented fix',
            ],
          },
          {
            badge: 'MONTHLY RETAINER',
            title: 'Operational Continuity + Improvements',
            text: 'For companies that want guaranteed monthly backing, server monitoring, and included engineering hours.',
            bullets: [
              'Verified daily backups and uptime monitoring',
              'Priority response directly from lead engineers',
              'Monthly hours included for new modules or reports',
            ],
          },
        ],
      },
      steps: [
        {
          number: '01',
          title: 'Quick audit of your current system',
          description:
            'We inspect your server, codebase, or database to spot risks and bottlenecks.',
        },
        {
          number: '02',
          title: 'Initial safety backup',
          description:
            'Before touching a single line, we secure a full snapshot of your code and database.',
        },
        {
          number: '03',
          title: 'Stabilization & tuning',
          description:
            'We fix critical bugs, optimize SQL queries, and secure certificates and credentials.',
        },
        {
          number: '04',
          title: 'Monitoring & scheduled maintenance',
          description:
            'We configure automated backups and preventive checks without disrupting users.',
        },
        {
          number: '05',
          title: 'Monthly report & improvements',
          description:
            'We deliver a clear system health summary and ship your requested enhancements.',
        },
      ],
      costFactors: [
        {
          label: 'Selected plan:',
          text: 'Whether it is a one-time intervention or an ongoing monthly retainer.',
        },
        {
          label: 'Criticality & SLA:',
          text: 'Required response priority and daily user or transaction volume.',
        },
        {
          label: 'Current tech stack:',
          text: 'Codebase condition, database version, and server architecture.',
        },
        {
          label: 'Evolution hours:',
          text: 'How many monthly hours you want to include for building new features or reports.',
        },
      ],
      faqs: [
        {
          q: 'Can you take over a system that another developer left unfinished or undocumented?',
          a: 'Yes. We run a technical audit of the codebase (PHP, Laravel, React, Node.js, Python, MySQL), secure a full backup, document the architecture, and stabilize it.',
        },
        {
          q: 'Do monthly retainers require a mandatory 12-month contract?',
          a: 'No. We work with zero lock-in contracts—you stay with us because of the results and peace of mind we deliver every month.',
        },
        {
          q: 'What happens if we don’t use all our engineering hours in a month?',
          a: 'Your retainer hours are invested in preventive maintenance, database tuning, security updates, or training new team members.',
        },
        {
          q: 'How often do you back up our database?',
          a: 'We configure automated daily backups (or every few hours for critical operations) stored encrypted off-site.',
        },
        {
          q: 'Do you include training when new employees join our company?',
          a: 'Yes. In addition to recorded video walkthroughs by role, we can schedule live sessions to onboard your new supervisors or admins.',
        },
      ],
    },
  },
}
