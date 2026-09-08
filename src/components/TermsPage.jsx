import { useAppSettings } from '../context/AppSettings'
import LegalLayout from './LegalLayout'

const COPY = {
  es: {
    title: 'Términos y Condiciones',
    updated: 'Última actualización: agosto de 2026',
    sections: [
      {
        h: '1. Aceptación de los Términos',
        p: 'Al acceder o usar el sitio web de NexoCore ("el Sitio") y sus servicios, aceptas quedar sujeto a estos Términos y Condiciones. Si no estás de acuerdo, te pedimos no utilizar el Sitio ni contratar nuestros servicios.',
      },
      {
        h: '2. Descripción del Servicio',
        p: 'NexoCore es una firma de ingeniería de software con sede en Morelos, México, que ofrece desarrollo de software a la medida, infraestructura en la nube, automatización industrial, mentoría académica y servicios presenciales de instalación de TI y seguridad (cámaras, redes y cómputo) exclusivamente dentro del estado de Morelos. La disponibilidad de un servicio específico puede variar según el alcance del proyecto y la ubicación del cliente.',
      },
      {
        h: '3. Cotizaciones y Contratación',
        p: 'La información enviada a través del formulario de contacto constituye una solicitud de cotización, no un contrato vinculante. Todo proyecto formal se rige por una propuesta técnica y un acuerdo de servicios independiente, firmado por ambas partes, donde se detallan alcance, entregables, tiempos y condiciones de pago.',
      },
      {
        h: '4. Propiedad Intelectual',
        p: 'El contenido del Sitio (marca, logotipo, textos, gráficos y código de la interfaz) es propiedad de NexoCore y está protegido por las leyes de propiedad intelectual aplicables en México. La propiedad intelectual del software desarrollado para un cliente específico se transfiere conforme a lo estipulado en el contrato de servicios correspondiente.',
      },
      {
        h: '5. Servicios Presenciales en Morelos',
        p: 'Los servicios de instalación física (CCTV, cableado estructurado, cómputo) están disponibles exclusivamente para clientes ubicados dentro del estado de Morelos, México (incluyendo Cuernavaca, Jiutepec, CIVAC y zonas industriales aledañas). Cualquier visita técnica fuera de esta cobertura requiere una cotización especial y no está garantizada.',
      },
      {
        h: '6. Limitación de Responsabilidad',
        p: 'NexoCore no será responsable por daños indirectos, incidentales o consecuentes derivados del uso del Sitio. Nuestra responsabilidad por cualquier proyecto contratado se limita a lo expresamente pactado en el contrato de servicios correspondiente.',
      },
      {
        h: '7. Modificaciones',
        p: 'Podemos actualizar estos Términos en cualquier momento. Los cambios entran en vigor al publicarse en esta página. El uso continuado del Sitio después de una actualización constituye aceptación de los nuevos términos.',
      },
      {
        h: '8. Contacto',
        p: 'Para dudas sobre estos Términos, contáctanos por WhatsApp usando los botones disponibles en esta página.',
      },
    ],
  },
  en: {
    title: 'Terms and Conditions',
    updated: 'Last updated: August 2026',
    sections: [
      {
        h: '1. Acceptance of Terms',
        p: 'By accessing or using the NexoCore website ("the Site") and its services, you agree to be bound by these Terms and Conditions. If you do not agree, please do not use the Site or engage our services.',
      },
      {
        h: '2. Service Description',
        p: 'NexoCore is a software engineering firm based in Morelos, Mexico, offering custom software development, cloud infrastructure, industrial automation, academic mentorship, and on-site IT & security installation services (cameras, networking, and computers) exclusively within Morelos state. Availability of a specific service may vary based on project scope and client location.',
      },
      {
        h: '3. Quotes and Engagement',
        p: 'Information submitted through the contact form constitutes a quote request, not a binding contract. Every formal project is governed by an independent technical proposal and services agreement, signed by both parties, detailing scope, deliverables, timelines, and payment terms.',
      },
      {
        h: '4. Intellectual Property',
        p: "The Site's content (brand, logo, copy, graphics, and interface code) is owned by NexoCore and protected under applicable Mexican intellectual property law. Intellectual property of software developed for a specific client transfers as stipulated in the corresponding services contract.",
      },
      {
        h: '5. On-Site Services in Morelos',
        p: 'Physical installation services (CCTV, structured cabling, computers) are available exclusively to clients located within Morelos state, Mexico (including Cuernavaca, Jiutepec, CIVAC, and nearby industrial zones). Any technical visit outside this coverage requires a special quote and is not guaranteed.',
      },
      {
        h: '6. Limitation of Liability',
        p: 'NexoCore is not liable for indirect, incidental, or consequential damages arising from use of the Site. Our liability for any engaged project is limited to what is expressly agreed in the corresponding services contract.',
      },
      {
        h: '7. Changes',
        p: 'We may update these Terms at any time. Changes take effect once published on this page. Continued use of the Site after an update constitutes acceptance of the new terms.',
      },
      {
        h: '8. Contact',
        p: 'For questions about these Terms, reach us on WhatsApp using the buttons available on this page.',
      },
    ],
  },
}

export default function TermsPage() {
  const { language } = useAppSettings()
  const t = COPY[language]

  return (
    <LegalLayout title={t.title} updated={t.updated}>
      {t.sections.map((s) => (
        <section key={s.h}>
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">{s.h}</h2>
          <p className="mt-2">{s.p}</p>
        </section>
      ))}
    </LegalLayout>
  )
}
