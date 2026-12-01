import { Suspense, type ReactNode } from "react";

import { EsqueletoMarco } from "@/components/layout/EsqueletoMarco";
import { MarcoEstudiante } from "@/app/(estudiante)/marco";
import { cerrarSesion } from "@/lib/auth/acciones";
import { requiereSesion } from "@/lib/auth/sesion";

export const instant = false;

export default function LayoutEstudiante({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<EsqueletoMarco />}>
      <EstudianteListo>{children}</EstudianteListo>
    </Suspense>
  );
}

async function EstudianteListo({ children }: { children: ReactNode }) {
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
