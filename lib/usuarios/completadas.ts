import { listarTareasTarjeta } from "@/lib/tareas/consultas";
import type { TareaTarjeta } from "@/lib/tipos";

export async function listarCompletadasDe(
  perfilId: string,
  ahora?: Date,
): Promise<TareaTarjeta[]> {
  const tareas = await listarTareasTarjeta(ahora);
  return tareas.filter(
    (tarea) =>
      tarea.estado === "completada" &&
      tarea.responsables.some((persona) => persona.id === perfilId),
  );
}
