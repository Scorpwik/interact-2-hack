import { connection } from "next/server";
import { notFound } from "next/navigation";

import { DetalleTareaCliente } from "@/app/(estudiante)/tarea/[id]/detalle";
import { requiereSesion } from "@/lib/auth/sesion";
import { obtenerDetalleTarea } from "@/lib/ejecucion/consultas";

export const instant = false;

export default async function PaginaDetalleTarea({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const perfil = await requiereSesion();
  const { id } = await params;
  const tarea = await obtenerDetalleTarea(id);
  if (!tarea) notFound();

  const esResponsable =
    tarea.paraTodos ||
    tarea.responsables.some((persona) => persona.id === perfil.id);

  return (
    <DetalleTareaCliente inicial={tarea} esResponsable={esResponsable} />
  );
}
