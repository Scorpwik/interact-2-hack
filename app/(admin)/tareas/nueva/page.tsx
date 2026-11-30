import { connection } from "next/server";

import { FormularioNuevaTarea } from "@/app/(admin)/tareas/nueva/formulario";
import { listarOpcionesResponsables } from "@/lib/tareas/consultas";

export const instant = false;

export default async function PaginaNuevaTarea() {
  await connection();
  const opciones = await listarOpcionesResponsables();

  return (
    <div className="mx-auto w-full max-w-3xl">
      <FormularioNuevaTarea opciones={opciones} />
    </div>
  );
}
