import { connection } from "next/server";

import { PorLugarCliente } from "@/app/(estudiante)/por-lugar/por-lugar-cliente";
import { requiereSesion } from "@/lib/auth/sesion";
import { listarMisTareas } from "@/lib/ejecucion/consultas";

export const instant = false;

export default async function PaginaPorLugar() {
  await connection();
  const perfil = await requiereSesion();
  const { tareas } = await listarMisTareas(perfil.id);

  return <PorLugarCliente abiertas={tareas} rol={perfil.rol} perfilId={perfil.id} />;
}
