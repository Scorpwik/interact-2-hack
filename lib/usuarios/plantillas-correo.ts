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
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0;">
      <tr>
        <td align="center">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 auto;">
            <tr>
              <td align="center" bgcolor="${MORADO}" style="background:${MORADO};">
                <a href="${seguro}" style="display:inline-block;padding:14px 24px;font-family:'Segoe UI',Arial,sans-serif;font-size:15px;font-weight:600;line-height:20px;color:${TINTA};text-decoration:none;text-align:center;">${escaparHtml(etiqueta)}</a>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>`;
}

function envoltura(datos: {
  preencabezado: string;
  titulo: string;
  cuerpo: string;
}): string {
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
            <td style="padding:24px 24px 16px 24px;border-bottom:2px solid ${MORADO};">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td align="center">
                    <img src="cid:logo-interact2hack" alt="Interact2Hack" width="180" style="display:block;margin:0 auto;width:180px;height:auto;border:0;">
                  </td>
                </tr>
              </table>
              <h1 style="margin:16px 0 0 0;font-family:'Arial Narrow',Arial,sans-serif;font-size:28px;line-height:1.1;font-weight:900;text-transform:uppercase;color:${BLANCO};">${escaparHtml(datos.titulo)}</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:24px;font-family:'Segoe UI',Arial,sans-serif;font-size:16px;line-height:1.5;color:${BLANCO};">
              ${datos.cuerpo}
            </td>
          </tr>
          <tr>
            <td style="padding:0 24px 24px 24px;font-family:'Segoe UI',Arial,sans-serif;font-size:13px;line-height:1.4;color:${TEXTO_SUAVE};">
              Interact2Hack · Staff del evento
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
  const asunto = "Tu cuenta en Interact2Hack";
  const texto = [
    `Hola ${nombre}.`,
    "",
    "Ya tienes cuenta en Interact2Hack, la herramienta de staff del evento.",
    "",
    `Correo: ${datos.correo}`,
    `Contraseña: ${datos.contrasena}`,
    "",
    `Entra en ${entrada} con esos datos.`,
    "Puedes cambiar la contraseña desde tu perfil.",
  ].join("\n");
  const html = envoltura({
    preencabezado: "Ya tienes cuenta. Entra con tu correo y tu contraseña.",
    titulo: "Ya tienes cuenta",
    cuerpo: `
      <p style="margin:0 0 16px 0;">Hola, ${escaparHtml(nombre)}!</p>
      <p style="margin:0 0 16px 0;">Un administrador te registró en Interact2Hack. Entra con estos datos:</p>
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
      ${boton(entrada, "Entrar a Interact2Hack")}
      <p style="margin:24px 0 0 0;color:${TEXTO_SUAVE};font-size:13px;">Si quieres otra contraseña, cámbiala desde tu perfil.</p>
      <p style="margin:8px 0 0 0;color:${TEXTO_SUAVE};font-size:13px;">Si el botón no abre, copia esto: ${escaparHtml(entrada)}</p>
    `,
  });
  return { asunto, texto, html };
}

export function plantillaRecuperacion(datos: {
  enlace: string;
  origen?: string;
}): { asunto: string; texto: string; html: string } {
  const asunto = "Recuperar contraseña · Interact2Hack";
  const texto = [
    "Pediste recuperar el acceso a Interact2Hack.",
    "",
    "Abre este enlace para elegir una contraseña nueva:",
    datos.enlace,
    "",
    "Si no pediste esto, ignora el correo. El enlace vence.",
  ].join("\n");
  const html = envoltura({
    preencabezado: "Elige una contraseña nueva para Interact2Hack.",
    titulo: "Elige una contraseña nueva",
    cuerpo: `
      <p style="margin:0 0 16px 0;">Pediste recuperar el acceso. El botón abre la herramienta para escribir la contraseña nueva.</p>
      ${boton(datos.enlace, "Elegir contraseña nueva")}
      <p style="margin:24px 0 0 0;color:${TEXTO_SUAVE};font-size:13px;">Si no pediste esto, ignora el correo. El enlace vence.</p>
      <p style="margin:8px 0 0 0;color:${TEXTO_SUAVE};font-size:13px;word-break:break-all;">Si el botón no abre, copia el enlace que te llegó en la versión de texto de este correo.</p>
    `,
  });
  return { asunto, texto, html };
}
