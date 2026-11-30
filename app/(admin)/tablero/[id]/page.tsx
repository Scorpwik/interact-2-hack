import { connection } from "next/server";
import { notFound } from "next/navigation";

import { DetalleTableroCliente } from "@/app/(admin)/tablero/[id]/detalle";
import { requiereAdmin } from "@/lib/auth/sesion";
import { obtenerDetalleTarea } from "@/lib/ejecucion/consultas";
import { listarEventosEjecucion } from "@/lib/tablero/historial";

export const instant = false;

export default async function PaginaDetalleTablero({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const perfil = await requiereAdmin();
  const { id } = await params;
  const tarea = await obtenerDetalleTarea(id);
  if (!tarea) notFound();
  const eventos = await listarEventosEjecucion(id);
  const esResponsable = tarea.responsables.some(
    (persona) => persona.id === perfil.id,
  );

  return (
    <DetalleTableroCliente
      inicial={tarea}
      eventos={eventos}
      esResponsable={esResponsable}
    />
  );
}
