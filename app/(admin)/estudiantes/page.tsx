import { connection } from "next/server";

import { EstudiantesVista } from "@/components/pantallas/EstudiantesVista";
import { listarEstudiantesPanel } from "@/lib/usuarios/consultas";

export const instant = false;

export default async function PaginaEstudiantes() {
  await connection();
  const estudiantes = await listarEstudiantesPanel();
  return (
    <div className="mx-auto w-full max-w-3xl">
      <EstudiantesVista estudiantes={estudiantes} />
    </div>
  );
}
