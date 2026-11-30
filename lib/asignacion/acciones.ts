"use server";

import { revalidatePath } from "next/cache";

import {
  asegurarDisponibles,
  ejecutarReasignacion,
} from "@/lib/asignacion/servidor";
import { obtenerPerfilActual } from "@/lib/auth/sesion";
import { crearClienteServidor } from "@/lib/supabase/servidor";
import { instanteDesdeLocalEcuador } from "@/lib/tareas/validacion";
import { obtenerTareaTarjeta } from "@/lib/tareas/consultas";

export type ResultadoReasignar =
  | { ok: true; datos: { id: string } }
  | { ok: false; error: string; campos?: Record<string, string> };

const LOCAL_ECUADOR = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;

export async function reasignarTarea(
  tareaId: string,
  formData: FormData,
): Promise<ResultadoReasignar> {
  const perfil = await obtenerPerfilActual();
  if (!perfil || perfil.rol !== "admin") {
    return { ok: false, error: "No puedes reasignar tareas." };
  }

  const tarea = await obtenerTareaTarjeta(tareaId);
  if (!tarea) return { ok: false, error: "Esa tarea no existe." };
  if (tarea.estado !== "vencida") {
    return { ok: false, error: "Solo se reasignan las tareas vencidas." };
  }

  const nuevaHora = String(formData.get("nuevaHora") ?? "");
  if (!LOCAL_ECUADOR.test(nuevaHora)) {
    return {
      ok: false,
      error: "Revisa los campos.",
      campos: { nuevaHora: "Escribe la nueva hora de vencimiento." },
    };
  }
  const venceEn = instanteDesdeLocalEcuador(nuevaHora);
  if (Number.isNaN(venceEn.getTime()) || venceEn.getTime() <= Date.now()) {
    return {
      ok: false,
      error: "Revisa los campos.",
      campos: {
        nuevaHora: "La nueva hora de vencimiento tiene que ser posterior a ahora.",
      },
    };
  }

  const responsables = formData
    .getAll("responsables")
    .map((valor) => String(valor))
    .filter(Boolean);
  const supabase = await crearClienteServidor();
  const disponibles = await asegurarDisponibles(
    supabase,
    responsables,
    venceEn,
    Boolean(tarea.paraTodos),
  );
  if (!disponibles.ok) return { ok: false, error: disponibles.error };

  const resultado = await ejecutarReasignacion(
    supabase,
    tareaId,
    venceEn,
    responsables,
  );
  if (!resultado.ok) return { ok: false, error: resultado.error };

  revalidatePath("/tareas");
  revalidatePath("/tablero");
  revalidatePath(`/tareas/${tareaId}/reasignar`);
  revalidatePath(`/tarea/${tareaId}`);
  return { ok: true, datos: { id: tareaId } };
}
