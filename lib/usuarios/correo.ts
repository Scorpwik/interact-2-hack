"use server";

import { crearClienteServidor } from "@/lib/supabase/servidor";
import type { ResultadoAccion } from "@/lib/tipos";

function origenPublico(): string {
  const sitio = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (sitio) return sitio;
  const vercel = process.env.VERCEL_URL;
  if (vercel) return `https://${vercel.replace(/\/$/, "")}`;
  return "http://localhost:3000";
}

async function enviarEnlaceDeAcceso(correo: string): Promise<void> {
  const supabase = await crearClienteServidor();
  await supabase.auth.resetPasswordForEmail(correo, {
    redirectTo: `${origenPublico()}/login`,
  });
}

export async function pedirRecuperacion(
  correo: string,
): Promise<ResultadoAccion<void>> {
  const recortado = correo.trim();
  if (!recortado) {
    return { ok: false, error: "Escribe el correo." };
  }
  await enviarEnlaceDeAcceso(recortado);
  return { ok: true, datos: undefined };
}

export async function enviarAccesoAlCrear(correo: string): Promise<void> {
  const recortado = correo.trim();
  if (!recortado) return;
  await enviarEnlaceDeAcceso(recortado);
}
