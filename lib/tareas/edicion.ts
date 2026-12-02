"use server";

import { revalidatePath } from "next/cache";

import {
  asegurarDisponibles,
  asignarTodosLosEstudiantes,
} from "@/lib/asignacion/servidor";
import { obtenerPerfilActual } from "@/lib/auth/sesion";
import { crearClienteServidor } from "@/lib/supabase/servidor";
import { listarOpcionesResponsables } from "@/lib/tareas/consultas";
import { lugarExiste } from "@/lib/lugares/consultas";
import { validarTareaNueva } from "@/lib/tareas/validacion";
import type { EstadoTarea, OpcionResponsable, ResultadoAccion } from "@/lib/tipos";

export type ValoresEdicion = {
  nombre: string;
  descripcion: string;
  vence: string;
  lugar: string;
  pasos: string[];
  urgente: boolean;
};

function venceLocalEcuador(iso: string): string {
  const partes = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Guayaquil",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date(iso));
  const valor = (tipo: string) =>
    partes.find((parte) => parte.type === tipo)?.value ?? "00";
  return `${valor("year")}-${valor("month")}-${valor("day")}T${valor("hour")}:${valor("minute")}`;
}

type RpcError = { message: string };

type ClienteRpc = {
  rpc(
    fn: string,
    args?: Record<string, string>,
  ): PromiseLike<{ error: RpcError | null }>;
};

export type ResultadoEdicion =
  | { ok: true; datos: { id: string } }
  | { ok: false; error: string; campos?: Record<string, string> };

function mensajeRpc(error: RpcError | null, respaldo: string): string {
  if (!error?.message) return respaldo;
  return error.message.split("\n")[0]?.trim() || respaldo;
}

function puedeEditarCompleto(estado: string, pasosMarcados: number): boolean {
  if (estado === "pendiente") return true;
  if (estado === "sin_asignar" && pasosMarcados === 0) return true;
  return false;
}

function puedeAgregarResponsables(estado: string, pasosMarcados: number): boolean {
  return estado === "sin_asignar" && pasosMarcados > 0;
}

function puedeEliminar(estado: string, pasosMarcados: number): boolean {
  if (estado === "pendiente") return true;
  if (estado === "vencida") return true;
  if (estado === "sin_asignar" && pasosMarcados === 0) return true;
  return false;
}

function mensajeNoEditar(estado: string): string {
  if (estado === "en_ejecucion") {
    return "No se puede editar: la tarea está en ejecución.";
  }
  if (estado === "completada") {
    return "No se puede editar: la tarea está completada.";
  }
  if (estado === "vencida") {
    return "No se puede editar: la tarea está vencida.";
  }
  return "No se puede editar esta tarea.";
}

function mensajeNoEliminar(estado: string): string {
  if (estado === "en_ejecucion") {
    return "No se puede eliminar: la tarea está en ejecución.";
  }
  if (estado === "completada") {
    return "No se puede eliminar: la tarea está completada.";
  }
  return "No se puede eliminar esta tarea.";
}

async function filaVista(id: string) {
  const supabase = await crearClienteServidor();
  const { data } = await supabase
    .from("tareas_vista")
    .select("id, estado, pasos_marcados")
    .eq("id", id)
    .maybeSingle();
  return data;
}

export async function obtenerParaEditar(tareaId: string): Promise<{
  valores: ValoresEdicion;
  opciones: OpcionResponsable[];
  puedeEliminar: boolean;
  soloResponsables: boolean;
} | null> {
  const supabase = await crearClienteServidor();
  const { data: tarea } = await supabase
    .from("tareas")
    .select("id, nombre, descripcion, vence_en, lugar, urgente")
    .eq("id", tareaId)
    .maybeSingle();
  if (!tarea) return null;

  const fila = await filaVista(tareaId);
  const estado = fila?.estado ?? "";
  const marcados = fila?.pasos_marcados ?? 0;

  const { data: pasos } = await supabase
    .from("pasos")
    .select("texto, orden")
    .eq("tarea", tareaId)
    .order("orden");
  const { data: asignados } = await supabase
    .from("responsables")
    .select("perfil")
    .eq("tarea", tareaId);
  const ids = new Set((asignados ?? []).map((filaAsignado) => filaAsignado.perfil));
  const opciones = (await listarOpcionesResponsables()).map((opcion) => ({
    ...opcion,
    seleccionado: ids.has(opcion.id),
  }));

  return {
    valores: {
      nombre: tarea.nombre,
      descripcion: tarea.descripcion ?? "",
      vence: venceLocalEcuador(tarea.vence_en),
      lugar: tarea.lugar,
      pasos: (pasos ?? []).map((paso) => paso.texto),
      urgente: tarea.urgente,
    },
    opciones,
    puedeEliminar: puedeEliminar(estado, marcados),
    soloResponsables: puedeAgregarResponsables(estado, marcados),
  };
}

export async function tomarBloqueo(tareaId: string): Promise<ResultadoAccion<void>> {
  const perfil = await obtenerPerfilActual();
  if (!perfil || perfil.rol !== "admin") {
    return { ok: false, error: "No puedes editar tareas." };
  }
  const fila = await filaVista(tareaId);
  const estado = fila?.estado ?? "";
  const marcados = fila?.pasos_marcados ?? 0;
  if (
    !puedeEditarCompleto(estado, marcados) &&
    !puedeAgregarResponsables(estado, marcados)
  ) {
    return { ok: false, error: mensajeNoEditar(estado) };
  }
  const supabase = await crearClienteServidor();
  const { error } = await (supabase as unknown as ClienteRpc).rpc("tomar_bloqueo", {
    p_tarea: tareaId,
  });
  if (error) return { ok: false, error: mensajeRpc(error, "No se pudo tomar el bloqueo.") };
  return { ok: true, datos: undefined };
}

