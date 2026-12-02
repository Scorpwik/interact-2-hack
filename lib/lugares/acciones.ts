"use server";

import { revalidatePath } from "next/cache";

import { requiereAdmin } from "@/lib/auth/sesion";
import { crearClienteServidor } from "@/lib/supabase/servidor";
import type { ResultadoAccion } from "@/lib/tipos";

function leerNombre(formData: FormData): string {
  return String(formData.get("nombre") ?? "").trim();
}

function revalidar() {
  revalidatePath("/lugares");
  revalidatePath("/tareas/nueva");
  revalidatePath("/tablero");
}

export async function crearLugar(
  formData: FormData,
): Promise<ResultadoAccion<void>> {
  await requiereAdmin();
  const nombre = leerNombre(formData);
  if (!nombre) {
    return { ok: false, error: "Escribe el nombre del lugar.", campos: { nombre: "Escribe el nombre del lugar." } };
  }
  const supabase = await crearClienteServidor();
  const { error } = await supabase.from("lugares").insert({ nombre });
  if (error) {
    return { ok: false, error: "Ese lugar ya está en la lista." };
  }
  revalidar();
  return { ok: true, datos: undefined };
}

export async function editarLugar(
  lugarId: string,
  formData: FormData,
): Promise<ResultadoAccion<void>> {
  await requiereAdmin();
  const nombre = leerNombre(formData);
  if (!nombre) {
    return { ok: false, error: "Escribe el nombre del lugar.", campos: { nombre: "Escribe el nombre del lugar." } };
  }
  const supabase = await crearClienteServidor();
  const { data: actual } = await supabase
    .from("lugares")
    .select("id, nombre")
    .eq("id", lugarId)
    .maybeSingle();
  if (!actual) return { ok: false, error: "Ese lugar no existe." };

  const { error } = await supabase
    .from("lugares")
    .update({ nombre })
    .eq("id", lugarId);
  if (error) {
    return { ok: false, error: "Ese lugar ya está en la lista." };
  }
  if (actual.nombre !== nombre) {
    await supabase.from("tareas").update({ lugar: nombre }).eq("lugar", actual.nombre);
  }
  revalidar();
  return { ok: true, datos: undefined };
}

export async function eliminarLugar(lugarId: string): Promise<ResultadoAccion<void>> {
  await requiereAdmin();
  const supabase = await crearClienteServidor();
  const { data: actual } = await supabase
    .from("lugares")
    .select("id, nombre")
    .eq("id", lugarId)
    .maybeSingle();
  if (!actual) return { ok: false, error: "Ese lugar no existe." };

  const { count } = await supabase
    .from("tareas")
    .select("id", { count: "exact", head: true })
    .eq("lugar", actual.nombre);
  if ((count ?? 0) > 0) {
    return {
      ok: false,
      error: "No se puede eliminar: hay tareas en ese lugar.",
    };
  }

  const { error } = await supabase.from("lugares").delete().eq("id", lugarId);
  if (error) return { ok: false, error: "No se pudo eliminar el lugar." };
  revalidar();
  return { ok: true, datos: undefined };
}
