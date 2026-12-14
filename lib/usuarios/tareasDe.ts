import { listarTareasTablero } from "@/lib/tablero/consultas";
import { filtrarTareasDe } from "@/lib/usuarios/filtrarTareasDe";

export async function listarTareasDe(perfilId: string, ahora?: Date) {
  const tareas = await listarTareasTablero(ahora);
  return filtrarTareasDe(tareas, perfilId);
}