export async function renovarBloqueo(tareaId: string): Promise<ResultadoAccion<void>> {
  const supabase = await crearClienteServidor();
  const { error } = await (supabase as unknown as ClienteRpc).rpc("renovar_bloqueo", {
    p_tarea: tareaId,
  });
  if (error) return { ok: false, error: mensajeRpc(error, "No se pudo renovar el bloqueo.") };
  return { ok: true, datos: undefined };
}

export async function liberarBloqueo(tareaId: string): Promise<ResultadoAccion<void>> {
  const supabase = await crearClienteServidor();
  await (supabase as unknown as ClienteRpc).rpc("liberar_bloqueo", { p_tarea: tareaId });
  return { ok: true, datos: undefined };
}

export async function editarTarea(
  tareaId: string,
  formData: FormData,
): Promise<ResultadoEdicion> {
  const perfil = await obtenerPerfilActual();
  if (!perfil || perfil.rol !== "admin") {
    return { ok: false, error: "No puedes editar tareas." };
  }

  const fila = await filaVista(tareaId);
  if (!fila?.id || !fila.estado) {
    return { ok: false, error: "Esa tarea no existe." };
  }
  const estado = fila.estado as EstadoTarea;
  const marcados = fila.pasos_marcados ?? 0;

  if (puedeAgregarResponsables(estado, marcados)) {
    const ids = formData.getAll("responsables").map((valor) => String(valor));
    const supabase = await crearClienteServidor();
    const { data: tarea } = await supabase
      .from("tareas")
      .select("vence_en, urgente")
      .eq("id", tareaId)
      .maybeSingle();
    if (!tarea) return { ok: false, error: "Esa tarea no existe." };
    const disponibles = await asegurarDisponibles(
      supabase,
      ids,
      new Date(tarea.vence_en),
      tarea.urgente,
    );
    if (!disponibles.ok) return { ok: false, error: disponibles.error };
    if (ids.length > 0) {
      const { error } = await supabase.from("responsables").upsert(
        ids.map((perfilId) => ({ tarea: tareaId, perfil: perfilId })),
        { onConflict: "tarea,perfil" },
      );
      if (error) return { ok: false, error: "No se pudieron guardar los responsables." };
    }
    if (tarea.urgente) {
      const urgente = await asignarTodosLosEstudiantes(supabase, tareaId);
      if (!urgente.ok) return { ok: false, error: urgente.error };
    }
    await liberarBloqueo(tareaId);
    revalidatePath("/tareas");
    revalidatePath("/tablero");
    return { ok: true, datos: { id: tareaId } };
  }

  if (!puedeEditarCompleto(estado, marcados)) {
    return { ok: false, error: mensajeNoEditar(estado) };
  }

  const validado = validarTareaNueva(formData);
  if (!validado.ok) {
    return { ok: false, error: "Revisa los campos.", campos: validado.errores };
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
  const { error: errorTarea } = await supabase
    .from("tareas")
    .update({
      nombre: datos.nombre,
      descripcion: datos.descripcion.length > 0 ? datos.descripcion : null,
      vence_en: venceEn.toISOString(),
      lugar: datos.lugar,
      urgente: datos.urgente,
    })
    .eq("id", tareaId);
  if (errorTarea) return { ok: false, error: "No se pudo guardar la tarea." };

  await supabase.from("pasos").delete().eq("tarea", tareaId);
  const { error: errorPasos } = await supabase.from("pasos").insert(
    datos.pasos.map((texto, indice) => ({
      tarea: tareaId,
      orden: indice + 1,
      texto,
    })),
  );
  if (errorPasos) return { ok: false, error: "No se pudieron guardar los pasos." };

  await supabase.from("responsables").delete().eq("tarea", tareaId);
  if (datos.responsables.length > 0) {
    const { error: errorResp } = await supabase.from("responsables").insert(
      datos.responsables.map((perfilId) => ({ tarea: tareaId, perfil: perfilId })),
    );
    if (errorResp) return { ok: false, error: "No se pudieron guardar los responsables." };
  }

  if (datos.urgente) {
    const urgente = await asignarTodosLosEstudiantes(supabase, tareaId);
    if (!urgente.ok) return { ok: false, error: urgente.error };
  }

  await liberarBloqueo(tareaId);
  revalidatePath("/tareas");
  revalidatePath("/tablero");
  revalidatePath(`/tareas/${tareaId}/editar`);
  return { ok: true, datos: { id: tareaId } };
}

export async function eliminarTarea(tareaId: string): Promise<ResultadoAccion<void>> {
  const perfil = await obtenerPerfilActual();
  if (!perfil || perfil.rol !== "admin") {
    return { ok: false, error: "No puedes eliminar tareas." };
  }
  const fila = await filaVista(tareaId);
  if (!fila?.id || !fila.estado) {
    return { ok: false, error: "Esa tarea no existe." };
  }
  if (!puedeEliminar(fila.estado, fila.pasos_marcados ?? 0)) {
    return { ok: false, error: mensajeNoEliminar(fila.estado) };
  }
  const supabase = await crearClienteServidor();
  const { error } = await supabase.from("tareas").delete().eq("id", tareaId);
  if (error) return { ok: false, error: "No se pudo eliminar la tarea." };
  revalidatePath("/tareas");
  revalidatePath("/tablero");
  return { ok: true, datos: undefined };
}
