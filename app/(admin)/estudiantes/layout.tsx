import type { ReactNode } from "react";

import { ContenedorAvisos } from "@/components/ui-i2h/Avisos";
import { MarcoApp } from "@/components/layout/MarcoApp";
import { cerrarSesion } from "@/lib/auth/acciones";
import { requiereAdmin } from "@/lib/auth/sesion";

export const instant = false;

export default async function LayoutEstudiantes({
  children,
}: {
  children: ReactNode;
}) {
  const perfil = await requiereAdmin();
  return (
    <MarcoApp
      rol="admin"
      destinoActivo="estudiantes"
      nombreUsuario={perfil.nombre}
      accionCerrarSesion={cerrarSesion}
    >
      <ContenedorAvisos />
      {children}
    </MarcoApp>
  );
}
