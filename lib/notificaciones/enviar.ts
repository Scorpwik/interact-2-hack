import { createPrivateKey, createSign } from "node:crypto";

function jwtVapid(audiencia: string, sub: string, privada: string): string | null {
  try {
    const encabezado = Buffer.from(
      JSON.stringify({ typ: "JWT", alg: "ES256" }),
    ).toString("base64url");
    const cuerpo = Buffer.from(
      JSON.stringify({
        aud: audiencia,
        exp: Math.floor(Date.now() / 1000) + 12 * 3600,
        sub,
      }),
    ).toString("base64url");
    const dato = `${encabezado}.${cuerpo}`;
    const pem = privada.includes("BEGIN")
      ? privada
      : `-----BEGIN PRIVATE KEY-----\n${privada}\n-----END PRIVATE KEY-----`;
    const key = createPrivateKey(pem);
    const firma = createSign("SHA256")
      .update(dato)
      .sign({ key, dsaEncoding: "ieee-p1363" });
    return `${dato}.${Buffer.from(firma).toString("base64url")}`;
  } catch {
    return null;
  }
}

export async function enviarPush(opciones: {
  endpoint: string;
  cuerpo: string;
}): Promise<boolean> {
  const privada = process.env.VAPID_PRIVATE_KEY;
  const publica = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
  const correo = process.env.VAPID_MAILTO ?? "mailto:aviso@interact2hack.test";
  if (!privada || !publica) return false;
  const jwt = jwtVapid(new URL(opciones.endpoint).origin, correo, privada);
  if (!jwt) return false;
  const respuesta = await fetch(opciones.endpoint, {
    method: "POST",
    headers: {
      TTL: "60",
      Authorization: `vapid t=${jwt}, k=${publica}`,
    },
    body: opciones.cuerpo,
  });
  return respuesta.ok || respuesta.status === 201;
}
