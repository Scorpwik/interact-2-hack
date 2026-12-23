"use server";

import type { EmailOtpType } from "@supabase/supabase-js";

import { crearClienteAdmin } from "@/lib/supabase/admin";
import { esCorreoDemoPublico } from "@/lib/demo/ambito";
import { crearClienteServidor } from "@/lib/supabase/servidor";
import type { ResultadoAccion } from "@/lib/tipos";
import {
  plantillaBienvenida,
  plantillaRecuperacion,
} from "@/lib/usuarios/plantillas-correo";
import { enviarCorreo } from "@/lib/usuarios/smtp";

function origenPublico(): string {
  const sitio = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (sitio) return sitio;
  const vercel = process.env.VERCEL_URL;
  if (vercel) return `https://${vercel.replace(/\/$/, "")}`;
  return "http://localhost:3000";
}

const TIPOS_OTP = new Set<EmailOtpType>([
  "signup",
  "invite",
  "magiclink",
  "recovery",
  "email_change",
  "email",
]);

function tipoOtp(valor: string): EmailOtpType {
  return TIPOS_OTP.has(valor as EmailOtpType) ? (valor as EmailOtpType) : "recovery";
}

async function enviarEnlaceDeRecuperacion(correo: string): Promise<void> {
  const origen = origenPublico();
  const admin = crearClienteAdmin();
  const { data, error } = await admin.auth.admin.generateLink({
    type: "recovery",
    email: correo,
    options: { redirectTo: `${origen}/login` },
  });
  const enlace = data?.properties?.action_link;
  if (error || !enlace) return;
  const mensaje = plantillaRecuperacion({ enlace, origen });
  await enviarCorreo({
    para: correo,
    asunto: mensaje.asunto,
    texto: mensaje.texto,
    html: mensaje.html,
  });
}

export async function pedirRecuperacion(
  correo: string,
): Promise<ResultadoAccion<void>> {
  const recortado = correo.trim();
  if (!recortado) {
    return { ok: false, error: "Escribe el correo." };
  }
  // Las cuentas públicas de prueba no cambian de contraseña.
  if (!esCorreoDemoPublico(recortado)) {
    await enviarEnlaceDeRecuperacion(recortado);
  }
  return { ok: true, datos: undefined };
}

export async function enviarAccesoAlCrear(datos: {
  nombre: string;
  correo: string;
  contrasena: string;
}): Promise<boolean> {
  const correo = datos.correo.trim();
  if (!correo) return false;
  const mensaje = plantillaBienvenida({
    nombre: datos.nombre,
    correo,
    contrasena: datos.contrasena,
    origen: origenPublico(),
  });
  const envio = await enviarCorreo({
    para: correo,
    asunto: mensaje.asunto,
    texto: mensaje.texto,
    html: mensaje.html,
  });
  return envio.ok;
}

export async function confirmarCodigo(
  code: string,
): Promise<ResultadoAccion<void>> {
  const supabase = await crearClienteServidor();
  const { error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) {
    return { ok: false, error: "Ese enlace no sirve o ya venció." };
  }
  return { ok: true, datos: undefined };
}

export async function confirmarToken(
  tokenHash: string,
  type: string,
): Promise<ResultadoAccion<void>> {
  const supabase = await crearClienteServidor();
  const { error } = await supabase.auth.verifyOtp({
    token_hash: tokenHash,
    type: tipoOtp(type),
  });
  if (error) {
    return { ok: false, error: "Ese enlace no sirve o ya venció." };
  }
  return { ok: true, datos: undefined };
}

export async function definirContrasenaRecuperada(
  formData: FormData,
): Promise<ResultadoAccion<void>> {
  const nueva = String(formData.get("nueva") ?? "");
  const repetir = String(formData.get("repetir") ?? "");
  if (nueva.length < 8) {
    return { ok: false, error: "La contraseña debe tener al menos 8 caracteres." };
  }
  if (nueva !== repetir) {
    return { ok: false, error: "Las contraseñas no coinciden." };
  }
  const supabase = await crearClienteServidor();
  const { data } = await supabase.auth.getUser();
  if (!data.user) {
    return { ok: false, error: "El enlace venció. Pide otro desde recuperar contraseña." };
  }
  const { error } = await supabase.auth.updateUser({ password: nueva });
  if (error) return { ok: false, error: "No se pudo guardar la contraseña." };
  return { ok: true, datos: undefined };
}
