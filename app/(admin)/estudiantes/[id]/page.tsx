import { connection } from "next/server";
import { notFound } from "next/navigation";

import { CompletadasVista } from "@/components/pantallas/CompletadasVista";
import { listarCompletadasDe } from "@/lib/usuarios/completadas";
import { obtenerUsuario } from "@/lib/usuarios/consultas";

export const instant = false;

export default async function PaginaHistorialEstudiante({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const { id } = await params;
  const usuario = await obtenerUsuario(id);
  if (!usuario || usuario.rol !== "estudiante") notFound();
  const tareas = await listarCompletadasDe(id);

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-esp-5">
      <p className="font-texto text-cuerpo text-texto-suave">{usuario.nombre}</p>
      <CompletadasVista tareas={tareas} />
    </div>
  );
}
