import net from "node:net";
import tls from "node:tls";

import { cabeceraRemitente } from "@/lib/usuarios/remitente";

type SocketLectura = net.Socket;

function leerRespuesta(socket: SocketLectura): Promise<void> {
  return new Promise((resolve, reject) => {
    let buffer = "";
    const terminar = () => {
      socket.off("data", alDato);
      socket.off("error", alError);
    };
    const alError = (error: Error) => {
      terminar();
      reject(error);
    };
    const alDato = (chunk: Buffer) => {
      buffer += chunk.toString("utf8");
      if (!buffer.endsWith("\r\n")) return;
      const lineas = buffer.split("\r\n").filter((linea) => linea.length > 0);
      const ultima = lineas.at(-1);
      if (!ultima || ultima.length < 4 || ultima[3] === "-") return;
      terminar();
      const codigo = Number(ultima.slice(0, 3));
      if (codigo >= 400) reject(new Error("SMTP rechazó el mensaje."));
      else resolve();
    };
    socket.on("data", alDato);
    socket.once("error", alError);
  });
}

async function orden(socket: SocketLectura, linea: string): Promise<void> {
  const espera = leerRespuesta(socket);
  socket.write(`${linea}\r\n`);
  await espera;
}

function mejorar(socket: net.Socket, host: string): Promise<tls.TLSSocket> {
  return new Promise((resolve, reject) => {
    const seguro = tls.connect({ socket, servername: host }, () => resolve(seguro));
    seguro.once("error", reject);
  });
}

function citar(contenido: string): string {
  return contenido
    .replace(/\r?\n/g, "\r\n")
    .split("\r\n")
    .map((linea) => (linea.startsWith(".") ? `.${linea}` : linea))
    .join("\r\n");
}

function cuerpo(desde: string, para: string, asunto: string, texto: string, html?: string): string {
  const asuntoCodificado = `=?UTF-8?B?${Buffer.from(asunto, "utf8").toString("base64")}?=`;
  const frontera = "senal-de-turno";
  const cabecera = [
    `From: ${desde}`,
    `To: ${para}`,
    `Subject: ${asuntoCodificado}`,
    "MIME-Version: 1.0",
  ];
  if (!html) {
    return [
      ...cabecera,
      "Content-Type: text/plain; charset=utf-8",
      "Content-Transfer-Encoding: 8bit",
      "",
      citar(texto),
    ].join("\r\n");
  }
  return [
    ...cabecera,
    `Content-Type: multipart/alternative; boundary="${frontera}"`,
    "",
    `--${frontera}`,
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: 8bit",
    "",
    citar(texto),
    `--${frontera}`,
    "Content-Type: text/html; charset=utf-8",
    "Content-Transfer-Encoding: 8bit",
    "",
    citar(html),
    `--${frontera}--`,
  ].join("\r\n");
}

async function porSmtp(datos: {
  para: string;
  asunto: string;
  texto: string;
  html?: string;
}): Promise<boolean> {
  const host = process.env.SMTP_HOST;
  const usuario = process.env.SMTP_USER;
  const clave = process.env.SMTP_PASS;
  const desde = process.env.SMTP_FROM || cabeceraRemitente();
  if (!host || !usuario || !clave) return false;
  const puerto = Number(process.env.SMTP_PORT || "587");
  const implicito = puerto === 465;
  const crudo = implicito
    ? tls.connect({ host, port: puerto, servername: host })
    : net.connect({ host, port: puerto });
  crudo.setTimeout(10000);
  crudo.once("timeout", () => {
    crudo.destroy(new Error("timeout"));
  });

  try {
    await leerRespuesta(crudo);
    await orden(crudo, "EHLO senal-de-turno");
    const canal = implicito
      ? (crudo as tls.TLSSocket)
      : await (async () => {
          await orden(crudo, "STARTTLS");
          return mejorar(crudo, host);
        })();
    if (!implicito) {
      await orden(canal, "EHLO senal-de-turno");
    }
    await orden(canal, "AUTH LOGIN");
    await orden(canal, Buffer.from(usuario, "utf8").toString("base64"));
    await orden(canal, Buffer.from(clave, "utf8").toString("base64"));
    await orden(canal, `MAIL FROM:<${desde.match(/<([^>]+)>/)?.[1] ?? desde}>`);
    await orden(canal, `RCPT TO:<${datos.para}>`);
    await orden(canal, "DATA");
    const espera = leerRespuesta(canal);
    canal.write(`${cuerpo(desde, datos.para, datos.asunto, datos.texto, datos.html)}\r\n.\r\n`);
    await espera;
    await orden(canal, "QUIT");
    canal.end();
    return true;
  } catch {
    crudo.destroy();
    throw new Error("No se pudo enviar el correo.");
  }
}

async function porResend(datos: {
  para: string;
  asunto: string;
  texto: string;
  html?: string;
}): Promise<boolean> {
  const clave = process.env.RESEND_API_KEY;
  if (!clave) return false;
  const respuesta = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${clave}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: cabeceraRemitente(),
      to: [datos.para],
      subject: datos.asunto,
      text: datos.texto,
      html: datos.html,
    }),
  });
  if (!respuesta.ok) throw new Error("No se pudo enviar el correo.");
  return true;
}

export async function enviarCorreo(datos: {
  para: string;
  asunto: string;
  texto: string;
  html?: string;
}): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    if (await porResend(datos)) return { ok: true };
    if (await porSmtp(datos)) return { ok: true };
    return { ok: false, error: "No se pudo enviar el correo." };
  } catch {
    return { ok: false, error: "No se pudo enviar el correo." };
  }
}
