"use server";

import { revalidatePath } from "next/cache";

import { obtenerPerfilActual } from "@/lib/auth/sesion";
import { crearClienteServidor } from "@/lib/supabase/servidor";
import type { ResultadoAccion } from "@/lib/tipos";

type RpcError = { message: string; details?: string };

type ClienteRpc = {
  rpc(
    fn: string,
    args: Record<string, string | boolean>,
  ): PromiseLike<{ error: RpcError | null }>;
};

export type ResultadoMarcar =
  | { ok: true; datos: void }
  | { ok: false; error: string; tareaAbiertaId?: string };

function mensajeDe(error: RpcError | null, respaldo: string): string {
  if (!error?.message) return respaldo;
  const recorte = error.message.split("\n")[0]?.trim() ?? respaldo;
  return recorte || respaldo;
}

function uuidEn(detalle: string | undefined): string | undefined {
  if (!detalle) return undefined;
  const valor = detalle.trim();
  return /^[0-9a-f-]{36}$/i.test(valor) ? valor : undefined;
}

async function llamarRpc(
  fn: string,
  args: Record<string, string | boolean>,
  respaldo: string,
): Promise<ResultadoMarcar> {
  const perfil = await obtenerPerfilActual();
  if (!perfil) {
    return { ok: false, error: "Inicia sesión." };
  }

  const supabase = await crearClienteServidor();
  const { error } = await (supabase as unknown as ClienteRpc).rpc(fn, args);
  if (error) {
    return {
      ok: false,
      error: mensajeDe(error, respaldo),
      tareaAbiertaId: uuidEn(error.details),
    };
  }

  revalidatePath("/mis-tareas");
  revalidatePath("/completadas");
  revalidatePath("/tareas");
  return { ok: true, datos: undefined };
}

export async function registrarPresencia(
  tareaId: string,
): Promise<ResultadoAccion<void>> {
  return llamarRpc(
    "registrar_presencia",
    { p_tarea: tareaId },
    "No se pudo registrar que estás en la tarea.",
  );
}

export async function marcarPaso(
  pasoId: string,
  marcado: boolean,
  tareaId: string,
): Promise<ResultadoMarcar> {
  const resultado = await llamarRpc(
    "marcar_paso",
    { p_paso: pasoId, p_marcado: marcado },
    "No se pudo guardar el paso.",
  );
  if (resultado.ok) revalidatePath(`/tarea/${tareaId}`);
  return resultado;
}

export async function escribirObservacion(
  tareaId: string,
  texto: string,
): Promise<ResultadoAccion<void>> {
  const resultado = await llamarRpc(
    "escribir_observacion",
    { p_tarea: tareaId, p_texto: texto },
    "No se pudo guardar la observación.",
  );
  if (resultado.ok) revalidatePath(`/tarea/${tareaId}`);
  return resultado;
}

export async function completarTarea(
  tareaId: string,
  observacion: string,
): Promise<ResultadoAccion<void>> {
  const resultado = await llamarRpc(
    "completar_tarea",
    { p_tarea: tareaId, p_observacion: observacion },
    "No se pudo completar la tarea.",
  );
  if (resultado.ok) revalidatePath(`/tarea/${tareaId}`);
  return resultado;
}
