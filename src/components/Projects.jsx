import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import { X, ArrowUpRight, ArrowRight, Check, Layers } from 'lucide-react'
import { useAppSettings } from '../context/AppSettings'
import SmartImage from './reactbits/SmartImage'
import SpotlightCard from './reactbits/SpotlightCard'
import MultiDeviceMockup from './reactbits/MultiDeviceMockup'
import FloatingShape from './reactbits/FloatingShape'
import ProjectCoverflow from './reactbits/ProjectCoverflow'

// Proyectos reales del estudio con capturas reales. No agregar proyectos ni renders inventados.
const PROJECTS = [
  {
    "id": "checklist-almacen-embarques",
    "categoryEs": "Manufactura y Sistemas Operativos",
    "categoryEn": "Manufacturing & Industrial Ops",
    "clientEs": "Grupo AMDOSA (Almacén Central y Embarques)",
    "clientEn": "Grupo AMDOSA (Central Warehouse & Shipping)",
    "title": "Checklist de Almacén y Embarques: Sistema de Doble Escaneo y Trazabilidad",
    "titleEn": "Warehouse & Shipping Checklist: Dual-Scan & Pallet Traceability System",
    "summary": "Sistema integral multiplataforma (servidor local en Python, aplicación de escritorio en Windows y app Android para tabletas) diseñado para garantizar cero errores en el despacho de tarimas hacia clientes farmacéuticos. Procesa digitalmente las hojas \"Entrega a Cliente\", orquesta un protocolo obligatorio de doble escaneo físico por tarima y valida la transición a la zona de EMBARQUE con folios inalterables.",
    "summaryEn": "Cross-platform enterprise system (local Python server, Windows desktop app, and Android tablet app) engineered to eliminate dispatch errors for pharmaceutical client shipments. Digitally digests \"Customer Delivery\" manifests, enforces a physical dual-scan protocol per pallet, and verifies movement into the SHIPPING zone with tamper-evident audit folios.",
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
    "title": "Checklist de Calidad: Control de Inspección de Producto Terminado (PT)",
    "titleEn": "Quality Checklist: Finished Goods Inspection & Pallet Tracking (PT)",
    "summary": "Sistema multiplataforma (escritorio Windows y tabletas Android) diseñado para reemplazar las hojas físicas de inspección en papel (formato FOR-GC-056-00). Permite a los inspectores de calidad y personal de embarques registrar en tiempo real las cajas que conforman cada tarima mediante escáneres de código de barras Bluetooth.",
    "summaryEn": "Cross-platform system (Windows desktop and Android tablets) built to replace manual paper inspection sheets (form FOR-GC-056-00). Quality inspectors and warehouse teams scan finished goods barcode labels via Bluetooth to register each pallet in real time.",
    "featuresEs": [
      "Escaneo y validación de cajas: Lectura de etiquetas de producto con lectores Bluetooth en modo teclado. Valida estructura de código, alerta de inmediato si se intenta mezclar una caja de otro lote y bloquea códigos duplicados.",
      "Tarimas automáticas y doble modalidad: Agrupación automática a 24 cajas por tarima. Incluye \"Modo Planta\" para líneas continuas y \"Modo Embarque\" con múltiples lotes activos en paralelo.",
      "Resiliencia offline y sincronización cloud: Base de datos SQLite local para seguir operando sin señal de Wi-Fi en bodega. Al reconectar, sincroniza con Firebase Firestore y exporta reportes en Excel e impresión de checklist.",
      "Resultado: 100% eliminación del papel en piso, 0 discrepancias en conteos de inventario y trazabilidad por caja para auditorías."
    ],
    "featuresEn": [
      "Barcode scanning and validation: Bluetooth barcode capture with format validation. Automatically detects duplicate box scans and alerts if a different production batch is mixed into the pallet.",
      "Automated pallet logic and dual modes: Automatic grouping at 24 boxes per pallet. Supports Floor Mode for active manufacturing lines and Shipping Mode for simultaneous multi-batch shipments.",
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
    "title": "Plataforma Corporativa de Evaluaciones Psicométricas y NOM-035",
    "titleEn": "Corporate Psychometric Evaluation Suite & NOM-035 Compliance",
    "summary": "Suite web integral desarrollada para centralizar la aplicación de baterías psicométricas, evaluaciones técnicas de aptitud y el cumplimiento obligatorio de la norma oficial mexicana NOM-035-STPS-2018 (Guía de Referencia II) para factores de riesgo psicosocial en centros de trabajo.",
    "summaryEn": "Comprehensive enterprise web suite developed to centralize psychometric testing, technical skill evaluations, and mandatory compliance with Mexican standard NOM-035-STPS-2018 for workplace psychosocial risk assessment.",
    "featuresEs": [
      "Instrumentos psicométricos y técnicos integrados: Cuestionario oficial NOM-035 Guía II, prueba de personalidad modelo Big 5 (OCEAN), test de razonamiento lógico/abstracto y examen técnico de programación y bases de datos para perfiles de TI.",
      "Supervisión y Proctoring anti-fraude: Detección automática de cambio de pestaña o pérdida de foco en pantalla, bloqueo de copiado e inspección de código, marcas de agua con token por candidato y bloqueo tras incidencias.",
      "Panel de Recursos Humanos y expedientes: Generación dinámica de enlaces seguros por token y códigos QR, expedientes individuales con diagnóstico automatizado e indicadores ejecutivos listos para inspecciones laborales.",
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
    "title": "Grupo AMDO: Portal Corporativo y Catálogo Industrial Farmacéutico",
    "titleEn": "Grupo AMDO: Corporate Portal and Pharmaceutical Industrial Catalog",
    "summary": "Portal web corporativo y catálogo de producto de alta velocidad para Grupo AMDO, fabricante especializado en envases plásticos y tapas para la industria farmacéutica y del cuidado de la salud bajo certificación ISO 9001:2015.",
    "summaryEn": "High-performance corporate web portal and industrial product catalog for Grupo AMDO, a precision manufacturer of plastic containers and caps for pharmaceutical and healthcare sectors under ISO 9001:2015 certification.",
    "featuresEs": [
      "Catálogo de envases farmacéuticos: Exploración interactiva de frascos pastilleros PEAD y tapas cap-to-cap PEBD, con filtrado por capacidad (ml/cc), tipo de cuello y ficha técnica descargable.",
      "Panel de vacantes de Recursos Humanos: Módulo privado para publicación y edición de vacantes operativas y técnicas, con recepción directa de postulaciones y validación de currículums.",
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
    "title": "CYDAMDO: Plataforma Comercial de Soluciones Tecnológicas y Cómputo",
    "titleEn": "CYDAMDO: Commercial Platform for Enterprise IT Solutions & Hardware",
    "summary": "Plataforma digital para la división de tecnología corporativa de Grupo AMDO. Diseñada para la distribución, arrendamiento y mantenimiento de equipo de cómputo corporativo, multifuncionales de alta producción y servicios gestionados de infraestructura de TI.",
    "summaryEn": "Enterprise digital platform for Grupo AMDO’s corporate technology division. Designed for the distribution, leasing, and maintenance of enterprise PC fleets, high-volume multifunction printers, and managed IT infrastructure.",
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
    "title": "CRM de Mantenimiento y Producción con Trazabilidad SLA",
    "titleEn": "Plant Maintenance and Production CRM with SLA Tracking",
    "summary": "Sistema integral de gestión de mantenimiento industrial y órdenes de trabajo en planta. Reemplazó los reportes informales por radios o libretas por un flujo digital estandarizado con códigos QR adheridos a cada máquina de inyección y soplado.",
    "summaryEn": "Comprehensive shop-floor industrial maintenance and work-order management system. Replaced informal radio calls and paper shift logs with a standardized digital workflow linked to QR codes on each machine.",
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
    "title": "Cuadrilla IA: Orquestación Multiagente para Ingeniería Web",
    "titleEn": "Cuadrilla IA: Multi-Agent Orchestration for Web Engineering",
    "summary": "Herramienta de orquestación de agentes autónomos diseñada para potenciar flujos de desarrollo web profesional con Claude Code y Gemini / Antigravity CLI. Distribuye tareas complejas entre 15 agentes especializados y más de 100 skills de ingeniería.",
    "summaryEn": "Autonomous agent orchestration framework designed for professional web development with Claude Code and Gemini / Antigravity CLI. Distributes complex workloads across 15 specialized agents and 100+ engineering skills.",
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
    "title": "Ferretería La Calandria: Sistema de Gestión Comercial e Inventarios",
    "titleEn": "La Calandria: Retail Store Management and Inventory Control",
    "summary": "Sistema web de gestión integral desarrollado para centralizar la operación diaria de una ferretería comercial: administración del catálogo de artículos, control de existencias en bodega, registro de ventas en mostrador y cálculo de utilidades.",
    "summaryEn": "All-in-one commercial web system developed to centralize retail hardware store operations: catalog management, warehouse stock control, counter sales checkout, and profit reporting.",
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
    "title": "Verano Científico: Plataforma de Gestión e Investigación Académica",
    "titleEn": "Verano Científico: Academic Research Management Platform",
    "summary": "Modernización tecnológica completa de la plataforma del Verano Internacional de Investigación Científica. Migración integral a una arquitectura moderna con Laravel y Vue 3 sobre Inertia.js para gestionar cientos de investigadores, ponencias y sesiones.",
    "summaryEn": "Complete technological modernization of the International Scientific Research Summer platform. End-to-end migration to a modern Laravel and Vue 3 architecture via Inertia.js to coordinate researchers, papers, and sessions.",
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
    "title": "SICAE: Plataforma para Prevención y Atención del Acoso Escolar",
    "titleEn": "SICAE: School Bullying Prevention and Incident Tracking Platform",
    "summary": "Plataforma web desarrollada como proyecto de titulación en ingeniería para dar seguimiento a casos de acoso escolar. Ofrece a los estudiantes un entorno seguro para reportar incidencias de forma confidencial y a los departamentos de orientación escolar las herramientas para intervenir oportunamente.",
    "summaryEn": "Web platform developed as an engineering capstone to monitor and resolve school bullying incidents. Provides students with a secure environment for confidential reporting and gives counseling staff tools for prompt intervention.",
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
      "/images/projects/sicae-bitacora.png",
      "/images/projects/sicae-usuarios.jpg"
    ]
  },
  {
    "id": "edutrivia",
    "categoryEs": "Plataformas Web y Corporativas",
    "categoryEn": "Web Platforms & Corporate",
    "clientEs": "Proyecto de innovación pedagógica (UPEMOR)",
    "clientEn": "Educational innovation project (UPEMOR)",
    "title": "Edutrivia: Plataforma Interactiva de Aprendizaje Gamificado",
    "titleEn": "Edutrivia: Gamified Interactive Web Learning Platform",
    "summary": "Plataforma web orientada a la gamificación del aprendizaje de conceptos técnicos de programación y ciencias computacionales, diseñada para clases y talleres universitarios interactivos.",
    "summaryEn": "Web-based gamified educational platform designed to reinforce technical programming concepts and computer science principles for interactive university classrooms.",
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
    "summary": "Frontend experimental de alto rendimiento para un estudio de diseño digital. Construido para demostrar el potencial de las APIs web nativas más avanzadas sin librerías pesadas.",
    "summaryEn": "High-performance experimental frontend for a digital design studio. Built to showcase cutting-edge native web APIs without bloated dependencies.",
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
    "title": "IntegralCO: Catálogo Digital y Cotizador de Mobiliario Comercial",
    "titleEn": "IntegralCO: Digital Commercial Furniture Catalog & Quotations",
    "summary": "Catálogo digital interactivo desarrollado para una distribuidora de mobiliario comercial que operaba exclusivamente mediante catálogos impresos, agilizando la consulta de dimensiones, acabados y cotización rápida.",
    "summaryEn": "Interactive digital catalog developed for a commercial furniture distributor shifting away from printed catalogs, streamlining dimension inquiries, finishes, and direct quotes.",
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
  }
]

const LABELS = {
  es: {
    eyebrow: 'Portafolio de proyectos',
    headingStart: 'Sistemas y plataformas ',
    headingHighlight: 'operando en producción',
    subheading:
      'Soluciones reales diseñadas y desplegadas para manufactura, comercio, instituciones y entornos interactivos.',
    viewDetails: 'Ver detalles del proyecto',
    visitSite: 'Visitar sitio',
    showGrid: `Ver los ${PROJECTS.length} proyectos en cuadrícula`,
    showCarousel: 'Volver al carrusel',
    category: 'Categoría',
    stack: 'Stack tecnológico',
    fullDetails: 'Ver detalles completos',
    visitProject: 'Visitar proyecto',
    prev: 'Anterior',
    next: 'Siguiente',
    carousel: 'Carrusel de proyectos. Usa las flechas izquierda y derecha para cambiar de proyecto.',
    goTo: 'Ir a',
    roleDescription: 'carrusel',
    modalAbout: '¿De qué trata el proyecto?',
    modalImplemented: 'Qué implementamos',
    modalStack: 'Stack tecnológico utilizado',
    modalQuoteCta: 'Cotizar un proyecto similar',
    closeModal: 'Cerrar ventana',
  },
  en: {
    eyebrow: 'Project portfolio',
    headingStart: 'Systems and platforms ',
    headingHighlight: 'running in production',
    subheading:
      'Real-world solutions engineered and deployed for manufacturing, commerce, institutions, and interactive environments.',
    viewDetails: 'View project details',
    visitSite: 'Visit site',
    showGrid: `View all ${PROJECTS.length} projects in a grid`,
    showCarousel: 'Back to carousel',
    category: 'Category',
    stack: 'Tech stack',
    fullDetails: 'View full details',
    visitProject: 'Visit project',
    prev: 'Previous',
    next: 'Next',
    carousel: 'Project carousel. Use the left and right arrow keys to change project.',
    goTo: 'Go to',
    roleDescription: 'carousel',
    modalAbout: 'What is this project about?',
    modalImplemented: 'What we implemented',
    modalStack: 'Technology stack used',
    modalQuoteCta: 'Quote a similar project',
    closeModal: 'Close modal',
  },
}

function ProjectDetailModal({ project, t, lang, onClose }) {
  const [activeImg, setActiveImg] = useState(0)
  const es = lang === 'es'
  const category = es ? project.categoryEs : project.categoryEn
  const client = es ? project.clientEs : project.clientEn
  const title = es ? project.title : project.titleEn
  const summary = es ? project.summary : project.summaryEn
  const features = es ? project.featuresEs : project.featuresEn
  const images = project.images || []

  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    const trigger = document.activeElement
    closeRef.current?.focus()
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onCloseRef.current()
        return
      }
      if (e.key !== 'Tab' || !dialogRef.current) return
      const focusables = Array.from(
        dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      )
      if (focusables.length === 0) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const current = document.activeElement
      if (!dialogRef.current.contains(current)) {
        e.preventDefault()
        first.focus()
      } else if (e.shiftKey && current === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && current === last) {
        e.preventDefault()
        first.focus()
      }
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus()
    }
  }, [])

  const handleQuoteSimilar = (e) => {
    e.preventDefault()
    onClose()
    requestAnimationFrame(() => {
      const contactEl = document.getElementById('contact')
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
        window.history.pushState(null, '', '#contact')
      }
    })
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      ref={dialogRef}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6 md:p-10 overflow-y-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        onClick={(e) => e.stopPropagation()}
        className="relative my-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-[#0d0d14] shadow-[0_28px_90px_rgba(0,0,0,0.92)] max-h-[90vh] flex flex-col"
      >
        {/* Botón cerrar */}
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t.closeModal}
          className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/80 text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white cursor-pointer"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <div className="overflow-y-auto">
          {/* Imagen grande del proyecto arriba */}
          <div className="relative aspect-[16/9] w-full bg-zinc-950 border-b border-white/10">
            <SmartImage
              key={images[activeImg] || project.fallbackImage}
              src={images[activeImg] || project.fallbackImage}
              fallbackSrc={project.fallbackImage || ''}
              alt={title}
              icon={Layers}
              label={title}
              imgClassName="h-full w-full object-contain p-2 sm:p-4"
            />

            {images.length > 1 && (
              <div className="absolute bottom-3 left-3 flex gap-1.5 rounded-lg border border-white/15 bg-black/85 p-1.5 backdrop-blur-md">
                {images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setActiveImg(i)}
                    aria-label={`${title} ${i + 1}`}
                    aria-current={activeImg === i ? 'true' : undefined}
                    className={`h-8 w-12 overflow-hidden rounded transition-all cursor-pointer ${
                      activeImg === i
                        ? 'ring-2 ring-indigo-400 opacity-100'
                        : 'opacity-50 hover:opacity-100'
                    }`}
                  >
                    <SmartImage
                      src={src}
                      fallbackSrc={project.fallbackImage || ''}
                      alt=""
                      imgClassName="h-full w-full object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Cuerpo del Modal */}
          <div className="p-6 sm:p-8 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold text-indigo-400">{category}</span>
                <span className="text-zinc-600">·</span>
                <span className="text-zinc-400">{client}</span>
              </div>
              <h3
                id="project-modal-title"
                className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white"
              >
                {title}
              </h3>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-400">
                {t.modalAbout}
              </h4>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-zinc-200">
                {summary}
              </p>
            </div>

            {features && features.length > 0 && (
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-400">
                  {t.modalImplemented}
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {features.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                    >
                      <Check
                        size={16}
                        strokeWidth={2.3}
                        className="mt-0.5 shrink-0 text-indigo-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-400">
                {t.modalStack}
              </h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-lg border border-white/10 bg-zinc-900 px-3 py-1 text-xs font-medium text-zinc-200"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            {/* Pie del Modal: Cotizar proyecto similar + Visitar sitio si aplica */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
              <a
                href="#contact"
                onClick={handleQuoteSimilar}
                className="group inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
              >
                <span>{t.modalQuoteCta}</span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </a>

              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-white/30 hover:text-white"
                >
                  <span>{t.visitSite}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>,
    document.body
  )
}

const STAGE_GRADIENTS = [
  'from-[#eef0ff] via-[#e0e5ff] to-[#c7d2fe]',
  'from-[#f3e8ff] via-[#e9d5ff] to-[#c4b5fd]',
  'from-[#e0f2fe] via-[#dbeafe] to-[#bfdbfe]',
  'from-[#eef0ff] via-[#e2e8f0] to-[#cbd5e1]',
  'from-[#ecfdf5] via-[#d1fae5] to-[#a7f3d0]',
  'from-[#eef2ff] via-[#e0e7ff] to-[#a5b4fc]',
]

function ProjectCard({ project, idx = 0, t, lang, onSelect }) {
  const es = lang === 'es'
  const category = es ? project.categoryEs : project.categoryEn
  const title = es ? project.title : project.titleEn
  const summary = es ? project.summary : project.summaryEn
  const stageGradient = STAGE_GRADIENTS[idx % STAGE_GRADIENTS.length]

  return (
    <SpotlightCard
      as="article"
      onClick={() => onSelect(project)}
      className="h-full bg-[#11111a] border border-white/10 shadow-[0_12px_36px_rgba(0,0,0,0.5)] cursor-pointer"
    >
      <div className="flex h-full flex-col">
        {/* Escenario Multi-Dispositivo (Monitor + Laptop / Smartphone sobre fondo limpio de estudio) */}
        <div className="relative w-full overflow-hidden rounded-t-2xl border-b border-white/10">
          <MultiDeviceMockup
            primarySrc={project.images[0]}
            secondarySrc={project.images[1] || project.images[0]}
            fallbackSrc={project.fallbackImage || ''}
            alt={title}
            badge={category}
            stageGradient={stageGradient}
          />
        </div>

        {/* Parte inferior centrada y limpia estilo sourcecode.mx (fondo #11111a) */}
        <div className="flex flex-1 flex-col items-center justify-between bg-[#11111a] p-6 sm:p-7 text-center">
          <div className="flex flex-col items-center">
            <h3 className="font-display text-xl font-bold text-white">
              {title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
              {summary}
            </p>

            <ul className="mt-4 flex flex-wrap justify-center gap-1.5">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-zinc-300"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-4 border-t border-white/[0.08] pt-4 w-full">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onSelect(project)
              }}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-400 transition-colors hover:text-indigo-300 cursor-pointer"
            >
              <span>{t.viewDetails}</span>
              <ArrowRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </button>

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
              >
                <span>{t.visitSite}</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </SpotlightCard>
  )
}

export default function Projects({ showAllDefault = false }) {
  const { language } = useAppSettings()
  const [showGrid, setShowGrid] = useState(showAllDefault)
  const [index, setIndex] = useState(0)
  const [activeProject, setActiveProject] = useState(null)
  const t = LABELS[language] ?? LABELS.es
  const es = language !== 'en'

  const coverItems = PROJECTS.map((p) => ({
    id: p.id,
    title: es ? p.title : p.titleEn,
    src: p.images[0],
    fallbackSrc: p.fallbackImage || '',
  }))
  const current = PROJECTS[index]
  const cCategory = es ? current.categoryEs : current.categoryEn
  const cTitle = es ? current.title : current.titleEn
  const cSummary = es ? current.summary : current.summaryEn

  return (
    <section id="projects" className="relative overflow-hidden py-20 md:py-24">
      <div id="proyectos" className="absolute -top-24" aria-hidden="true" />

      <FloatingShape
        variant="star"
        className="right-5 top-20"
        delay="-2.5s"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="overflow-hidden">
          <p
            aria-hidden="true"
            className="-mb-3 select-none pointer-events-none whitespace-nowrap text-[clamp(2.5rem,6vw,4.75rem)] font-black uppercase leading-none tracking-tight text-white/[0.03] md:-mb-5"
          >
            {language === 'en' ? 'PORTFOLIO' : 'PORTAFOLIO'}
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-400">
            {t.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance md:text-5xl leading-[1.12]">
            {t.headingStart}
            <span className="bg-gradient-to-br from-white via-zinc-100 to-indigo-300 bg-clip-text text-transparent">
              {t.headingHighlight}
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
            {t.subheading}
          </p>
        </motion.div>

        {showGrid ? (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.35,
                  delay: (idx % 3) * 0.06,
                  ease: 'easeOut',
                }}
                className="h-full"
              >
                <ProjectCard
                  project={project}
                  idx={idx}
                  t={t}
                  lang={language}
                  onSelect={setActiveProject}
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="mt-10">
            <ProjectCoverflow
              items={coverItems}
              index={index}
              onIndexChange={setIndex}
              labels={t}
            />

            <div
              className="mx-auto mt-8 max-w-3xl text-center"
              aria-live="polite"
              aria-atomic="true"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-champagne)]">
                <span className="sr-only">{t.category}: </span>
                {cCategory}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                {cTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {cSummary}
              </p>

              <div className="mt-5">
                <p className="sr-only">{t.stack}</p>
                <ul className="flex flex-wrap justify-center gap-1.5">
                  {current.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-zinc-300"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => setActiveProject(current)}
                  className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
                >
                  <span>{t.fullDetails}</span>
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </button>
                {current.demoUrl && (
                  <a
                    href={current.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-white/30 hover:text-white"
                  >
                    <span>{t.visitProject}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowGrid((prev) => !prev)}
            className="cursor-pointer rounded-lg px-4 py-2 text-xs font-medium text-zinc-400 underline-offset-4 transition-colors hover:text-white hover:underline sm:text-sm"
          >
            {showGrid ? t.showCarousel : t.showGrid}
          </button>
        </div>
      </div>

      {activeProject && (
        <ProjectDetailModal
          project={activeProject}
          t={t}
          lang={language}
          onClose={() => setActiveProject(null)}
        />
      )}
    </section>
  )
}
