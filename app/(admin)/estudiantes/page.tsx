import { redirect } from "next/navigation";

// El panel de estudiantes ahora vive dentro de Personas (/usuarios).
export default function PaginaEstudiantes() {
  redirect("/usuarios");
}
