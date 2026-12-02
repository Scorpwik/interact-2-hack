import { connection } from "next/server";
import { notFound, redirect } from "next/navigation";

import { FormularioEditarTarea } from "@/app/(admin)/tareas/[id]/editar/formulario";
import { listarLugares } from "@/lib/lugares/consultas";
import { obtenerParaEditar, tomarBloqueo } from "@/lib/tareas/edicion";

export const instant = false;

export default async function PaginaEditarTarea({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const { id } = await params;
  const tomado = await tomarBloqueo(id);
  if (!tomado.ok) {
    redirect(`/tareas?aviso=${encodeURIComponent(tomado.error)}`);
  }
  const datos = await obtenerParaEditar(id);
  if (!datos) notFound();
  const lugares = (await listarLugares()).map((lugar) => lugar.nombre);

  return (
    <div className="mx-auto w-full max-w-3xl">
      <FormularioEditarTarea
        tareaId={id}
        valores={datos.valores}
        opciones={datos.opciones}
        lugares={lugares}
        puedeEliminar={datos.puedeEliminar}
      />
    </div>
  );
}
