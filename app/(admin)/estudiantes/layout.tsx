import type { ReactNode } from "react";

import { MarcoConPerfil } from "@/components/layout/MarcoSesion";

export const instant = false;

export default function LayoutEstudiantes({ children }: { children: ReactNode }) {
  return (
    <MarcoConPerfil destinoActivo="personas" exigeAdmin>
      {children}
    </MarcoConPerfil>
  );
}
