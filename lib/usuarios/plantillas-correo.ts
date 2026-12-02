const FONDO = "#050307";
const SUPERFICIE = "#0B0612";
const MORADO = "#A46CFB";
const TINTA = "#0B0612";
const BLANCO = "#FFFFFF";
const TEXTO_SUAVE = "#A39EA8";
const BORDE = "#73707A";

export function escaparHtml(valor: string): string {
  return valor
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function boton(href: string, etiqueta: string): string {
  const seguro = escaparHtml(href);
  return `
    <table role="presentation" cellpadding="0" cellspacing="0" border="0">
      <tr>
        <td bgcolor="${MORADO}" style="background:${MORADO};">
          <a href="${seguro}" style="display:inline-block;min-height:48px;padding:16px 24px;font-family:'Segoe UI',Arial,sans-serif;font-size:15px;font-weight:600;line-height:16px;color:${TINTA};text-decoration:none;">${escaparHtml(etiqueta)}</a>
        </td>
      </tr>
    </table>`;
}

function envoltura(datos: {
  preencabezado: string;
  kicker: string;
  titulo: string;
  origen: string;
  cuerpo: string;
}): string {
  const origen = datos.origen.replace(/\/$/, "");
  const logo = `${origen}/marca/logo-interact2hack.png`;
  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${escaparHtml(datos.titulo)}</title>
</head>
<body style="margin:0;padding:0;background:${FONDO};color:${BLANCO};">
  <div style="display:none;max-height:0;overflow:hidden;">${escaparHtml(datos.preencabezado)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${FONDO};">
    <tr>
      <td align="center" style="padding:32px 16px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;background:${SUPERFICIE};border:2px solid ${BORDE};">
          <tr>
            <td style="padding:24px 24px 8px 24px;border-bottom:2px solid ${MORADO};">
              <img src="${escaparHtml(logo)}" alt="Interact2Hack" width="180" style="display:block;width:180px;height:auto;border:0;">
              <p style="margin:16px 0 0 0;font-family:'Segoe UI',Arial,sans-serif;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:${MORADO};">${escaparHtml(datos.kicker)}</p>
              <h1 style="margin:8px 0 0 0;font-family:'Arial Narrow',Arial,sans-serif;font-size:28px;line-height:1.1;font-weight:900;text-transform:uppercase;color:${BLANCO};">${escaparHtml(datos.titulo)}</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:24px;font-family:'Segoe UI',Arial,sans-serif;font-size:16px;line-height:1.5;color:${BLANCO};">
              ${datos.cuerpo}
            </td>
          </tr>
          <tr>
            <td style="padding:0 24px 24px 24px;font-family:'Segoe UI',Arial,sans-serif;font-size:13px;line-height:1.4;color:${TEXTO_SUAVE};">
              Señal de Turno · staff del Interact2Hack
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function plantillaBienvenida(datos: {
  nombre: string;
  correo: string;
  contrasena: string;
  origen: string;
}): { asunto: string; texto: string; html: string } {
  const nombre = datos.nombre.trim() || "hola";
  const origen = datos.origen.replace(/\/$/, "");
  const entrada = `${origen}/login`;
  const asunto = "Tu cuenta en Señal de Turno";
  const texto = [
    `Hola ${nombre}.`,
    "",
    "Ya tienes cuenta en Señal de Turno, la herramienta de staff del Interact2Hack.",
    "",
    `Correo: ${datos.correo}`,
    `Contraseña: ${datos.contrasena}`,
    "",
    `Entra en ${entrada} con esos datos.`,
    "Puedes cambiar la contraseña desde tu perfil.",
  ].join("\n");
  const html = envoltura({
    preencabezado: "Ya tienes cuenta. Entra con tu correo y tu contraseña.",
    kicker: "Señal de Turno",
    titulo: "Ya tienes cuenta",
    origen,
    cuerpo: `
      <p style="margin:0 0 16px 0;">Hola ${escaparHtml(nombre)}.</p>
      <p style="margin:0 0 16px 0;">Un administrador te registró en Señal de Turno. Entra con estos datos:</p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 24px 0;border:2px solid ${BORDE};">
        <tr>
          <td style="padding:16px;">
            <p style="margin:0 0 4px 0;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:${TEXTO_SUAVE};">Correo</p>
            <p style="margin:0 0 16px 0;">${escaparHtml(datos.correo)}</p>
            <p style="margin:0 0 4px 0;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:${TEXTO_SUAVE};">Contraseña</p>
            <p style="margin:0;">${escaparHtml(datos.contrasena)}</p>
          </td>
        </tr>
      </table>
      ${boton(entrada, "Entrar a Señal de Turno")}
      <p style="margin:24px 0 0 0;color:${TEXTO_SUAVE};font-size:13px;">Si quieres otra contraseña, cámbiala desde tu perfil.</p>
      <p style="margin:8px 0 0 0;color:${TEXTO_SUAVE};font-size:13px;">Si el botón no abre, copia esto: ${escaparHtml(entrada)}</p>
    `,
  });
  return { asunto, texto, html };
}

export function plantillaRecuperacion(datos: {
  enlace: string;
  origen: string;
}): { asunto: string; texto: string; html: string } {
  const origen = datos.origen.replace(/\/$/, "");
  const asunto = "Recuperar contraseña · Señal de Turno";
  const texto = [
    "Pediste recuperar el acceso a Señal de Turno.",
    "",
    "Abre este enlace para elegir una contraseña nueva:",
    datos.enlace,
    "",
    "Si no pediste esto, ignora el correo. El enlace vence.",
  ].join("\n");
  const html = envoltura({
    preencabezado: "Elige una contraseña nueva para Señal de Turno.",
    kicker: "Señal de Turno",
    titulo: "Elige una contraseña nueva",
    origen,
    cuerpo: `
      <p style="margin:0 0 16px 0;">Pediste recuperar el acceso. El botón abre la herramienta para escribir la contraseña nueva.</p>
      ${boton(datos.enlace, "Elegir contraseña nueva")}
      <p style="margin:24px 0 0 0;color:${TEXTO_SUAVE};font-size:13px;">Si no pediste esto, ignora el correo. El enlace vence.</p>
      <p style="margin:8px 0 0 0;color:${TEXTO_SUAVE};font-size:13px;word-break:break-all;">Si el botón no abre, copia el enlace que te llegó en la versión de texto de este correo.</p>
    `,
  });
  return { asunto, texto, html };
}
