import { connection } from "next/server";

import { FormularioNuevaTarea } from "@/app/(admin)/tareas/nueva/formulario";
import { listarLugares } from "@/lib/lugares/consultas";
import { listarOpcionesResponsables } from "@/lib/tareas/consultas";

export const instant = false;

export default async function PaginaNuevaTarea() {
  await connection();
  const opciones = await listarOpcionesResponsables();
  const lugares = (await listarLugares()).map((lugar) => lugar.nombre);

  return (
    <div className="mx-auto w-full max-w-3xl">
      <FormularioNuevaTarea opciones={opciones} lugares={lugares} />
    </div>
  );
}
