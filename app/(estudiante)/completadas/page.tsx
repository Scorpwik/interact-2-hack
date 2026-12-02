import { connection } from "next/server";

import { CompletadasVista } from "@/components/pantallas/CompletadasVista";
import { requiereSesion } from "@/lib/auth/sesion";
import { listarMisTareas } from "@/lib/ejecucion/consultas";

export const instant = false;

export default async function PaginaCompletadas() {
  await connection();
  const perfil = await requiereSesion();
  const { completadas } = await listarMisTareas(perfil.id);

  return <CompletadasVista tareas={completadas} />;
}
