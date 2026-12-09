// Contact page strings, Spanish (formal "usted"). Same shape as en.ts; see GLOSSARY.md.
import type { ContactStrings } from './en';

const contact: ContactStrings = {
  meta: {
    title: 'Contacto',
    description: 'Contacte con el equipo de PassKeel en Vanguard Systems Group LLC: soporte, planes, privacidad y denuncias de abuso.',
  },
  hero: {
    eyebrow: 'Empresa',
    title: '<span class="grad">Contacte</span> con nosotros',
    lead: 'PassKeel y Keel son obra de Vanguard Systems Group LLC. Elija la dirección que corresponda; cada mensaje lo lee una persona.',
    crumb: 'Contacto',
  },
  cards: {
    support: ['Soporte del producto', 'Problemas, preguntas, informes de errores. Si puede, adjunte un paquete de diagnóstico.', 'Soporte de PassKeel'],
    sales: ['Planes y equipos', 'Más perfiles o puestos, configuraciones de equipo, planes de pago antes de que se abra el pago en línea.', 'Planes de PassKeel'],
    privacy: ['Solicitudes de privacidad', 'Acceso, rectificación o supresión de sus datos personales.', 'Solicitud de privacidad'],
    abuse: ['Denunciar un abuso', 'Un uso de PassKeel que infringe la política de uso aceptable.', 'Denuncia de abuso'],
  },
  security: 'Vulnerabilidades de seguridad: siga los pasos de nuestra <a href="{security}" class="link">página de Seguridad</a>.',
};

export default contact;
