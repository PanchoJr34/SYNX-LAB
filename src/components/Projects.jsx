import { useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { X, ArrowUpRight, Lock, Maximize2 } from 'lucide-react'
import { useAppSettings } from '../context/AppSettings'

const CATEGORIES = [
  { id: 'all', labelEs: 'Todos los proyectos', labelEn: 'All projects' },
  { id: 'industrial', labelEs: 'Manufactura y Sistemas Operativos', labelEn: 'Manufacturing & Industrial Ops' },
  { id: 'web', labelEs: 'Plataformas Web y Corporativas', labelEn: 'Web Platforms & Corporate' },
  { id: 'ia', labelEs: 'Herramientas y Automatización', labelEn: 'Tools & Automation' },
]

const PROJECTS = [
  {
    id: 'checklist-almacen-embarques',
    category: 'industrial',
    title: 'Checklist de Almacén y Embarques: Sistema de Doble Escaneo y Trazabilidad',
    titleEn: 'Warehouse & Shipping Checklist: Dual-Scan & Pallet Traceability System',
    client: 'Grupo AMDOSA (Almacén Central y Embarques)',
    clientEn: 'Grupo AMDOSA (Central Warehouse & Shipping)',
    images: [
      '/images/projects/almacen-escanear-pt.png',
      '/images/projects/almacen-detalle-salida.png',
      '/images/projects/almacen-movimientos-trazabilidad.png',
    ],
    overview:
      'Sistema integral multiplataforma (servidor local en Python, aplicación de escritorio en Windows y app Android para tabletas) diseñado para garantizar cero errores en el despacho de tarimas hacia clientes farmacéuticos. Procesa digitalmente las hojas "Entrega a Cliente", orquesta un protocolo obligatorio de doble escaneo físico por tarima y valida la transición a la zona de EMBARQUE con folios inalterables.',
    overviewEn:
      'Cross-platform enterprise system (local Python server, Windows desktop app, and Android tablet app) engineered to eliminate dispatch errors for pharmaceutical client shipments. Digitally digests "Customer Delivery" manifests, enforces a physical dual-scan protocol per pallet, and verifies movement into the SHIPPING zone with tamper-evident audit folios.',
    details: [
      {
        heading: 'Ingesta digital y extracción OCR de PDFs',
        headingEn: 'Digital intake and Tesseract OCR parsing',
        text: 'Carga automática de las hojas "Entrega a Cliente" generadas por Planeación. Cuando el formato viene en papel o escaneado físicamente, un motor OCR basado en Tesseract extrae automáticamente los folios, lotes, productos y números de tarimas asignadas.',
        textEn: 'Automated parsing of planning manifests. For physical scans, an integrated Tesseract OCR engine extracts order IDs, batch numbers, item descriptions, and assigned pallet quantities.',
      },
      {
        heading: 'Protocolo de doble escaneo y pase a EMBARQUE',
        headingEn: 'Enforced dual-scan and SHIPPING handoff',
        text: 'Cada tarima requiere dos lecturas independientes (1er y 2º escaneo con pistolas Bluetooth o cámara) para verificar cantidad y lote. Al completar el 2º escaneo, se exige la lectura del código de zona EMBARQUE para autorizar su salida del almacén.',
        textEn: 'Each pallet mandates two distinct scan verifications (1st and 2nd pass via Bluetooth barcode guns or camera). Once verified, scanning the physical SHIPPING zone barcode is required to clear the pallet for vehicle loading.',
      },
      {
        heading: 'Reportes foliados y bitácora inalterable',
        headingEn: 'Audit-proof folios and locked activity log',
        text: 'Al finalizar el formato, el sistema genera de forma autónoma el reporte oficial foliado ESC-AAAAMMDD-... en PDF y Excel con códigos QR y de barras. La base de datos SQLite con réplica en Google Cloud Firestore mantiene una bitácora protegida contra borrado o edición manual.',
        textEn: 'Completing an order generates official ESC-AAAAMMDD-... PDF and Excel audit manifests with embedded QR and barcodes. An offline-first SQLite database mirrored to Cloud Firestore ensures an append-only, tamper-proof activity ledger.',
      },
    ],
    impact: 'Cero tarimas despachadas con lote incorrecto, 100% de trazabilidad operativa desde planta hasta el andén de carga y digitalización de reportes de salida en almacén.',
    impactEn: 'Zero misrouted batches shipped to clients, 100% end-to-end traceability from plant floor to shipping dock, and total digitization of dispatch records.',
    stack: ['Python (Flask / Waitress)', 'SQLite (Offline-First)', 'Google Cloud Firestore', 'Tesseract OCR', 'Electron', 'Android (Capacitor)', 'ReportLab', 'ExcelJS'],
  },
  {
    id: 'checklist-calidad',
    category: 'industrial',
    title: 'Checklist de Calidad: Control de Inspección de Producto Terminado (PT)',
    titleEn: 'Quality Checklist: Finished Goods Inspection & Pallet Tracking (PT)',
    client: 'Grupo AMDOSA (Planta de manufactura farmacéutica)',
    clientEn: 'Grupo AMDOSA (Pharmaceutical manufacturing plant)',
    images: ['/images/projects/checklist-pt-scan.png', '/images/projects/checklist-pt-modes.png'],
    overview:
      'Sistema multiplataforma (escritorio Windows y tabletas Android) diseñado para reemplazar las hojas físicas de inspección en papel (formato FOR-GC-056-00). Permite a los inspectores de calidad y personal de embarques registrar en tiempo real las cajas que conforman cada tarima mediante escáneres de código de barras Bluetooth.',
    overviewEn:
      'Cross-platform system (Windows desktop and Android tablets) built to replace manual paper inspection sheets (form FOR-GC-056-00). Quality inspectors and warehouse teams scan finished goods barcode labels via Bluetooth to register each pallet in real time.',
    details: [
      {
        heading: 'Escaneo y validación de cajas',
        headingEn: 'Barcode scanning and validation',
        text: 'Lectura de etiquetas de producto con lectores Bluetooth en modo teclado. Valida estructura de código, alerta de inmediato si se intenta mezclar una caja de otro lote y bloquea códigos duplicados.',
        textEn: 'Bluetooth barcode capture with format validation. Automatically detects duplicate box scans and alerts if a different production batch is mixed into the pallet.',
      },
      {
        heading: 'Tarimas automáticas y doble modalidad',
        headingEn: 'Automated pallet logic and dual modes',
        text: 'Agrupación automática a 24 cajas por tarima. Incluye "Modo Planta" para líneas continuas y "Modo Embarque" con múltiples lotes activos en paralelo.',
        textEn: 'Automatic grouping at 24 boxes per pallet. Supports Floor Mode for active manufacturing lines and Shipping Mode for simultaneous multi-batch shipments.',
      },
      {
        heading: 'Resiliencia offline y sincronización cloud',
        headingEn: 'Offline-first resilience and cloud sync',
        text: 'Base de datos SQLite local para seguir operando sin señal de Wi-Fi en bodega. Al reconectar, sincroniza con Firebase Firestore y exporta reportes en Excel e impresión de checklist.',
        textEn: 'Local SQLite engine allows uninterrupted operation in plant blind spots. Automatically synchronizes with Firebase Firestore and exports Excel reports and printable checklists.',
      },
    ],
    impact: '100% eliminación del papel en piso, 0 discrepancias en conteos de inventario y trazabilidad por caja para auditorías.',
    impactEn: '100% paperless shop floor, zero box count discrepancies, and individual unit traceability for quality audits.',
    stack: ['Electron', 'Capacitor', 'JavaScript ES6+', 'Firebase Firestore', 'SQLite', 'Bluetooth Barcode API', 'ExcelJS'],
  },
  {
    id: 'psicometricos-amdo',
    category: 'web',
    title: 'Plataforma Corporativa de Evaluaciones Psicométricas y NOM-035',
    titleEn: 'Corporate Psychometric Evaluation Suite & NOM-035 Compliance',
    client: 'Grupo AMDOSA (Recursos Humanos y Desarrollo Organizacional)',
    clientEn: 'Grupo AMDOSA (Human Resources & Organizational Development)',
    images: ['/images/projects/psicometricos-amdo.png'],
    overview:
      'Suite web integral desarrollada para centralizar la aplicación de baterías psicométricas, evaluaciones técnicas de aptitud y el cumplimiento obligatorio de la norma oficial mexicana NOM-035-STPS-2018 (Guía de Referencia II) para factores de riesgo psicosocial en centros de trabajo.',
    overviewEn:
      'Comprehensive enterprise web suite developed to centralize psychometric testing, technical skill evaluations, and mandatory compliance with Mexican standard NOM-035-STPS-2018 for workplace psychosocial risk assessment.',
    details: [
      {
        heading: 'Instrumentos psicométricos y técnicos integrados',
        headingEn: 'Integrated psychometric and technical instruments',
        text: 'Cuestionario oficial NOM-035 Guía II, prueba de personalidad modelo Big 5 (OCEAN), test de razonamiento lógico/abstracto y examen técnico de programación y bases de datos para perfiles de TI.',
        textEn: 'Official NOM-035 Guide II questionnaire, Big 5 (OCEAN) personality test, abstract/logical reasoning series, and technical coding/SQL assessments for IT candidates.',
      },
      {
        heading: 'Supervisión y Proctoring anti-fraude',
        headingEn: 'Anti-cheat supervision and proctoring engine',
        text: 'Detección automática de cambio de pestaña o pérdida de foco en pantalla, bloqueo de copiado e inspección de código, marcas de agua con token por candidato y bloqueo tras incidencias.',
        textEn: 'Real-time tab-switching and focus loss detection, clipboard and right-click blocking, dynamic token watermarking, and automated exam lockdown upon repeat infractions.',
      },
      {
        heading: 'Panel de Recursos Humanos y expedientes',
        headingEn: 'HR administrative panel and digital records',
        text: 'Generación dinámica de enlaces seguros por token y códigos QR, expedientes individuales con diagnóstico automatizado e indicadores ejecutivos listos para inspecciones laborales.',
        textEn: 'Dynamic tokenized URLs and QR access codes, digital candidate profiles with automated diagnostic summaries, and audit-ready records for labor compliance inspections.',
      },
    ],
    impact: 'Reducción del 75% en tiempos de evaluación a candidatos y cumplimiento normativo blindado ante la STPS sin archiveros físicos.',
    impactEn: '75% reduction in candidate evaluation turnaround and bulletproof labor compliance documentation without physical paperwork.',
    stack: ['React 18', 'Vite', 'Tailwind CSS', 'Lucide React', 'QR Token Engine', 'Proctoring System'],
  },
  {
    id: 'web-amdo',
    category: 'web',
    title: 'Grupo AMDO: Portal Corporativo y Catálogo Industrial Farmacéutico',
    titleEn: 'Grupo AMDO: Corporate Portal and Pharmaceutical Industrial Catalog',
    client: 'Grupo AMDOSA (Manufactura de envases y tapas PEAD / PEBD)',
    clientEn: 'Grupo AMDOSA (HDPE / LDPE pharmaceutical packaging manufacturing)',
    images: ['/images/projects/amdo-portal-actual.png'],
    overview:
      'Portal web corporativo y catálogo de producto de alta velocidad para Grupo AMDO, fabricante especializado en envases plásticos y tapas para la industria farmacéutica y del cuidado de la salud bajo certificación ISO 9001:2015.',
    overviewEn:
      'High-performance corporate web portal and industrial product catalog for Grupo AMDO, a precision manufacturer of plastic containers and caps for pharmaceutical and healthcare sectors under ISO 9001:2015 certification.',
    details: [
      {
        heading: 'Catálogo de envases farmacéuticos',
        headingEn: 'Pharmaceutical packaging catalog',
        text: 'Exploración interactiva de frascos pastilleros PEAD y tapas cap-to-cap PEBD, con filtrado por capacidad (ml/cc), tipo de cuello y ficha técnica descargable.',
        textEn: 'Interactive catalog of HDPE pill bottles and LDPE cap-to-cap closures, with technical filtering by capacity, neck dimensions, and downloadable specs.',
      },
      {
        heading: 'Panel de vacantes de Recursos Humanos',
        headingEn: 'HR recruitment and job board management',
        text: 'Módulo privado para publicación y edición de vacantes operativas y técnicas, con recepción directa de postulaciones y validación de currículums.',
        textEn: 'Private dashboard for publishing and managing production and technical job openings, with structured application intake and resume filtering.',
      },
      {
        heading: 'Sincronización regulatoria oficial',
        headingEn: 'Official regulatory notice integration',
        text: 'Sincronización automatizada de alertas sanitarias y avisos de COFEPRIS para garantizar cumplimiento normativo y transparencia institucional ante clientes de la industria médica.',
        textEn: 'Automated synchronization of official COFEPRIS sanitary alerts to maintain strict regulatory transparency for healthcare enterprise clients.',
      },
    ],
    impact: '+140% de incremento en captación de prospectos calificados y presencia digital a la altura de auditorías farmacéuticas globales.',
    impactEn: '+140% increase in qualified inbound B2B inquiries and a digital brand ready for multinational pharmaceutical audits.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Firebase Firestore', 'Hosting Neubox', 'ISO 9001:2015'],
    demoUrl: 'https://grupoamdo.com/',
  },
  {
    id: 'cydamdo',
    category: 'web',
    title: 'CYDAMDO: Plataforma Comercial de Soluciones Tecnológicas y Cómputo',
    titleEn: 'CYDAMDO: Commercial Platform for Enterprise IT Solutions & Hardware',
    client: 'Comercializadora y Distribuidora AMDO (CYDAMDO)',
    clientEn: 'AMDO Trading and Distribution (CYDAMDO)',
    images: ['/images/projects/cydamdo-portal-actual.png'],
    overview:
      'Plataforma digital para la división de tecnología corporativa de Grupo AMDO. Diseñada para la distribución, arrendamiento y mantenimiento de equipo de cómputo corporativo, multifuncionales de alta producción y servicios gestionados de infraestructura de TI.',
    overviewEn:
      'Enterprise digital platform for Grupo AMDO’s corporate technology division. Designed for the distribution, leasing, and maintenance of enterprise PC fleets, high-volume multifunction printers, and managed IT infrastructure.',
    details: [
      {
        heading: 'Catálogo de marcas oficiales',
        headingEn: 'Official brand partnership catalog',
        text: 'Equipamiento empresarial de marcas globales: multifuncionales Ricoh serie Color y Monocromático, computadoras y estaciones de trabajo Dell y Lenovo.',
        textEn: 'Enterprise hardware distribution featuring official partnerships with Ricoh (Color/Mono multifunction), Dell workstations, and Lenovo business PCs.',
      },
      {
        heading: 'Modelos de arrendamiento y pólizas',
        headingEn: 'Leasing models and service level agreements',
        text: 'Estructuración de planes mensuales flexibles de arrendamiento con consumibles incluidos, refacciones originales y cobertura técnica en sitio para Morelos y zona metropolitana.',
        textEn: 'Flexible monthly leasing packages with consumables, genuine spare parts, and on-site technical maintenance coverage across Morelos and surrounding areas.',
      },
      {
        heading: 'Cotizador y canal directo de soporte',
        headingEn: 'Instant quotation and direct support channels',
        text: 'Canal de contacto instantáneo para cotizaciones B2B conectado directamente a WhatsApp corporativo y mesa de ayuda 24/7.',
        textEn: 'Instant B2B quotation workflows connected directly to corporate WhatsApp Business channels and 24/7 technical helpdesk.',
      },
    ],
    impact: 'Disponibilidad comercial 24/7 y aceleración del ciclo de cotización técnica de equipo para licitaciones y empresas privadas.',
    impactEn: '24/7 commercial availability, shrinking hardware quote turnaround from days to minutes for corporate procurement teams.',
    stack: ['HTML5 Moderno', 'CSS3 / Grid', 'JavaScript ES6+', 'Hosting Neubox', 'WhatsApp Business API'],
    demoUrl: 'https://cydamdo.com/',
  },
  {
    id: 'crm-amdo',
    category: 'industrial',
    title: 'CRM de Mantenimiento y Producción con Trazabilidad SLA',
    titleEn: 'Plant Maintenance and Production CRM with SLA Tracking',
    client: 'Grupo AMDOSA (Planta de manufactura de envases)',
    clientEn: 'Grupo AMDOSA (Container manufacturing plant)',
    images: [
      '/images/projects/crm-mantenimiento-dashboard.png',
      '/images/projects/crm-listado-sla.png',
      '/images/projects/crm-qr-scan.png',
      '/images/projects/crm-control-maquinas.png',
    ],
    overview:
      'Sistema integral de gestión de mantenimiento industrial y órdenes de trabajo en planta. Reemplazó los reportes informales por radios o libretas por un flujo digital estandarizado con códigos QR adheridos a cada máquina de inyección y soplado.',
    overviewEn:
      'Comprehensive shop-floor industrial maintenance and work-order management system. Replaced informal radio calls and paper shift logs with a standardized digital workflow linked to QR codes on each machine.',
    details: [
      {
        heading: 'Escaneo QR y despacho inmediato',
        headingEn: 'QR code scanning and instant dispatch',
        text: 'El operador escanea el código en la máquina con su celular; el sistema detecta línea y turno e inicia un cronómetro SLA asignando al técnico disponible.',
        textEn: 'Operators scan the machine QR code on their phone; the system identifies the equipment, line, and shift, starting an SLA timer and alerting available technicians.',
      },
      {
        heading: 'Semáforo de tiempos de respuesta',
        headingEn: 'SLA countdown and alert thresholds',
        text: 'Monitoreo visual con semáforo SLA: verde (< 5 min), ámbar (5-15 min) y rojo (> 15 min), con escalación automática si no se atiende la falla.',
        textEn: 'Visual response traffic light: green (< 5 min), amber (5-15 min), and red (> 15 min), with automated escalation if the stoppage is left unassigned.',
      },
      {
        heading: 'Firma electrónica y bitácora de auditoría',
        headingEn: 'Electronic signature and audit trail',
        text: 'Registro de causa raíz, refacciones utilizadas, evidencia fotográfica y firma digital del supervisor de Calidad para liberar el equipo bajo normas NOM-059 e ISO 9001.',
        textEn: 'Logs root causes, replacement parts, photo evidence, and digital QA sign-offs before clearing the machine for production under NOM-059 and ISO 9001.',
      },
    ],
    impact: 'Reducción del 68% en tiempo de respuesta a paros no programados y 100% de bitácoras listas para auditorías de calidad sin carpetas físicas.',
    impactEn: '68% reduction in unplanned downtime response times and 100% audit-ready digital logs without physical paper binders.',
    stack: ['Tauri (Rust)', 'Capacitor', 'Firebase Firestore', 'Chart.js', 'QR Code Engine', 'Firma Digital'],
  },
  {
    id: 'cuadrilla-ia',
    category: 'ia',
    title: 'Cuadrilla IA: Orquestación Multiagente para Ingeniería Web',
    titleEn: 'Cuadrilla IA: Multi-Agent Orchestration for Web Engineering',
    client: 'Framework de desarrollo multi-asistente (SYNX LAB)',
    clientEn: 'Multi-assistant development framework (SYNX LAB)',
    images: ['/images/projects/cuadrilla-hero.svg'],
    overview:
      'Herramienta de orquestación de agentes autónomos diseñada para potenciar flujos de desarrollo web profesional con Claude Code y Gemini / Antigravity CLI. Distribuye tareas complejas entre 15 agentes especializados y más de 100 skills de ingeniería.',
    overviewEn:
      'Autonomous agent orchestration framework designed for professional web development with Claude Code and Gemini / Antigravity CLI. Distributes complex workloads across 15 specialized agents and 100+ engineering skills.',
    details: [
      {
        heading: 'Arquitectura basada en protocolo MCP',
        headingEn: 'MCP-driven modular architecture',
        text: 'Implementa servidores MCP para delegación de tareas, inspección de proyectos y enrutamiento inteligente según la especialidad requerida.',
        textEn: 'Implements Model Context Protocol (MCP) servers for modular task delegation, codebase exploration, and capability routing.',
      },
      {
        heading: 'Aislamiento seguro con Git Worktrees',
        headingEn: 'Safe code isolation via Git Worktrees',
        text: 'Cada agente que escribe código opera en un árbol de trabajo independiente (`git worktree`), evitando conflictos o modificaciones no autorizadas en la rama principal.',
        textEn: 'Agents author code within isolated git worktrees, preventing untrusted overwrites or merge collisions on the main working tree.',
      },
      {
        heading: 'Revisión cruzada y control de calidad',
        headingEn: 'Cross-model adversarial review',
        text: 'Flujo estructurado donde un modelo investiga o codifica y otro agente independiente revisa el código contra pruebas y especificaciones antes de solicitar la aprobación humana.',
        textEn: 'Structured pipelines where one assistant plans or codes while an independent agent validates against tests and design specs before final human sign-off.',
      },
    ],
    impact: 'Desarrollo acelerado en entornos multiplataforma (Windows y macOS), optimización de tokens y revisión adversarial antes de cada commit.',
    impactEn: 'Accelerated development on Windows and macOS, token efficiency, and automated adversarial quality gates before every commit.',
    stack: ['Protocolo MCP', 'Multi-Agent Orchestration', 'Antigravity CLI / Gemini', 'Claude Code Plugin', 'Git Worktrees', 'Node.js'],
  },
  {
    id: 'ferreteria-calandria',
    category: 'industrial',
    title: 'Ferretería La Calandria: Sistema de Gestión Comercial e Inventarios',
    titleEn: 'La Calandria: Retail Store Management and Inventory Control',
    client: 'Comercio retail y distribución de ferretería',
    clientEn: 'Retail store and hardware distribution business',
    images: [
      '/images/projects/ferreteria-dashboard.png',
      '/images/projects/ferreteria-inventario.png',
      '/images/projects/ferreteria-reportes.png',
      '/images/projects/ferreteria-respaldos.png',
    ],
    overview:
      'Sistema web de gestión integral desarrollado para centralizar la operación diaria de una ferretería comercial: administración del catálogo de artículos, control de existencias en bodega, registro de ventas en mostrador y cálculo de utilidades.',
    overviewEn:
      'All-in-one commercial web system developed to centralize retail hardware store operations: catalog management, warehouse stock control, counter sales checkout, and profit reporting.',
    details: [
      {
        heading: 'Control de inventario y entradas/salidas',
        headingEn: 'Stock management and movement logs',
        text: 'Seguimiento por código de barras, alertas automáticas de stock mínimo para evitar desabasto y registro detallado de compras a proveedores.',
        textEn: 'Barcode product tracking, automated minimum-stock replenishment alerts, and detailed supplier purchase documentation.',
      },
      {
        heading: 'Punto de venta y corte de caja',
        headingEn: 'POS checkout and daily register balancing',
        text: 'Módulo ágil de ventas de mostrador con generación de tickets, historial de transacciones y cálculo automático de corte de caja por turno.',
        textEn: 'Fast counter sales module with receipt printing, transaction auditing, and automated shift-end cash drawer reconciliation.',
      },
      {
        heading: 'Respaldos y seguridad de datos',
        headingEn: 'Automated backups and data resilience',
        text: 'Generación y descarga de respaldos completos de la base de datos MySQL en un clic, asegurando la continuidad del negocio ante cualquier falla de hardware.',
        textEn: 'One-click full MySQL database backup generation and download, ensuring business continuity against local hardware failures.',
      },
    ],
    impact: 'Control exacto de existencias en tiempo real, eliminación de descuadres al cierre diario y reducción del 60% en tiempo de atención en mostrador.',
    impactEn: 'Precise real-time stock counts, elimination of cash discrepancies, and 60% faster customer checkout times.',
    stack: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap', 'DataTables', 'Select2'],
  },
  {
    id: 'verano-cientifico',
    category: 'web',
    title: 'Verano Científico: Plataforma de Gestión e Investigación Académica',
    titleEn: 'Verano Científico: Academic Research Management Platform',
    client: 'Proyecto para TecNM / CENIDET en UPEMOR',
    clientEn: 'Project for TecNM / CENIDET at UPEMOR',
    images: [
      '/images/projects/verano-portada.png',
      '/images/projects/verano-proceso.png',
      '/images/projects/verano-panel.png',
    ],
    overview:
      'Modernización tecnológica completa de la plataforma del Verano Internacional de Investigación Científica. Migración integral a una arquitectura moderna con Laravel y Vue 3 sobre Inertia.js para gestionar cientos de investigadores, ponencias y sesiones.',
    overviewEn:
      'Complete technological modernization of the International Scientific Research Summer platform. End-to-end migration to a modern Laravel and Vue 3 architecture via Inertia.js to coordinate researchers, papers, and sessions.',
    details: [
      {
        heading: 'Directorio público y ponencias',
        headingEn: 'Public directory and academic papers',
        text: 'Portal público para consulta de líneas de investigación, perfiles de investigadores participantes y descarga de memorias del evento.',
        textEn: 'Public directory exploring active research tracks, participating academic profiles, and downloadable conference proceedings.',
      },
      {
        heading: 'Panel administrativo seguro',
        headingEn: 'Secure administrative coordination panel',
        text: 'Gestión de salas de presentación, asignación de horarios de exposición y control de asistencia con autenticación basada en roles.',
        textEn: 'Room scheduling, presentation time slot assignments, and participant attendance auditing secured by role-based authentication.',
      },
      {
        heading: 'Arquitectura SPA sin API intermedia',
        headingEn: 'Monolithic SPA architecture via Inertia.js',
        text: 'Uso de Inertia.js para obtener la fluidez y velocidad de una Single Page Application con Vue 3 sin la sobrecarga de mantener APIs separadas.',
        textEn: 'Leverages Inertia.js to deliver the fluid interactivity of a Vue 3 SPA while retaining Laravel’s robust server-side routing and security.',
      },
    ],
    impact: 'Experiencia moderna y fluida para comités académicos y estudiantes, reduciendo los tiempos de registro y consulta de ponencias.',
    impactEn: 'Fast and responsive experience for university committees and researchers, significantly reducing registration overhead.',
    stack: ['Laravel', 'Vue 3', 'Inertia.js', 'Tailwind CSS', 'MySQL', 'Vite'],
  },
  {
    id: 'sicae',
    category: 'web',
    title: 'SICAE: Plataforma para Prevención y Atención del Acoso Escolar',
    titleEn: 'SICAE: School Bullying Prevention and Incident Tracking Platform',
    client: 'Proyecto de titulación en Ingeniería (UPEMOR)',
    clientEn: 'Engineering thesis project (UPEMOR)',
    images: [
      '/images/projects/sicae-login.jpg',
      '/images/projects/sicae-inteligencia.jpg',
      '/images/projects/sicae-bitacora.png',
      '/images/projects/sicae-usuarios.jpg',
    ],
    overview:
      'Plataforma web desarrollada como proyecto de titulación en ingeniería para dar seguimiento a casos de acoso escolar. Ofrece a los estudiantes un entorno seguro para reportar incidencias de forma confidencial y a los departamentos de orientación escolar las herramientas para intervenir oportunamente.',
    overviewEn:
      'Web platform developed as an engineering capstone to monitor and resolve school bullying incidents. Provides students with a secure environment for confidential reporting and gives counseling staff tools for prompt intervention.',
    details: [
      {
        heading: 'Buzón de reporte anónimo y seguro',
        headingEn: 'Anonymous and confidential reporting inbox',
        text: 'Los alumnos pueden registrar incidentes con detalles de lugar, hora e involucrados sin temor a represalias, generando un folio de seguimiento privado.',
        textEn: 'Students report incidents with location, time, and witness details anonymously, receiving a private tracking token without exposure.',
      },
      {
        heading: 'Canal bidireccional cifrado',
        headingEn: 'Two-way encrypted communication channel',
        text: 'Comunicación en tiempo real entre el orientador y el denunciante anónimo para solicitar ampliación de datos y brindar apoyo emocional sin romper la identidad.',
        textEn: 'Encrypted real-time messaging between school counselors and anonymous students to request details and offer emotional support safely.',
      },
      {
        heading: 'Panel analítico e instrumentos periódicos',
        headingEn: 'Analytics dashboard and periodic assessments',
        text: 'Métricas de incidencia por áreas del plantel, bitácora de resoluciones y aplicación de encuestas psicopedagógicas periódicas para medir el clima escolar.',
        textEn: 'Incident heatmaps by campus areas, resolution audit logs, and scheduled psychological questionnaires to evaluate school climate.',
      },
    ],
    impact: 'Canal de confianza institucional que incrementó la detección temprana de casos y brindó trazabilidad formal a cada intervención.',
    impactEn: 'Trusted institutional reporting channel that improved early case detection and ensured accountable tracking for each intervention.',
    stack: ['React', 'Laravel', 'MySQL', 'Chart.js', 'WebSockets', 'REST APIs'],
  },
  {
    id: 'edutrivia',
    category: 'web',
    title: 'Edutrivia: Plataforma Interactiva de Aprendizaje Gamificado',
    titleEn: 'Edutrivia: Gamified Interactive Web Learning Platform',
    client: 'Proyecto de innovación pedagógica (UPEMOR)',
    clientEn: 'Educational innovation project (UPEMOR)',
    images: [
      '/images/projects/edutrivia-landing.png',
      '/images/projects/edutrivia-tablero.png',
      '/images/projects/edutrivia-memoria.png',
      '/images/projects/edutrivia-ahorcado.png',
    ],
    overview:
      'Plataforma web orientada a la gamificación del aprendizaje de conceptos técnicos de programación y ciencias computacionales, diseñada para clases y talleres universitarios interactivos.',
    overviewEn:
      'Web-based gamified educational platform designed to reinforce technical programming concepts and computer science principles for interactive university classrooms.',
    details: [
      {
        heading: 'Dinámicas lúdicas múltiples',
        headingEn: 'Multiple educational game modes',
        text: 'Tableros temáticos tipo trivia por categorías de dificultad, carreras contra reloj, retos de memoria de conceptos y dinámica de ahorcado técnico.',
        textEn: 'Trivia board game modes categorized by difficulty, timed speed rounds, technical memory card matching, and coding word games.',
      },
      {
        heading: 'Puntuación y retroalimentación en vivo',
        headingEn: 'Real-time scoring and instant feedback',
        text: 'Marcador en vivo, retroalimentación inmediata con explicación de la respuesta correcta y ranking de estudiantes al finalizar la partida.',
        textEn: 'Live leaderboards, immediate answer explanations reinforcing learning, and final classroom performance rankings.',
      },
    ],
    impact: 'Mayor retención de conceptos técnicos en evaluaciones de programación y dinamización de sesiones de estudio.',
    impactEn: 'Higher concept retention during computer science exams and enriched classroom engagement.',
    stack: ['PHP', 'JavaScript ES6+', 'HTML5', 'CSS3', 'Canvas API'],
  },
  {
    id: 'mcs',
    category: 'web',
    title: 'Mexico Contemporary Studios',
    titleEn: 'Mexico Contemporary Studios',
    client: 'Estudio de diseño digital (proyecto personal)',
    clientEn: 'Digital design studio (personal project)',
    images: ['/images/projects/mcs-preview.png'],
    overview:
      'Frontend experimental de alto rendimiento para un estudio de diseño digital. Construido para demostrar el potencial de las APIs web nativas más avanzadas sin librerías pesadas.',
    overviewEn:
      'High-performance experimental frontend for a digital design studio. Built to showcase cutting-edge native web APIs without bloated dependencies.',
    details: [
      {
        heading: 'View Transitions API nativa',
        headingEn: 'Native View Transitions API',
        text: 'Navegación fluida tipo aplicación nativa entre secciones mediante la nueva View Transitions API de CSS.',
        textEn: 'Native app-like smooth page and section transitions powered directly by the CSS View Transitions API.',
      },
      {
        heading: 'Colorimetría en OKLCH y Container Queries',
        headingEn: 'OKLCH color space and Container Queries',
        text: 'Uso de espacios de color perceptualmente uniformes OKLCH y adaptabilidad por contenedor en lugar de viewports rígidos.',
        textEn: 'Employs perceptually uniform OKLCH color palettes and modular container queries instead of rigid media query breakpoints.',
      },
    ],
    impact: '100/100 en todas las métricas de rendimiento y accesibilidad en Google Lighthouse, con más de 10 millones de visitas registradas.',
    impactEn: '100/100 scores across all Google Lighthouse metrics, surpassing 10 million global visitors.',
    stack: ['View Transitions API', 'OKLCH', 'Container Queries', 'Cloudflare Pages'],
    demoUrl: 'https://mexico-contemporary-studios.pages.dev',
  },
  {
    id: 'integralco',
    category: 'web',
    title: 'IntegralCO: Catálogo Digital y Cotizador de Mobiliario Comercial',
    titleEn: 'IntegralCO: Digital Commercial Furniture Catalog & Quotations',
    client: 'Distribuidora de mobiliario corporativo y residencial',
    clientEn: 'Corporate and residential furniture distributor',
    images: ['/images/projects/integralco-preview.png'],
    overview:
      'Catálogo digital interactivo desarrollado para una distribuidora de mobiliario comercial que operaba exclusivamente mediante catálogos impresos, agilizando la consulta de dimensiones, acabados y cotización rápida.',
    overviewEn:
      'Interactive digital catalog developed for a commercial furniture distributor shifting away from printed catalogs, streamlining dimension inquiries, finishes, and direct quotes.',
    details: [
      {
        heading: 'Filtrado dinámico y fichas técnicas',
        headingEn: 'Dynamic filtering and technical datasheets',
        text: 'Navegación por líneas corporativas, sillería, escritorios ejecutivos y mamparas con fichas técnicas descargables en formato digital.',
        textEn: 'Browse executive desks, modular workstations, and ergonomic seating with downloadable technical spec sheets.',
      },
      {
        heading: 'Enlace instantáneo a cotización WhatsApp',
        headingEn: 'Instant WhatsApp quote generation',
        text: 'Generación automática de mensajes con el código del producto y especificaciones seleccionadas para respuesta inmediata del equipo de ventas.',
        textEn: 'Pre-fills product codes and chosen finishes into instant WhatsApp messages for the sales team to quote immediately.',
      },
    ],
    impact: 'Reducción del 50% en el tiempo de elaboración de presupuestos y eliminación total del costo de impresión de catálogos físicos.',
    impactEn: '50% reduction in quotation turnaround time and elimination of recurring catalog printing expenses.',
    stack: ['JavaScript ES6+', 'Cloudflare Pages', 'Responsive Design', 'WhatsApp API'],
    demoUrl: 'https://integralco.pages.dev',
  },
]

