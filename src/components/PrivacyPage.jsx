import { useAppSettings } from '../context/AppSettings'
import LegalLayout from './LegalLayout'

const COPY = {
  es: {
    title: 'Aviso de Privacidad',
    updated: 'Última actualización: agosto de 2026',
    sections: [
      {
        h: '1. Responsable del Tratamiento',
        p: 'NexoCore, con operaciones en el estado de Morelos, México, es responsable del tratamiento de tus datos personales conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP).',
      },
      {
        h: '2. Datos que Recabamos',
        p: 'A través de nuestro formulario de contacto recabamos: nombre completo, correo electrónico, rango de presupuesto, tipo de proyecto de interés y el mensaje que nos compartes. No recabamos datos financieros, de salud ni otros datos personales sensibles.',
      },
      {
        h: '3. Finalidad del Tratamiento',
        p: 'Usamos tus datos para: (a) responder tu solicitud de cotización o mentoría, (b) elaborar propuestas técnicas, (c) programar visitas técnicas presenciales en Morelos cuando aplique, y (d) comunicarnos contigo sobre el estado de tu proyecto. No utilizamos tus datos para fines de marketing masivo sin tu consentimiento explícito.',
      },
      {
        h: '4. Transferencia de Datos',
        p: 'No compartimos, vendemos ni transferimos tus datos personales a terceros, salvo que sea necesario para la prestación del servicio contratado (por ejemplo, proveedores de infraestructura en la nube) o que la ley nos obligue a ello.',
      },
      {
        h: '5. Derechos ARCO',
        p: 'Tienes derecho a Acceder, Rectificar, Cancelar u Oponerte (derechos ARCO) al tratamiento de tus datos personales, así como a revocar tu consentimiento en cualquier momento. Para ejercer estos derechos, contáctanos por WhatsApp usando los botones disponibles en esta página, especificando tu solicitud; responderemos en un plazo máximo de 20 días hábiles conforme a la ley aplicable.',
      },
      {
        h: '6. Uso de Cookies y Almacenamiento Local',
        p: 'El Sitio puede usar almacenamiento local del navegador (localStorage) únicamente para recordar tu preferencia de idioma y modo de color (claro/oscuro). Esta información permanece en tu dispositivo y no se transmite a nuestros servidores ni a terceros.',
      },
      {
        h: '7. Seguridad',
        p: 'Implementamos medidas técnicas y administrativas razonables para proteger tus datos personales contra acceso no autorizado, pérdida o alteración.',
      },
      {
        h: '8. Cambios a este Aviso',
        p: 'Podemos actualizar este Aviso de Privacidad periódicamente. Cualquier cambio será publicado en esta misma página con su fecha de actualización correspondiente.',
      },
      {
        h: '9. Contacto',
        p: 'Para dudas, solicitudes ARCO o cualquier tema relacionado con tus datos personales, contáctanos por WhatsApp usando los botones disponibles en esta página.',
      },
    ],
  },
  en: {
    title: 'Privacy Notice',
    updated: 'Last updated: August 2026',
    sections: [
      {
        h: '1. Data Controller',
        p: 'NexoCore, operating in Morelos state, Mexico, is responsible for processing your personal data in accordance with the Federal Law on Protection of Personal Data Held by Private Parties (LFPDPPP).',
      },
      {
        h: '2. Data We Collect',
        p: 'Through our contact form we collect: full name, email address, budget range, project type of interest, and the message you share with us. We do not collect financial, health, or other sensitive personal data.',
      },
      {
        h: '3. Purpose of Processing',
        p: 'We use your data to: (a) respond to your quote or mentorship request, (b) prepare technical proposals, (c) schedule on-site technical visits in Morelos when applicable, and (d) communicate with you about your project status. We do not use your data for mass marketing without your explicit consent.',
      },
      {
        h: '4. Data Transfer',
        p: 'We do not share, sell, or transfer your personal data to third parties, except when necessary to deliver the contracted service (e.g., cloud infrastructure providers) or when required by law.',
      },
      {
        h: '5. Data Subject Rights (ARCO)',
        p: 'You have the right to Access, Rectify, Cancel, or Object (ARCO rights) to the processing of your personal data, and to revoke your consent at any time. To exercise these rights, reach us on WhatsApp using the buttons available on this page, specifying your request; we will respond within 20 business days as required by applicable law.',
      },
      {
        h: '6. Cookies and Local Storage',
        p: 'The Site may use browser local storage (localStorage) solely to remember your language and color-mode (light/dark) preference. This information stays on your device and is never transmitted to our servers or third parties.',
      },
      {
        h: '7. Security',
        p: 'We implement reasonable technical and administrative measures to protect your personal data against unauthorized access, loss, or alteration.',
      },
      {
        h: '8. Changes to this Notice',
        p: 'We may update this Privacy Notice periodically. Any changes will be published on this same page along with the corresponding update date.',
      },
      {
        h: '9. Contact',
        p: 'For questions, ARCO requests, or anything related to your personal data, reach us on WhatsApp using the buttons available on this page.',
      },
    ],
  },
}

export default function PrivacyPage() {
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
