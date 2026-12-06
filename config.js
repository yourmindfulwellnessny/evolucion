/* =====================================================
   CONFIGURACIÓN DE EVOLUCIÓN — solo cambia lo que está aquí
   ===================================================== */
window.CONFIG = {
  // PRECIO del programa completo (en dólares)
  precio: 599,

  // VALOR del programa si se tomara todo por separado (se muestra tachado)
  valor: 1030,

  // PAGO EN CUOTAS (opcional). Si "activo" es false, la opción no aparece en la página.
  //   numero = cuántas cuotas · monto = valor de cada cuota
  cuotas: { activo: false, numero: 2, monto: 300 },

  // ENLACES DE PAGO DE STRIPE (Payment Links)
  //   completo = pago único de $599
  //   cuotas   = enlace del plan en cuotas (solo si activaste las cuotas arriba)
  // Si un enlace está vacío "", el botón de tarjeta abre WhatsApp para coordinar el pago.
  // En Stripe, en "After payment" elige "Don't show confirmation page" y pon esta dirección:
  //   https://www.mindfulbymonica.com/evolucion/gracias.html?session_id={CHECKOUT_SESSION_ID}
  stripe: {
    // pendiente: enlace nuevo de $599 (el anterior era de $600: https://book.stripe.com/14A4gA6EVfsMgAg0e2enS0q)
    completo: "",
    cuotas: ""
  },

  // Zelle
  zelle: { nombre: "Mindful Wellness & Coaching LLC", numero: "201-679-9969" },

  // URL de Google Apps Script para registrar solicitudes e inscripciones en Google Sheets (termina en /exec).
  // Déjala vacía "" si todavía no hay una hoja para Evolución.
  sheetUrl: "",

  // WhatsApp de Mindful Wellness (solo números, con 1 al inicio)
  whatsapp: "12016799969"
};