const LABELS = {
  es: {
    eyebrow: 'Portafolio de Ingeniería',
    heading: 'Sistemas en producción y proyectos entregados',
    subheading: 'Plataformas web, herramientas internas y sistemas industriales con código propio funcionando en operaciones reales.',
    demo: 'Visitar sitio web',
    zoom: 'Ampliar captura',
    privateCode: 'Código propietario (Privado)',
    outcomeLabel: 'Resultado:',
  },
  en: {
    eyebrow: 'Engineering Portfolio',
    heading: 'Production systems and delivered work',
    subheading: 'Web platforms, internal tools, and industrial systems with proprietary code operating in real production.',
    demo: 'Visit live website',
    zoom: 'Click to enlarge',
    privateCode: 'Proprietary code (Private)',
    outcomeLabel: 'Outcome:',
  },
}

function Lightbox({ src, alt, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-obsidian/95 p-4 backdrop-blur-md sm:p-10"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Cerrar"
        className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-zinc-900/80 text-zinc-300 transition-[background-color,color] duration-150 hover:bg-zinc-800 hover:text-white"
      >
        <X size={20} />
      </button>
      <motion.img
        initial={{ scale: 0.96 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.96 }}
        transition={{ duration: 0.2 }}
        src={src}
        alt={alt}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[85vh] max-w-[92vw] rounded-xl border border-white/10 object-contain shadow-2xl shadow-black/80"
      />
    </motion.div>
  )
}

