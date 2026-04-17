// ═══════════════════════════════════════════════════════════
// CONFIGURACIÓN DE EMAILJS (para enviar PINes por correo)
// ═══════════════════════════════════════════════════════════
// 📋 INSTRUCCIONES RÁPIDAS (10 minutos):
//
// 1. Ve a https://www.emailjs.com/ y crea una cuenta gratuita
//    (puedes usar Google o email) — plan gratuito: 200 emails/mes
//
// 2. CONECTA TU GMAIL (o cualquier proveedor):
//    - Menú lateral → "Email Services" → "Add New Service"
//    - Elige "Gmail" (o el que uses)
//    - Clic en "Connect Account" y autoriza con tu cuenta Google
//    - Copia el SERVICE ID (ej: service_abc1234)
//
// 3. CREA LA PLANTILLA DEL CORREO:
//    - Menú lateral → "Email Templates" → "Create New Template"
//    - En el editor, usa este contenido (puedes personalizar):
//
//      Subject: Tu nuevo PIN · Los Elegidos UPeU
//
//      Contenido:
//      Hola {{to_name}},
//
//      Hemos recibido una solicitud de recuperación de PIN para tu
//      cuenta en Los Elegidos (Revival Week UPeU).
//
//      Tu nuevo PIN temporal es: {{new_pin}}
//
//      Usa este PIN con tu DNI para volver a ingresar al juego.
//      Si no solicitaste este cambio, ignora este correo.
//
//      Con bendiciones,
//      Pr. Tavito Cevallos · Revival Week 2026
//
//    - En "To Email" pon: {{to_email}}
//    - En "From Name" pon: Los Elegidos UPeU
//    - Guarda y copia el TEMPLATE ID (ej: template_xyz5678)
//
// 4. OBTÉN TU PUBLIC KEY:
//    - Menú lateral → "Account" → "General"
//    - En "API Keys" copia la "Public Key" (ej: aBcDeFgHiJkLmNoP)
//
// 5. Pega los 3 valores en las constantes de abajo
//
// ═══════════════════════════════════════════════════════════

const EMAILJS_CONFIG = {
  // 🔑 Public Key (ej: "aBcDeFgHiJkLmNoP")
  PUBLIC_KEY: "iiF2SY2cz7y39jYyN",

  // 📧 Service ID (ej: "service_abc1234")
  SERVICE_ID: "service_8b7octw",

  // 📝 Template ID (ej: "template_xyz5678")
  TEMPLATE_ID: "template_m67s7ks"
};

// Inicializar EmailJS cuando se carga la página
if (typeof emailjs !== 'undefined' &&
    EMAILJS_CONFIG.PUBLIC_KEY &&
    !EMAILJS_CONFIG.PUBLIC_KEY.includes('PEGA_AQUI')) {
  emailjs.init({ publicKey: EMAILJS_CONFIG.PUBLIC_KEY });
}
