import type { ReactNode } from "react";

import { MarcoConPerfil } from "@/components/layout/MarcoSesion";

export const instant = false;

export default function LayoutTareas({ children }: { children: ReactNode }) {
  return (
    <MarcoConPerfil destinoActivo="tareas" exigeAdmin>
      {children}
    </MarcoConPerfil>
  );
}
