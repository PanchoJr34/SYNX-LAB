// Proyectos reales del estudio con capturas reales. No agregar proyectos ni renders inventados.
export const PROJECTS = [
  {
    "id": "checklist-almacen-embarques",
    "categoryEs": "Manufactura y Sistemas Operativos",
    "categoryEn": "Manufacturing & Industrial Ops",
    "clientEs": "Grupo AMDOSA (Almacén Central y Embarques)",
    "clientEn": "Grupo AMDOSA (Central Warehouse & Shipping)",
    "title": "Control de almacén y embarques con doble escaneo",
    "titleEn": "Warehouse and shipping control with double scanning",
    "summary": "Sistema con servidor local en Python, aplicación de escritorio en Windows y app Android para tabletas. Se usa para despachar tarimas a clientes farmacéuticos cuidando el lote de cada una. Lee las hojas \"Entrega a Cliente\", pide escanear dos veces cada tarima y confirma el paso a la zona de embarque con folios que nadie puede alterar.",
    "summaryEn": "A system with a local Python server, a Windows desktop app and an Android tablet app, used to dispatch pallets to pharmaceutical clients while keeping track of each pallet's batch. It reads the \"Customer Delivery\" sheets, asks for two scans per pallet and confirms the move to the shipping zone with folios nobody can alter.",
    "featuresEs": [
      "Ingesta digital y extracción OCR de PDFs: Carga automática de las hojas \"Entrega a Cliente\" generadas por Planeación. Cuando el formato viene en papel o escaneado físicamente, un motor OCR basado en Tesseract extrae automáticamente los folios, lotes, productos y números de tarimas asignadas.",
      "Protocolo de doble escaneo y pase a EMBARQUE: Cada tarima requiere dos lecturas independientes (1er y 2º escaneo con pistolas Bluetooth o cámara) para verificar cantidad y lote. Al completar el 2º escaneo, se exige la lectura del código de zona EMBARQUE para autorizar su salida del almacén.",
      "Reportes foliados y bitácora inalterable: Al finalizar el formato, el sistema genera de forma autónoma el reporte oficial foliado ESC-AAAAMMDD-... en PDF y Excel con códigos QR y de barras. La base de datos SQLite con réplica en Google Cloud Firestore mantiene una bitácora protegida contra borrado o edición manual.",
      "Resultado: Cero tarimas despachadas con lote incorrecto, 100% de trazabilidad operativa desde planta hasta el andén de carga y digitalización de reportes de salida en almacén."
    ],
    "featuresEn": [
      "Digital intake and Tesseract OCR parsing: Automated parsing of planning manifests. For physical scans, an integrated Tesseract OCR engine extracts order IDs, batch numbers, item descriptions, and assigned pallet quantities.",
      "Enforced dual-scan and SHIPPING handoff: Each pallet mandates two distinct scan verifications (1st and 2nd pass via Bluetooth barcode guns or camera). Once verified, scanning the physical SHIPPING zone barcode is required to clear the pallet for vehicle loading.",
      "Audit-proof folios and locked activity log: Completing an order generates official ESC-AAAAMMDD-... PDF and Excel audit manifests with embedded QR and barcodes. An offline-first SQLite database mirrored to Cloud Firestore ensures an append-only, tamper-proof activity ledger.",
      "Result: Zero misrouted batches shipped to clients, 100% end-to-end traceability from plant floor to shipping dock, and total digitization of dispatch records."
    ],
    "tags": [
      "Python (Flask / Waitress)",
      "SQLite (Offline-First)",
      "Google Cloud Firestore",
      "Tesseract OCR",
      "Electron",
      "Android (Capacitor)",
      "ReportLab",
      "ExcelJS"
    ],
    "images": [
      "/images/projects/almacen-escanear-pt.png",
      "/images/projects/almacen-detalle-salida.png",
      "/images/projects/almacen-movimientos-trazabilidad.png"
    ]
  },
  {
    "id": "checklist-calidad",
    "categoryEs": "Manufactura y Sistemas Operativos",
    "categoryEn": "Manufacturing & Industrial Ops",
    "clientEs": "Grupo AMDOSA (Planta de manufactura farmacéutica)",
    "clientEn": "Grupo AMDOSA (Pharmaceutical manufacturing plant)",
    "title": "Inspección de calidad de producto terminado con escáner",
    "titleEn": "Finished goods quality inspection with barcode scanners",
    "summary": "Sistema para escritorio Windows y tabletas Android que reemplaza las hojas de inspección en papel (formato FOR-GC-056-00). Los inspectores de calidad y el personal de embarques registran al momento, con escáneres Bluetooth, las cajas de cada tarima.",
    "summaryEn": "A Windows desktop and Android tablet system that replaces the paper inspection sheets (form FOR-GC-056-00). Quality inspectors and shipping staff scan the labels over Bluetooth and register each pallet as they go.",
    "featuresEs": [
      "Escaneo y validación de cajas: Lectura de etiquetas de producto con lectores Bluetooth en modo teclado. Valida estructura de código, alerta de inmediato si se intenta mezclar una caja de otro lote y bloquea códigos duplicados.",
      "Tarimas automáticas y doble modalidad: Agrupación automática a 24 cajas por tarima. Incluye \"Modo Planta\" para líneas continuas y \"Modo Embarque\" con múltiples lotes activos en paralelo.",
      "Resiliencia offline y sincronización cloud: Base de datos SQLite local para seguir operando sin señal de Wi-Fi en bodega. Al reconectar, sincroniza con Firebase Firestore y exporta reportes en Excel e impresión de checklist.",
      "Resultado: 100% eliminación del papel en piso, 0 discrepancias en conteos de inventario y trazabilidad por caja para auditorías."
    ],
    "featuresEn": [
      "Barcode scanning and validation: Bluetooth barcode capture with format validation. Automatically detects duplicate box scans and alerts if a different production batch is mixed into the pallet.",
      "Automated pallet logic and dual modes: Automatic grouping at 24 boxes per pallet. Supports floor mode for active manufacturing lines and shipping mode for simultaneous multi-batch shipments.",
      "Offline-first resilience and cloud sync: Local SQLite engine allows uninterrupted operation in plant blind spots. Automatically synchronizes with Firebase Firestore and exports Excel reports and printable checklists.",
      "Result: 100% paperless shop floor, zero box count discrepancies, and individual unit traceability for quality audits."
    ],
    "tags": [
      "Electron",
      "Capacitor",
      "JavaScript ES6+",
      "Firebase Firestore",
      "SQLite",
      "Bluetooth Barcode API",
      "ExcelJS"
    ],
    "images": [
      "/images/projects/checklist-pt-scan.png",
      "/images/projects/checklist-pt-modes.png"
    ]
  },
  {
    "id": "psicometricos-amdo",
    "categoryEs": "Plataformas Web y Corporativas",
    "categoryEn": "Web Platforms & Corporate",
    "clientEs": "Grupo AMDOSA (Recursos Humanos y Desarrollo Organizacional)",
    "clientEn": "Grupo AMDOSA (Human Resources & Organizational Development)",
    "title": "Evaluaciones psicométricas y NOM-035 para recursos humanos",
    "titleEn": "Psychometric tests and NOM-035 for HR",
    "summary": "Plataforma web para aplicar en un solo lugar pruebas psicométricas, evaluaciones técnicas de aptitud y el cuestionario de la NOM-035-STPS-2018 (Guía de Referencia II) sobre riesgo psicosocial en los centros de trabajo.",
    "summaryEn": "A web platform that puts psychometric tests, technical skill evaluations and the NOM-035-STPS-2018 psychosocial risk questionnaire (Reference Guide II) in one place.",
    "featuresEs": [
      "Instrumentos psicométricos y técnicos integrados: Cuestionario oficial NOM-035 Guía II, prueba de personalidad modelo Big 5 (OCEAN), test de razonamiento lógico/abstracto y examen técnico de programación y bases de datos para perfiles de TI.",
      "Supervisión y proctoring contra fraude: Detección automática de cambio de pestaña o pérdida de foco en pantalla, bloqueo de copiado e inspección de código, marcas de agua con token por candidato y bloqueo tras incidencias.",
      "Panel de recursos humanos y expedientes: Generación dinámica de enlaces seguros por token y códigos QR, expedientes individuales con diagnóstico automatizado e indicadores ejecutivos listos para inspecciones laborales.",
      "Resultado: Reducción del 75% en tiempos de evaluación a candidatos y cumplimiento normativo blindado ante la STPS sin archiveros físicos."
    ],
    "featuresEn": [
      "Integrated psychometric and technical instruments: Official NOM-035 Guide II questionnaire, Big 5 (OCEAN) personality test, abstract/logical reasoning series, and technical coding/SQL assessments for IT candidates.",
      "Anti-cheat supervision and proctoring engine: Real-time tab-switching and focus loss detection, clipboard and right-click blocking, dynamic token watermarking, and automated exam lockdown upon repeat infractions.",
      "HR administrative panel and digital records: Dynamic tokenized URLs and QR access codes, digital candidate profiles with automated diagnostic summaries, and audit-ready records for labor compliance inspections.",
      "Result: 75% reduction in candidate evaluation turnaround and bulletproof labor compliance documentation without physical paperwork."
    ],
    "tags": [
      "React 18",
      "Vite",
      "Tailwind CSS",
      "Lucide React",
      "QR Token Engine",
      "Proctoring System"
    ],
    "images": [
      "/images/projects/psicometricos-amdo.png"
    ]
  },
  {
    "id": "web-amdo",
    "categoryEs": "Plataformas Web y Corporativas",
    "categoryEn": "Web Platforms & Corporate",
    "clientEs": "Grupo AMDOSA (Manufactura de envases y tapas PEAD / PEBD)",
    "clientEn": "Grupo AMDOSA (HDPE / LDPE pharmaceutical packaging manufacturing)",
    "title": "Grupo AMDO: portal corporativo y catálogo de envases farmacéuticos",
    "titleEn": "Grupo AMDO: corporate site and pharmaceutical packaging catalog",
    "summary": "Portal web y catálogo de producto, rápido de cargar, para Grupo AMDO. La empresa fabrica envases y tapas de plástico para la industria farmacéutica y del cuidado de la salud, con certificación ISO 9001:2015.",
    "summaryEn": "A fast corporate website and product catalog for Grupo AMDO, which makes plastic containers and caps for the pharmaceutical and healthcare industries and holds ISO 9001:2015 certification.",
    "featuresEs": [
      "Catálogo de envases farmacéuticos: Exploración interactiva de frascos pastilleros PEAD y tapas cap-to-cap PEBD, con filtrado por capacidad (ml/cc), tipo de cuello y ficha técnica descargable.",
      "Panel de vacantes de recursos humanos: Módulo privado para publicación y edición de vacantes operativas y técnicas, con recepción directa de postulaciones y validación de currículums.",
      "Sincronización regulatoria oficial: Sincronización automatizada de alertas sanitarias y avisos de COFEPRIS para garantizar cumplimiento normativo y transparencia institucional ante clientes de la industria médica.",
      "Resultado: +140% de incremento en captación de prospectos calificados y presencia digital a la altura de auditorías farmacéuticas globales."
    ],
    "featuresEn": [
      "Pharmaceutical packaging catalog: Interactive catalog of HDPE pill bottles and LDPE cap-to-cap closures, with technical filtering by capacity, neck dimensions, and downloadable specs.",
      "HR recruitment and job board management: Private dashboard for publishing and managing production and technical job openings, with structured application intake and resume filtering.",
      "Official regulatory notice integration: Automated synchronization of official COFEPRIS sanitary alerts to maintain strict regulatory transparency for healthcare enterprise clients.",
      "Result: +140% increase in qualified inbound B2B inquiries and a digital brand ready for multinational pharmaceutical audits."
    ],
    "tags": [
      "React",
      "Vite",
      "Tailwind CSS",
      "Firebase Firestore",
      "Hosting Neubox",
      "ISO 9001:2015"
    ],
    "images": [
      "/images/projects/amdo-portal-actual.png"
    ],
    "demoUrl": "https://grupoamdo.com/"
  },
  {
    "id": "cydamdo",
    "categoryEs": "Plataformas Web y Corporativas",
    "categoryEn": "Web Platforms & Corporate",
    "clientEs": "Comercializadora y Distribuidora AMDO (CYDAMDO)",
    "clientEn": "AMDO Trading and Distribution (CYDAMDO)",
    "title": "CYDAMDO: venta, renta y mantenimiento de equipo de cómputo",
    "titleEn": "CYDAMDO: computer equipment sales, leasing and maintenance",
    "summary": "Sitio web de la división de tecnología de Grupo AMDO. Presenta la venta, el arrendamiento y el mantenimiento de equipo de cómputo, multifuncionales de alto volumen y servicios de infraestructura de TI para empresas.",
    "summaryEn": "Website for the technology division of Grupo AMDO. It covers the sale, leasing and maintenance of business computers, high-volume multifunction printers and managed IT infrastructure.",
    "featuresEs": [
      "Catálogo de marcas oficiales: Equipamiento empresarial de marcas globales: multifuncionales Ricoh serie Color y Monocromático, computadoras y estaciones de trabajo Dell y Lenovo.",
      "Modelos de arrendamiento y pólizas: Estructuración de planes mensuales flexibles de arrendamiento con consumibles incluidos, refacciones originales y cobertura técnica en sitio para Morelos y zona metropolitana.",
      "Cotizador y canal directo de soporte: Canal de contacto instantáneo para cotizaciones B2B conectado directamente a WhatsApp corporativo y mesa de ayuda 24/7.",
      "Resultado: Disponibilidad comercial 24/7 y aceleración del ciclo de cotización técnica de equipo para licitaciones y empresas privadas."
    ],
    "featuresEn": [
      "Official brand partnership catalog: Enterprise hardware distribution featuring official partnerships with Ricoh (Color/Mono multifunction), Dell workstations, and Lenovo business PCs.",
      "Leasing models and service level agreements: Flexible monthly leasing packages with consumables, genuine spare parts, and on-site technical maintenance coverage across Morelos and surrounding areas.",
      "Instant quotation and direct support channels: Instant B2B quotation workflows connected directly to corporate WhatsApp Business channels and 24/7 technical helpdesk.",
      "Result: 24/7 commercial availability, shrinking hardware quote turnaround from days to minutes for corporate procurement teams."
    ],
    "tags": [
      "HTML5 Moderno",
      "CSS3 / Grid",
      "JavaScript ES6+",
      "Hosting Neubox",
      "WhatsApp Business API"
    ],
    "images": [
      "/images/projects/cydamdo-portal-actual.png"
    ],
    "demoUrl": "https://cydamdo.com/"
  },
  {
    "id": "crm-amdo",
    "categoryEs": "Manufactura y Sistemas Operativos",
    "categoryEn": "Manufacturing & Industrial Ops",
    "clientEs": "Grupo AMDOSA (Planta de manufactura de envases)",
    "clientEn": "Grupo AMDOSA (Container manufacturing plant)",
    "title": "Control de mantenimiento en planta con códigos QR",
    "titleEn": "Plant maintenance control with QR codes",
    "summary": "Sistema para llevar el mantenimiento y las órdenes de trabajo en planta. Cambió los avisos por radio y las libretas por un flujo digital: un código QR pegado en cada máquina de inyección y soplado.",
    "summaryEn": "A system for plant maintenance and work orders. It replaced radio calls and paper notebooks with a digital flow built around a QR code stuck on each injection and blow-molding machine.",
    "featuresEs": [
      "Escaneo QR y despacho inmediato: El operador escanea el código en la máquina con su celular; el sistema detecta línea y turno e inicia un cronómetro SLA asignando al técnico disponible.",
      "Semáforo de tiempos de respuesta: Monitoreo visual con semáforo SLA: verde (< 5 min), ámbar (5-15 min) y rojo (> 15 min), con escalación automática si no se atiende la falla.",
      "Firma electrónica y bitácora de auditoría: Registro de causa raíz, refacciones utilizadas, evidencia fotográfica y firma digital del supervisor de Calidad para liberar el equipo bajo normas NOM-059 e ISO 9001.",
      "Resultado: Reducción del 68% en tiempo de respuesta a paros no programados y 100% de bitácoras listas para auditorías de calidad sin carpetas físicas."
    ],
    "featuresEn": [
      "QR code scanning and instant dispatch: Operators scan the machine QR code on their phone; the system identifies the equipment, line, and shift, starting an SLA timer and alerting available technicians.",
      "SLA countdown and alert thresholds: Visual response traffic light: green (< 5 min), amber (5-15 min), and red (> 15 min), with automated escalation if the stoppage is left unassigned.",
      "Electronic signature and audit trail: Logs root causes, replacement parts, photo evidence, and digital QA sign-offs before clearing the machine for production under NOM-059 and ISO 9001.",
      "Result: 68% reduction in unplanned downtime response times and 100% audit-ready digital logs without physical paper binders."
    ],
    "tags": [
      "Tauri (Rust)",
      "Capacitor",
      "Firebase Firestore",
      "Chart.js",
      "QR Code Engine",
      "Firma Digital"
    ],
    "images": [
      "/images/projects/crm-mantenimiento-dashboard.png",
      "/images/projects/crm-listado-sla.png",
      "/images/projects/crm-qr-scan.png",
      "/images/projects/crm-control-maquinas.png"
    ]
  },
  {
    "id": "cuadrilla-ia",
    "categoryEs": "Herramientas y Automatización",
    "categoryEn": "Tools & Automation",
    "clientEs": "Framework de desarrollo multi-asistente (SYNX LAB)",
    "clientEn": "Multi-assistant development framework (SYNX LAB)",
    "title": "Cuadrilla IA: un equipo de agentes de IA para desarrollo web",
    "titleEn": "Cuadrilla IA: a team of AI agents for web development",
    "summary": "Herramienta propia para trabajar el desarrollo web con Claude Code y Gemini / Antigravity CLI. Reparte las tareas grandes entre 15 agentes especializados y más de 100 skills de ingeniería.",
    "summaryEn": "Our own tool for web development with Claude Code and Gemini / Antigravity CLI. It splits big tasks across 15 specialized agents and 100+ engineering skills.",
    "featuresEs": [
      "Arquitectura basada en protocolo MCP: Implementa servidores MCP para delegación de tareas, inspección de proyectos y enrutamiento inteligente según la especialidad requerida.",
      "Aislamiento seguro con Git Worktrees: Cada agente que escribe código opera en un árbol de trabajo independiente (`git worktree`), evitando conflictos o modificaciones no autorizadas en la rama principal.",
      "Revisión cruzada y control de calidad: Flujo estructurado donde un modelo investiga o codifica y otro agente independiente revisa el código contra pruebas y especificaciones antes de solicitar la aprobación humana.",
      "Resultado: Desarrollo acelerado en entornos multiplataforma (Windows y macOS), optimización de tokens y revisión adversarial antes de cada commit."
    ],
    "featuresEn": [
      "MCP-driven modular architecture: Implements Model Context Protocol (MCP) servers for modular task delegation, codebase exploration, and capability routing.",
      "Safe code isolation via Git Worktrees: Agents author code within isolated git worktrees, preventing untrusted overwrites or merge collisions on the main working tree.",
      "Cross-model adversarial review: Structured pipelines where one assistant plans or codes while an independent agent validates against tests and design specs before final human sign-off.",
      "Result: Accelerated development on Windows and macOS, token efficiency, and automated adversarial quality gates before every commit."
    ],
    "tags": [
      "Protocolo MCP",
      "Multi-Agent Orchestration",
      "Antigravity CLI / Gemini",
      "Claude Code Plugin",
      "Git Worktrees",
      "Node.js"
    ],
    "images": [
      "/images/projects/cuadrilla-hero.svg"
    ]
  },
  {
    "id": "ferreteria-calandria",
    "categoryEs": "Manufactura y Sistemas Operativos",
    "categoryEn": "Manufacturing & Industrial Ops",
    "clientEs": "Comercio retail y distribución de ferretería",
    "clientEn": "Retail store and hardware distribution business",
    "title": "Ferretería La Calandria: punto de venta e inventario",
    "titleEn": "La Calandria hardware store: point of sale and inventory",
    "summary": "Sistema web para llevar el día a día de una ferretería: catálogo de artículos, existencias en bodega, ventas en mostrador y cálculo de utilidades.",
    "summaryEn": "A web system for the day-to-day of a hardware store: item catalog, warehouse stock, counter sales and profit calculation.",
    "featuresEs": [
      "Control de inventario y entradas/salidas: Seguimiento por código de barras, alertas automáticas de stock mínimo para evitar desabasto y registro detallado de compras a proveedores.",
      "Punto de venta y corte de caja: Módulo ágil de ventas de mostrador con generación de tickets, historial de transacciones y cálculo automático de corte de caja por turno.",
      "Respaldos y seguridad de datos: Generación y descarga de respaldos completos de la base de datos MySQL en un clic, asegurando la continuidad del negocio ante cualquier falla de hardware.",
      "Resultado: Control exacto de existencias en tiempo real, eliminación de descuadres al cierre diario y reducción del 60% en tiempo de atención en mostrador."
    ],
    "featuresEn": [
      "Stock management and movement logs: Barcode product tracking, automated minimum-stock replenishment alerts, and detailed supplier purchase documentation.",
      "POS checkout and daily register balancing: Fast counter sales module with receipt printing, transaction auditing, and automated shift-end cash drawer reconciliation.",
      "Automated backups and data resilience: One-click full MySQL database backup generation and download, ensuring business continuity against local hardware failures.",
      "Result: Precise real-time stock counts, elimination of cash discrepancies, and 60% faster customer checkout times."
    ],
    "tags": [
      "PHP",
      "MySQL",
      "JavaScript",
      "Bootstrap",
      "DataTables",
      "Select2"
    ],
    "images": [
      "/images/projects/ferreteria-dashboard.png",
      "/images/projects/ferreteria-inventario.png",
      "/images/projects/ferreteria-reportes.png",
      "/images/projects/ferreteria-respaldos.png"
    ]
  },
  {
    "id": "verano-cientifico",
    "categoryEs": "Plataformas Web y Corporativas",
    "categoryEn": "Web Platforms & Corporate",
    "clientEs": "Proyecto para TecNM / CENIDET en UPEMOR",
    "clientEn": "Project for TecNM / CENIDET at UPEMOR",
    "title": "Verano Científico: registro y programa de ponencias",
    "titleEn": "Verano Científico: registration and talk scheduling",
    "summary": "Actualización de la plataforma del Verano Internacional de Investigación Científica. Pasó a Laravel y Vue 3 con Inertia.js para manejar a cientos de investigadores, ponencias y sesiones.",
    "summaryEn": "A rebuild of the International Scientific Research Summer platform on Laravel and Vue 3 with Inertia.js, to coordinate researchers, papers and sessions.",
    "featuresEs": [
      "Directorio público y ponencias: Portal público para consulta de líneas de investigación, perfiles de investigadores participantes y descarga de memorias del evento.",
      "Panel administrativo seguro: Gestión de salas de presentación, asignación de horarios de exposición y control de asistencia con autenticación basada en roles.",
      "Arquitectura SPA sin API intermedia: Uso de Inertia.js para obtener la fluidez y velocidad de una Single Page Application con Vue 3 sin la sobrecarga de mantener APIs separadas.",
      "Resultado: Experiencia moderna y fluida para comités académicos y estudiantes, reduciendo los tiempos de registro y consulta de ponencias."
    ],
    "featuresEn": [
      "Public directory and academic papers: Public directory exploring active research tracks, participating academic profiles, and downloadable conference proceedings.",
      "Secure administrative coordination panel: Room scheduling, presentation time slot assignments, and participant attendance auditing secured by role-based authentication.",
      "Monolithic SPA architecture via Inertia.js: Leverages Inertia.js to deliver the fluid interactivity of a Vue 3 SPA while retaining Laravel’s robust server-side routing and security.",
      "Result: Fast and responsive experience for university committees and researchers, significantly reducing registration overhead."
    ],
    "tags": [
      "Laravel",
      "Vue 3",
      "Inertia.js",
      "Tailwind CSS",
      "MySQL",
      "Vite"
    ],
    "images": [
      "/images/projects/verano-portada.png",
      "/images/projects/verano-proceso.png",
      "/images/projects/verano-panel.png"
    ]
  },
  {
    "id": "sicae",
    "categoryEs": "Plataformas Web y Corporativas",
    "categoryEn": "Web Platforms & Corporate",
    "clientEs": "Proyecto de titulación en Ingeniería (UPEMOR)",
    "clientEn": "Engineering thesis project (UPEMOR)",
    "title": "SICAE: reportes de acoso escolar con seguimiento",
    "titleEn": "SICAE: school bullying reports with follow-up",
    "summary": "Plataforma web hecha como proyecto de titulación en ingeniería para dar seguimiento a casos de acoso escolar. Los estudiantes reportan incidentes de forma confidencial y el área de orientación escolar puede intervenir a tiempo.",
    "summaryEn": "A web platform built as an engineering thesis project to follow up on school bullying cases. Students report incidents confidentially, and counseling staff can step in early.",
    "featuresEs": [
      "Buzón de reporte anónimo y seguro: Los alumnos pueden registrar incidentes con detalles de lugar, hora e involucrados sin temor a represalias, generando un folio de seguimiento privado.",
      "Canal bidireccional cifrado: Comunicación en tiempo real entre el orientador y el denunciante anónimo para solicitar ampliación de datos y brindar apoyo emocional sin romper la identidad.",
      "Panel analítico e instrumentos periódicos: Métricas de incidencia por áreas del plantel, bitácora de resoluciones y aplicación de encuestas psicopedagógicas periódicas para medir el clima escolar.",
      "Resultado: Canal de confianza institucional que incrementó la detección temprana de casos y brindó trazabilidad formal a cada intervención."
    ],
    "featuresEn": [
      "Anonymous and confidential reporting inbox: Students report incidents with location, time, and witness details anonymously, receiving a private tracking token without exposure.",
      "Two-way encrypted communication channel: Encrypted real-time messaging between school counselors and anonymous students to request details and offer emotional support safely.",
      "Analytics dashboard and periodic assessments: Incident heatmaps by campus areas, resolution audit logs, and scheduled psychological questionnaires to evaluate school climate.",
      "Result: Trusted institutional reporting channel that improved early case detection and ensured accountable tracking for each intervention."
    ],
    "tags": [
      "React",
      "Laravel",
      "MySQL",
      "Chart.js",
      "WebSockets",
      "REST APIs"
    ],
    "images": [
      "/images/projects/sicae-login.jpg",
      "/images/projects/sicae-inteligencia.jpg",
      "/images/projects/sicae-preguntas.jpg",
      "/images/projects/sicae-usuarios.jpg"
    ]
  },
  {
    "id": "edutrivia",
    "categoryEs": "Plataformas Web y Corporativas",
    "categoryEn": "Web Platforms & Corporate",
    "clientEs": "Proyecto de innovación pedagógica (UPEMOR)",
    "clientEn": "Educational innovation project (UPEMOR)",
    "title": "Edutrivia: juegos para aprender programación",
    "titleEn": "Edutrivia: games for learning programming",
    "summary": "Plataforma web que convierte en juego el aprendizaje de conceptos de programación y ciencias de la computación. Está pensada para clases y talleres universitarios.",
    "summaryEn": "A web platform that turns programming and computer science concepts into games, built for university classes and workshops.",
    "featuresEs": [
      "Dinámicas lúdicas múltiples: Tableros temáticos tipo trivia por categorías de dificultad, carreras contra reloj, retos de memoria de conceptos y dinámica de ahorcado técnico.",
      "Puntuación y retroalimentación en vivo: Marcador en vivo, retroalimentación inmediata con explicación de la respuesta correcta y ranking de estudiantes al finalizar la partida.",
      "Resultado: Mayor retención de conceptos técnicos en evaluaciones de programación y dinamización de sesiones de estudio."
    ],
    "featuresEn": [
      "Multiple educational game modes: Trivia board game modes categorized by difficulty, timed speed rounds, technical memory card matching, and coding word games.",
      "Real-time scoring and instant feedback: Live leaderboards, immediate answer explanations reinforcing learning, and final classroom performance rankings.",
      "Result: Higher concept retention during computer science exams and enriched classroom engagement."
    ],
    "tags": [
      "PHP",
      "JavaScript ES6+",
      "HTML5",
      "CSS3",
      "Canvas API"
    ],
    "images": [
      "/images/projects/edutrivia-landing.png",
      "/images/projects/edutrivia-tablero.png",
      "/images/projects/edutrivia-memoria.png",
      "/images/projects/edutrivia-ahorcado.png"
    ]
  },
  {
    "id": "mcs",
    "categoryEs": "Plataformas Web y Corporativas",
    "categoryEn": "Web Platforms & Corporate",
    "clientEs": "Estudio de diseño digital (proyecto personal)",
    "clientEn": "Digital design studio (personal project)",
    "title": "Mexico Contemporary Studios",
    "titleEn": "Mexico Contemporary Studios",
    "summary": "Frontend experimental para un estudio de diseño digital. Lo hicimos para probar lo que se logra con las APIs nativas del navegador, sin librerías pesadas.",
    "summaryEn": "An experimental frontend for a digital design studio, built to try what native browser APIs can do without heavy libraries.",
    "featuresEs": [
      "View Transitions API nativa: Navegación fluida tipo aplicación nativa entre secciones mediante la nueva View Transitions API de CSS.",
      "Colorimetría en OKLCH y Container Queries: Uso de espacios de color perceptualmente uniformes OKLCH y adaptabilidad por contenedor en lugar de viewports rígidos.",
      "Resultado: 100/100 en todas las métricas de rendimiento y accesibilidad en Google Lighthouse, con más de 10 millones de visitas registradas."
    ],
    "featuresEn": [
      "Native View Transitions API: Native app-like smooth page and section transitions powered directly by the CSS View Transitions API.",
      "OKLCH color space and Container Queries: Employs perceptually uniform OKLCH color palettes and modular container queries instead of rigid media query breakpoints.",
      "Result: 100/100 scores across all Google Lighthouse metrics, surpassing 10 million global visitors."
    ],
    "tags": [
      "View Transitions API",
      "OKLCH",
      "Container Queries",
      "Cloudflare Pages"
    ],
    "images": [
      "/images/projects/mcs-preview.png"
    ],
    "demoUrl": "https://mexico-contemporary-studios.pages.dev"
  },
  {
    "id": "integralco",
    "categoryEs": "Plataformas Web y Corporativas",
    "categoryEn": "Web Platforms & Corporate",
    "clientEs": "Distribuidora de mobiliario corporativo y residencial",
    "clientEn": "Corporate and residential furniture distributor",
    "title": "IntegralCO: catálogo digital y cotizador de mobiliario",
    "titleEn": "IntegralCO: digital furniture catalog and quotes",
    "summary": "Catálogo digital para una distribuidora de mobiliario comercial que trabajaba solo con catálogos impresos. Permite consultar medidas y acabados y pedir una cotización rápida.",
    "summaryEn": "A digital catalog for a commercial furniture distributor that used to work only with printed catalogs. Customers check dimensions and finishes and ask for a quick quote.",
    "featuresEs": [
      "Filtrado dinámico y fichas técnicas: Navegación por líneas corporativas, sillería, escritorios ejecutivos y mamparas con fichas técnicas descargables en formato digital.",
      "Enlace instantáneo a cotización WhatsApp: Generación automática de mensajes con el código del producto y especificaciones seleccionadas para respuesta inmediata del equipo de ventas.",
      "Resultado: Reducción del 50% en el tiempo de elaboración de presupuestos y eliminación total del costo de impresión de catálogos físicos."
    ],
    "featuresEn": [
      "Dynamic filtering and technical datasheets: Browse executive desks, modular workstations, and ergonomic seating with downloadable technical spec sheets.",
      "Instant WhatsApp quote generation: Pre-fills product codes and chosen finishes into instant WhatsApp messages for the sales team to quote immediately.",
      "Result: 50% reduction in quotation turnaround time and elimination of recurring catalog printing expenses."
    ],
    "tags": [
      "JavaScript ES6+",
      "Cloudflare Pages",
      "Responsive Design",
      "WhatsApp API"
    ],
    "images": [
      "/images/projects/integralco-preview.png"
    ],
    "demoUrl": "https://integralco.pages.dev"
  },
  {
    "id": "sigue",
    "categoryEs": "Educación",
    "categoryEn": "Education",
    "clientEs": "Instituciones educativas",
    "clientEn": "Educational institutions",
    "title": "SIGUE: gestión escolar para varias instituciones",
    "titleEn": "SIGUE: school management for multiple institutions",
    "summary": "Sistema Integral de Gestión Universal Educativa. Plataforma web para que varias instituciones lleven su gestión escolar en un mismo lugar. Une el sistema SAINS con la contabilidad RIC y suma un espacio de clases, tareas y recursos parecido a Google Classroom.",
    "summaryEn": "Sistema Integral de Gestión Universal Educativa. A web platform where several institutions run their school management in one place. It joins the SAINS system with RIC accounting and adds a Google Classroom-style space for classes, assignments and resources.",
    "featuresEs": [
      "Varias instituciones en una sola plataforma: cada escuela trabaja con su propia gestión escolar.",
      "Clases, tareas y recursos en un espacio de aula virtual.",
      "Contabilidad conectada con RIC y preparación de alumnos con SAINS.",
      "Pagos con Mercado Pago, acceso con Google y reportes en Excel y PDF."
    ],
    "featuresEn": [
      "Several institutions on one platform, each school with its own school management.",
      "Classes, assignments and resources in a virtual classroom space.",
      "Accounting connected with RIC and student preparation through SAINS.",
      "Payments with Mercado Pago, Google sign-in and Excel and PDF reports."
    ],
    "tags": [
      "Laravel 12",
      "Inertia",
      "Vue 3",
      "Ant Design Vue",
      "Mercado Pago",
      "Socialite"
    ],
    "images": [
      "/images/projects/colaboracion/sigue-1.png",
      "/images/projects/colaboracion/sigue-2.png"
    ]
  },
  {
    "id": "sains-ceec",
    "categoryEs": "Educación",
    "categoryEn": "Education",
    "clientEs": "UAEM CEEC",
    "clientEn": "UAEM CEEC",
    "title": "SAINS: preparación para el examen de admisión",
    "titleEn": "SAINS: admission exam preparation",
    "summary": "Plataforma para que los aspirantes se preparen para su examen de admisión. Esta es la versión para UAEM CEEC: cursos, exámenes por materia, avance de estudio, certificados y pago en línea.",
    "summaryEn": "A platform for applicants to prepare for their admission exam. This is the UAEM CEEC version: courses, exams by subject, study progress, certificates and online payment.",
    "featuresEs": [
      "Cursos con clases y exámenes por materia.",
      "Estadísticas de avance y tiempo de estudio, y certificados.",
      "Pago en línea con Mercado Pago o ficha de pago, y cupones.",
      "Validación de CURP y exportación a Excel y CSV."
    ],
    "featuresEn": [
      "Courses with lessons and exams by subject.",
      "Progress and study-time statistics, plus certificates.",
      "Online payment with Mercado Pago or a payment slip, and coupons.",
      "CURP validation and export to Excel and CSV."
    ],
    "tags": [
      "Laravel 12",
      "Inertia",
      "Vue 3",
      "Ant Design Vue",
      "Mercado Pago"
    ],
    "images": [
      "/images/projects/colaboracion/sains-ceec-1.png",
      "/images/projects/colaboracion/sains-ceec-2.png"
    ]
  },
  {
    "id": "sains-bachillerato",
    "categoryEs": "Educación",
    "categoryEn": "Education",
    "clientEs": "Instituciones de nivel bachillerato",
    "clientEn": "High school level institutions",
    "title": "SAINS: versión para bachillerato",
    "titleEn": "SAINS: high school version",
    "summary": "La misma plataforma de preparación de SAINS, adaptada para bachillerato. Reúne cursos, exámenes, seguimiento del avance y pagos.",
    "summaryEn": "The same SAINS preparation platform, adapted for high school. It brings together courses, exams, progress tracking and payments.",
    "featuresEs": [
      "Cursos y exámenes adaptados al nivel bachillerato.",
      "Seguimiento del avance de cada estudiante.",
      "Pagos en línea con Mercado Pago."
    ],
    "featuresEn": [
      "Courses and exams adapted to the high school level.",
      "Progress tracking for each student.",
      "Online payments with Mercado Pago."
    ],
    "tags": [
      "Laravel 12",
      "Inertia",
      "Vue 3",
      "Ant Design Vue",
      "Mercado Pago"
    ],
    "images": [
      "/images/projects/colaboracion/sains-bachillerato-1.png",
      "/images/projects/colaboracion/sains-bachillerato-2.png"
    ]
  },
  {
    "id": "ric",
    "categoryEs": "Administración y finanzas",
    "categoryEn": "Administration & Finance",
    "clientEs": "Empresas y despachos con control contable",
    "clientEn": "Companies and firms with accounting control",
    "title": "RIC 2026: contabilidad y control financiero",
    "titleEn": "RIC 2026: accounting and financial control",
    "summary": "Sistema contable y de control financiero. Maneja cuentas, pólizas, nómina y documentos fiscales, con flujo de revisión y cierre.",
    "summaryEn": "An accounting and financial control system. It handles accounts, journal entries, payroll and tax documents, with a review and closing flow.",
    "featuresEs": [
      "Cuentas y cuentas fondeadoras, pólizas y movimientos con revisión, autorización y cierre.",
      "Abonos, nómina y documentos fiscales, incluido el doble IVA.",
      "Expedientes de personas con documentos y generación de RFC.",
      "Manejo de varias empresas y reportes en PDF y Excel."
    ],
    "featuresEn": [
      "Accounts and funding accounts, journal entries and movements with review, approval and closing.",
      "Payments, payroll and tax documents, including double VAT.",
      "People records with documents and RFC generation.",
      "Several companies in one system and PDF and Excel reports."
    ],
    "tags": [
      "Laravel 12",
      "Inertia",
      "Vue 3",
      "PrimeVue",
      "Tailwind CSS",
      "PhpSpreadsheet"
    ],
    "images": [
      "/images/projects/colaboracion/ric-1.png",
      "/images/projects/colaboracion/ric-2.png"
    ]
  },
  {
    "id": "ric-condominios",
    "categoryEs": "Administración y finanzas",
    "categoryEn": "Administration & Finance",
    "clientEs": "Administración de condominios",
    "clientEn": "Condominium administration",
    "title": "RIC Condominios: administración de condominios",
    "titleEn": "RIC Condominios: condominium administration",
    "summary": "Sistema para administrar un condominio: casas, condóminos, cuotas, pagos, incidencias e inventario de insumos, todo en un solo lugar.",
    "summaryEn": "A system to run a condominium: homes, residents, fees, payments, incidents and supply inventory, all in one place.",
    "featuresEs": [
      "Casas y condóminos con fotos y ubicación en mapa.",
      "Cuotas, estados de cuenta, pagos y pólizas de ingreso.",
      "Incidencias con seguimiento y gastos, e inventario de insumos con kárdex.",
      "Documentos en PDF desde plantillas y notificaciones push."
    ],
    "featuresEn": [
      "Homes and residents with photos and map location.",
      "Fees, account statements, payments and income entries.",
      "Incidents with follow-up and expenses, and supply inventory with kardex.",
      "PDF documents from templates and push notifications."
    ],
    "tags": [
      "Laravel 12",
      "Inertia",
      "Vue 3",
      "PrimeVue",
      "Ant Design Vue",
      "Leaflet",
      "Web Push"
    ],
    "images": [
      "/images/projects/colaboracion/ric-condominios-1.png",
      "/images/projects/colaboracion/ric-condominios-2.png"
    ]
  },
  {
    "id": "ventrack",
    "categoryEs": "Ventas y CRM",
    "categoryEn": "Sales & CRM",
    "clientEs": "Equipos de ventas y promotoría",
    "clientEn": "Sales and promotion teams",
    "title": "VENTRACK: seguimiento de visitas y ventas",
    "titleEn": "VENTRACK: visit and sales tracking",
    "summary": "Sistema para dar seguimiento en tiempo real a las visitas, la promoción y las ventas que hacen los promotores. También ayuda a gestionar la promotoría y los prospectos.",
    "summaryEn": "A system to follow, in real time, the visits, promotion and sales made by promoters. It also helps manage promotion work and prospects.",
    "featuresEs": [
      "Seguimiento en tiempo real de visitas, promoción y ventas.",
      "Gestión de promotoría y de prospectos.",
      "Reportes en Excel y PDF."
    ],
    "featuresEn": [
      "Real-time tracking of visits, promotion and sales.",
      "Promotion and prospect management.",
      "Excel and PDF reports."
    ],
    "tags": [
      "Laravel 12",
      "Inertia",
      "Vue 3",
      "TypeScript",
      "Ant Design Vue",
      "Tailwind CSS 4"
    ],
    "images": [
      "/images/projects/colaboracion/ventrack-1.png",
      "/images/projects/colaboracion/ventrack-2.png"
    ]
  },
  {
    "id": "survicos",
    "categoryEs": "Gobierno y regulación",
    "categoryEn": "Government & Regulation",
    "clientEs": "Comisión de Operación Sanitaria (COFEPRIS)",
    "clientEn": "Sanitary Operation Commission (COFEPRIS)",
    "title": "SURVICOS: visitas de verificación sanitaria",
    "titleEn": "SURVICOS: sanitary verification visits",
    "summary": "Sistema para la Comisión de Operación Sanitaria (COFEPRIS). Lleva el registro de las visitas de verificación, el dictamen sanitario y las resoluciones y sanciones.",
    "summaryEn": "A system for the Sanitary Operation Commission (COFEPRIS). It records verification visits, the sanitary opinion, and resolutions and sanctions.",
    "featuresEs": [
      "Registro de visitas de verificación.",
      "Dictamen sanitario y seguimiento de resoluciones y sanciones.",
      "Gráficas para ver el estado de los casos.",
      "Lectura de documentos PDF."
    ],
    "featuresEn": [
      "Record of verification visits.",
      "Sanitary opinion and follow-up of resolutions and sanctions.",
      "Charts to see the status of cases.",
      "PDF document reading."
    ],
    "tags": [
      "Laravel 13",
      "Inertia",
      "Vue 3",
      "TypeScript",
      "Ant Design Vue",
      "ECharts",
      "Tailwind CSS"
    ],
    "images": [
      "/images/projects/colaboracion/survicos-1.png",
      "/images/projects/colaboracion/survicos-2.png"
    ]
  },
  {
    "id": "sigam",
    "categoryEs": "Operación y mantenimiento",
    "categoryEn": "Operations & Maintenance",
    "clientEs": "Empresas con equipos en varias sucursales",
    "clientEn": "Companies with equipment across several branches",
    "title": "SIGAM 2026: gestión de mantenimiento",
    "titleEn": "SIGAM 2026: maintenance management",
    "summary": "Sistema para gestionar el mantenimiento de equipos. Reúne inventario por sucursal, planes programados, solicitudes, órdenes y tareas con responsables.",
    "summaryEn": "A system to manage equipment maintenance. It covers inventory by branch, scheduled plans, requests, work orders and tasks with assigned owners.",
    "featuresEs": [
      "Inventario de equipos por sucursal y ubicación, con código QR por equipo.",
      "Planes de mantenimiento programados, solicitudes y órdenes.",
      "Tareas con responsables y materiales, formatos y checklists.",
      "Notificaciones, reportes, bitácora de auditoría, roles y permisos."
    ],
    "featuresEn": [
      "Equipment inventory by branch and location, with a QR code per item.",
      "Scheduled maintenance plans, requests and work orders.",
      "Tasks with owners and materials, forms and checklists.",
      "Notifications, reports, audit log, roles and permissions."
    ],
    "tags": [
      "Laravel 12",
      "Inertia",
      "Vue 3",
      "Ant Design Vue",
      "Tailwind CSS",
      "Spatie Permission",
      "QR"
    ],
    "images": [
      "/images/projects/colaboracion/sigam-1.png",
      "/images/projects/colaboracion/sigam-2.png"
    ]
  },
  {
    "id": "sireh",
    "categoryEs": "Recursos humanos",
    "categoryEn": "Human Resources",
    "clientEs": "Áreas de recursos humanos",
    "clientEn": "Human resources departments",
    "title": "SIREH: administración de recursos humanos",
    "titleEn": "SIREH: human resources administration",
    "summary": "Sistema Integral de Recursos Humanos. Sirve para administrar expedientes, procesos de RH, documentos y reportes.",
    "summaryEn": "Sistema Integral de Recursos Humanos. It is used to manage employee records, HR processes, documents and reports.",
    "featuresEs": [
      "Expedientes del personal.",
      "Procesos de recursos humanos.",
      "Documentos con editor de texto integrado.",
      "Reportes en Excel y PDF."
    ],
    "featuresEn": [
      "Employee records.",
      "Human resources processes.",
      "Documents with a built-in text editor.",
      "Excel and PDF reports."
    ],
    "tags": [
      "Laravel 13",
      "Inertia 3",
      "Vue 3",
      "TypeScript",
      "Naive UI",
      "MySQL",
      "Tiptap"
    ],
    "images": [
      "/images/projects/colaboracion/sireh-1.png",
      "/images/projects/colaboracion/sireh-2.png"
    ]
  },
  {
    "id": "club",
    "categoryEs": "Plataformas y comunidad",
    "categoryEn": "Platforms & Community",
    "clientEs": "Plataforma de creadores y comunidad",
    "clientEn": "Creator and community platform",
    "title": "CLUB 2026: plataforma de creadores y comunidad",
    "titleEn": "CLUB 2026: creator and community platform",
    "summary": "Plataforma donde los creadores publican contenido y ofrecen suscripciones a su comunidad. Incluye perfiles verificados, publicaciones, chat en tiempo real y llamadas.",
    "summaryEn": "A platform where creators publish content and offer subscriptions to their community. It includes verified profiles, posts, real-time chat and calls.",
    "featuresEs": [
      "Perfiles de creador verificados y publicación de contenido.",
      "Suscripciones, monetización y panel de ganancias.",
      "Comunidad con publicaciones, comentarios y likes.",
      "Chat en tiempo real y llamadas."
    ],
    "featuresEn": [
      "Verified creator profiles and content publishing.",
      "Subscriptions, monetization and an earnings panel.",
      "Community with posts, comments and likes.",
      "Real-time chat and calls."
    ],
    "tags": [
      "Laravel 12",
      "Laravel Reverb",
      "Inertia",
      "Vue 3",
      "Pinia",
      "PrimeVue",
      "Tailwind CSS"
    ],
    "images": [
      "/images/projects/colaboracion/club-1.png",
      "/images/projects/colaboracion/club-2.png"
    ]
  }
]
