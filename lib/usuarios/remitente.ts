/**
 * Remitente de los correos de Señal de Turno.
 * Cambia estos dos valores para el nombre y el correo que ve quien recibe el mensaje.
 * Resend, sin dominio propio, solo acepta onboarding@resend.dev.
 */
export const NOMBRE_REMITENTE = "Interact2Hack";
export const CORREO_REMITENTE = "interact2hack@resend.dev";

export function cabeceraRemitente(): string {
  const desdeEntorno = process.env.RESEND_FROM?.trim();
  if (desdeEntorno) return desdeEntorno;
  return `${NOMBRE_REMITENTE} <${CORREO_REMITENTE}>`;
}
