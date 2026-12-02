import type { ReactNode } from "react";

import { MarcoConPerfil } from "@/components/layout/MarcoSesion";

export const instant = false;

export default function LayoutTablero({ children }: { children: ReactNode }) {
  return (
    <MarcoConPerfil destinoActivo="tablero" exigeAdmin>
      {children}
    </MarcoConPerfil>
  );
}