function ProjectCard({ project, t, lang }) {
  const [active, setActive] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [showDetails, setShowDetails] = useState(false)
  const es = lang === 'es'
  const title = es ? project.title : project.titleEn
  const client = es ? project.client : project.clientEn
  const overview = es ? project.overview : project.overviewEn
  const impact = es ? project.impact : project.impactEn

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/60 backdrop-blur-sm transition-[border-color,background-color,transform] duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-zinc-900/50">
      {/* Media showcase: dedicated canvas that preserves full aspect ratio without clipping */}
      <div className="relative overflow-hidden bg-gradient-to-b from-zinc-950 via-zinc-900/60 to-zinc-950 border-b border-white/[0.08]">
        {/* Subtle radial ambient glow */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.03),transparent_70%)]" />

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={t.zoom}
          className="group/canvas relative block aspect-[16/10] w-full p-3 sm:p-4 text-center cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
        >
          <div className="relative flex h-full w-full items-center justify-center">
            <img
              key={project.images[active]}
              src={project.images[active]}
              alt={`${title}, captura ${active + 1}`}
              loading="lazy"
              decoding="async"
              className="max-h-full max-w-full rounded-lg border border-white/10 object-contain shadow-2xl shadow-black/80 transition-all duration-300 group-hover/canvas:scale-[1.02] group-hover/canvas:border-white/25"
            />
          </div>

          {/* Unobtrusive zoom badge on hover */}
          <div className="pointer-events-none absolute top-3 right-3 flex items-center gap-1.5 rounded-md border border-white/10 bg-black/80 px-2 py-1 text-[11px] font-medium text-zinc-300 opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover/canvas:opacity-100">
            <Maximize2 size={12} className="text-zinc-400" />
            <span>{t.zoom}</span>
          </div>
        </button>

        {/* Thumbnail switcher if multiple images */}
        {project.images.length > 1 && (
          <div className="absolute bottom-2.5 left-2.5 z-10 flex gap-1.5 rounded-lg border border-white/10 bg-black/85 p-1 backdrop-blur-md">
            {project.images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  setActive(i)
                }}
                aria-label={`${es ? 'Ver captura' : 'View screenshot'} ${i + 1}`}
                aria-pressed={active === i}
                className={`h-7 w-11 overflow-hidden rounded transition-all active:scale-95 ${
                  active === i ? 'ring-1.5 ring-white opacity-100 scale-105' : 'opacity-40 hover:opacity-100'
                }`}
              >
                <img src={src} alt="" loading="lazy" className="h-full w-full object-cover object-center" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Card Content with in-depth explanation */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div className="space-y-4">
          <div>
            <p className="text-xs font-mono text-zinc-400">
              {client}
            </p>
            <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-white group-hover:text-zinc-100">
              {title}
            </h3>
          </div>

          {/* Direct natural overview */}
          <p className="text-sm leading-relaxed text-zinc-300">
            {overview}
          </p>

          {/* Key technical capabilities without repetitive uppercase headings */}
          {project.details && project.details.length > 0 && (
            <div className="space-y-2 border-l border-synx-purple/40 pl-3.5">
              <ul className="space-y-1.5">
                {project.details.map((d) => (
                  <li key={d.heading} className="text-xs text-zinc-300 leading-relaxed">
                    <span className="font-medium text-zinc-100">
                      {es ? d.heading : d.headingEn}
                    </span>
                    {showDetails && (
                      <span className="mt-0.5 block text-zinc-400">
                        {es ? d.text : d.textEn}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => setShowDetails((prev) => !prev)}
                className="text-[11px] font-medium text-synx-champagne hover:text-white transition-colors"
              >
                {showDetails
                  ? es
                    ? 'Ocultar detalle técnico'
                    : 'Hide technical detail'
                  : es
                    ? 'Ver detalle técnico completo'
                    : 'View full technical detail'}
              </button>
            </div>
          )}

          {/* Concise highlighted outcome line */}
          {impact && (
            <p className="border-t border-white/[0.06] pt-3 text-xs sm:text-sm text-zinc-200 leading-relaxed">
              <span className="font-semibold text-synx-champagne">{t.outcomeLabel}</span>{' '}
              {impact}
            </p>
          )}
        </div>

        {/* Stack & Action Links */}
        <div className="mt-6 border-t border-white/[0.08] pt-5">
          <ul className="flex flex-wrap gap-1.5" aria-label="Tecnologías usadas">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs text-zinc-300 font-mono"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-1">
            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white transition-all hover:bg-white/10 hover:border-white/25 active:scale-95"
              >
                <span>{t.demo}</span>
                <ArrowUpRight size={14} className="text-zinc-400" />
              </a>
            ) : (
              <div />
            )}

            <div className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400">
              <Lock size={12} className="text-zinc-500" />
              <span>{t.privateCode}</span>
            </div>
          </div>
        </div>
      </div>

      {lightboxOpen &&
        createPortal(
          <Lightbox
            src={project.images[active]}
            alt={`${title}, captura ${active + 1}`}
            onClose={() => setLightboxOpen(false)}
          />,
          document.body
        )}
    </article>
  )
}

export default function Projects() {
  const { language } = useAppSettings()
  const [selectedCategory, setSelectedCategory] = useState('all')
  const reduce = useReducedMotion()
  const t = LABELS[language] ?? LABELS.es

  const filteredProjects =
    selectedCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory)

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header: sober, clean, no pills, no dots */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-400">
            {t.eyebrow}
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white text-balance md:text-5xl">
            {t.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
            {t.subheading}
          </p>

          {/* Simple category text tabs with animated underline */}
          <div className="mt-8 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id
              const label = language === 'en' ? cat.labelEn : cat.labelEs

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`relative rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                    isSelected
                      ? 'bg-white/10 text-white'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.03]'
                  }`}
                >
                  {label}
                  {isSelected && (
                    <motion.span
                      layoutId="category-underline"
                      className="absolute inset-x-2 -bottom-1 h-0.5 bg-gradient-to-r from-purple-400 to-synx-champagne rounded-full"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                className="h-full"
              >
                <ProjectCard project={project} t={t} lang={language} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
