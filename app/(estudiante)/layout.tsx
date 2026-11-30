import type { ReactNode } from "react";

import { MarcoEstudiante } from "@/app/(estudiante)/marco";
import { cerrarSesion } from "@/lib/auth/acciones";
import { requiereSesion } from "@/lib/auth/sesion";

export const instant = false;

export default async function LayoutEstudiante({
  children,
}: {
  children: ReactNode;
}) {
  const perfil = await requiereSesion();

  return (
    <MarcoEstudiante
      rol={perfil.rol}
      nombreUsuario={perfil.nombre}
      accionCerrarSesion={cerrarSesion}
    >
      {children}
    </MarcoEstudiante>
  );
}
