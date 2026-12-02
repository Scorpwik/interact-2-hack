import type { ReactNode } from "react";

import { MarcoConPerfil } from "@/components/layout/MarcoSesion";

export const instant = false;

export default function LayoutLugares({ children }: { children: ReactNode }) {
  return (
    <MarcoConPerfil destinoActivo="lugares" exigeAdmin>
      {children}
    </MarcoConPerfil>
  );
}
