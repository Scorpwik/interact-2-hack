import type { TareaTablero } from "@/lib/tablero/agrupar";

/**
 * Todo lo relacionado a un estudiante: las tareas donde es responsable
 * (en ejecución, pendientes, vencidas, completadas) y las urgentes abiertas,
 * que son para todos los estudiantes.
 */
export function filtrarTareasDe(
  tareas: TareaTablero[],
  perfilId: string,
): TareaTablero[] {
  return tareas.filter((tarea) => {
    const esResponsable = tarea.responsables.some(
      (persona) => persona.id === perfilId,
    );
    if (esResponsable) return true;
    return Boolean(tarea.paraTodos) && tarea.estado !== "completada";
  });
}
