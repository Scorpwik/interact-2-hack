import { connection } from "next/server";

import { TiempoRealMisTareas } from "@/app/(estudiante)/mis-tareas/tiempo-real";
import { MisTareasVista } from "@/components/pantallas/MisTareasVista";
import { requiereSesion } from "@/lib/auth/sesion";
import { listarMisTareas } from "@/lib/ejecucion/consultas";

export const instant = false;

export default async function PaginaMisTareas() {
  await connection();
  const perfil = await requiereSesion();
  const { senal, tareas, completadas } = await listarMisTareas(perfil.id);
  const resto = tareas.filter((tarea) => tarea.id !== senal?.id);

  return (
    <>
      <TiempoRealMisTareas rol={perfil.rol} perfilId={perfil.id} />
      <MisTareasVista senal={senal} tareas={resto} completadas={completadas} />
    </>
  );
}
