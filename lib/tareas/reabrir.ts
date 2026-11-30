"use server";

import { revalidatePath } from "next/cache";

import { obtenerPerfilActual } from "@/lib/auth/sesion";
import { crearClienteServidor } from "@/lib/supabase/servidor";
import type { ResultadoAccion } from "@/lib/tipos";

type RpcError = { message: string };

type ClienteRpc = {
  rpc(
    fn: string,
    args?: Record<string, string>,
  ): PromiseLike<{ error: RpcError | null }>;
};

function mensajeRpc(error: RpcError | null, respaldo: string): string {
  if (!error?.message) return respaldo;
  return error.message.split("\n")[0]?.trim() || respaldo;
}

export async function reabrirTarea(
  tareaId: string,
): Promise<ResultadoAccion<void>> {
  const perfil = await obtenerPerfilActual();
  if (!perfil || perfil.rol !== "admin") {
    return { ok: false, error: "Solo un administrador puede reabrir." };
  }
  const supabase = await crearClienteServidor();
  const { error } = await (supabase as unknown as ClienteRpc).rpc(
    "reabrir_tarea",
    { p_tarea: tareaId },
  );
  if (error) {
    return { ok: false, error: mensajeRpc(error, "No se pudo reabrir la tarea.") };
  }
  revalidatePath("/tablero");
  revalidatePath(`/tablero/${tareaId}`);
  revalidatePath("/tareas");
  return { ok: true, datos: undefined };
}
