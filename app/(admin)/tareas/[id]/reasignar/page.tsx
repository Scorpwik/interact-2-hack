import { connection } from "next/server";
import { notFound, redirect } from "next/navigation";

import { FormularioReasignar } from "@/app/(admin)/tareas/[id]/reasignar/formulario";
import {
  listarOpcionesResponsables,
  obtenerTareaTarjeta,
} from "@/lib/tareas/consultas";

export const instant = false;

export default async function PaginaReasignar({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const { id } = await params;
  const tarea = await obtenerTareaTarjeta(id);
  if (!tarea) notFound();
  if (tarea.estado !== "vencida") {
    redirect("/tablero");
  }
  const opciones = (await listarOpcionesResponsables()).map((opcion) => ({
    ...opcion,
    seleccionado: tarea.responsables.some((persona) => persona.id === opcion.id),
  }));

  return (
    <div className="mx-auto w-full max-w-3xl">
      <FormularioReasignar tarea={tarea} opciones={opciones} />
    </div>
  );
}
