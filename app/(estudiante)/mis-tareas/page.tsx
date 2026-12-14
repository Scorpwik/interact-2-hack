import { connection } from "next/server";

import { ListaMisTareasCliente } from "@/app/(estudiante)/mis-tareas/lista-cliente";
import { requiereSesion } from "@/lib/auth/sesion";
import { listarMisTareas } from "@/lib/ejecucion/consultas";

export const instant = false;

export default async function PaginaMisTareas() {
  await connection();
  const perfil = await requiereSesion();
  const { tareas, completadas } = await listarMisTareas(perfil.id);

  return (
    <ListaMisTareasCliente
      abiertas={tareas}
      completadas={completadas}
      rol={perfil.rol}
      perfilId={perfil.id}
    />
  );
}
