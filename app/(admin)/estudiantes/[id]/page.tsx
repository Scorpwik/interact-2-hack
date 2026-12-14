import { connection } from "next/server";
import { notFound } from "next/navigation";

import { TareasEstudianteVista } from "@/components/pantallas/TareasEstudianteVista";
import { requiereAdmin } from "@/lib/auth/sesion";
import { obtenerUsuario } from "@/lib/usuarios/consultas";
import { listarTareasDe } from "@/lib/usuarios/tareasDe";

export const instant = false;

export default async function PaginaTareasEstudiante({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  await requiereAdmin();
  const { id } = await params;
  const usuario = await obtenerUsuario(id);
  if (!usuario || usuario.rol !== "estudiante") notFound();
  const tareas = await listarTareasDe(id);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col">
      <TareasEstudianteVista nombre={usuario.nombre} tareas={tareas} />
    </div>
  );
}
