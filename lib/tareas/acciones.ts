"use server";

import { revalidatePath } from "next/cache";

import {
  asegurarDisponibles,
  asignarTodosLosEstudiantes,
} from "@/lib/asignacion/servidor";
import { obtenerPerfilActual } from "@/lib/auth/sesion";
import { crearClienteServidor } from "@/lib/supabase/servidor";
import { lugarExiste } from "@/lib/lugares/consultas";
import { validarTareaNueva } from "@/lib/tareas/validacion";
import type { ResultadoAccion } from "@/lib/tipos";

export type ResultadoCrearTarea =
  | { ok: true; datos: { id: string } }
  | { ok: false; error: string; campos?: Record<string, string> };

export async function crearTarea(
  formData: FormData,
): Promise<ResultadoCrearTarea> {
  const perfil = await obtenerPerfilActual();
  if (!perfil) {
    return { ok: false, error: "Inicia sesión para guardar la tarea." };
  }
  if (perfil.rol !== "admin") {
    return { ok: false, error: "No puedes crear tareas." };
  }

  const validado = validarTareaNueva(formData);
  if (!validado.ok) {
    return {
      ok: false,
      error: "Revisa los campos.",
      campos: validado.errores,
    };
  }

  if (!(await lugarExiste(validado.datos.lugar))) {
    return {
      ok: false,
      error: "Revisa los campos.",
      campos: { lugar: "Elige un lugar de la lista." },
    };
  }

  const supabase = await crearClienteServidor();
  const { datos, venceEn } = validado;
  const disponibles = await asegurarDisponibles(
    supabase,
    datos.responsables,
    venceEn,
    datos.urgente,
  );
  if (!disponibles.ok) return { ok: false, error: disponibles.error };

  const descripcion = datos.descripcion.length > 0 ? datos.descripcion : null;

  const { data: tarea, error: errorTarea } = await supabase
    .from("tareas")
    .insert({
      nombre: datos.nombre,
      descripcion,
      vence_en: venceEn.toISOString(),
      lugar: datos.lugar,
      urgente: datos.urgente,
      creada_por: perfil.id,
    })
    .select("id")
    .single();

  if (errorTarea || !tarea) {
    return { ok: false, error: "No se pudo guardar la tarea." };
  }

  const pasos = datos.pasos.map((texto, indice) => ({
    tarea: tarea.id,
    orden: indice + 1,
    texto,
  }));
  const { error: errorPasos } = await supabase.from("pasos").insert(pasos);
  if (errorPasos) {
    await supabase.from("tareas").delete().eq("id", tarea.id);
    return { ok: false, error: "No se pudieron guardar los pasos." };
  }

  if (datos.responsables.length > 0) {
    const filas = datos.responsables.map((perfilId) => ({
      tarea: tarea.id,
      perfil: perfilId,
    }));
    const { error: errorResponsables } = await supabase
      .from("responsables")
      .insert(filas);
    if (errorResponsables) {
      await supabase.from("tareas").delete().eq("id", tarea.id);
      return { ok: false, error: "No se pudieron guardar los responsables." };
    }
  }

  if (datos.urgente) {
    const urgente = await asignarTodosLosEstudiantes(supabase, tarea.id);
    if (!urgente.ok) {
      await supabase.from("tareas").delete().eq("id", tarea.id);
      return { ok: false, error: urgente.error };
    }
  }

  revalidatePath("/tareas");
  revalidatePath("/tablero");
  const resultado: ResultadoAccion<{ id: string }> = {
    ok: true,
    datos: { id: tarea.id },
  };
  return resultado;
}
