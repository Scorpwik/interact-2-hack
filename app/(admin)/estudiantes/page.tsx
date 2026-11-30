import { connection } from "next/server";

import { EstudiantesVista } from "@/components/pantallas/EstudiantesVista";
import { listarEstudiantesPanel } from "@/lib/usuarios/consultas";

export const instant = false;

export default async function PaginaEstudiantes() {
  await connection();
  const estudiantes = (await listarEstudiantesPanel()).slice().sort((a, b) => {
    if (a.numTareas === 0 && b.numTareas !== 0) return -1;
    if (a.numTareas !== 0 && b.numTareas === 0) return 1;
    return a.nombre.localeCompare(b.nombre, "es");
  });
  return (
    <div className="mx-auto w-full max-w-3xl">
      <EstudiantesVista estudiantes={estudiantes} />
    </div>
  );
}
