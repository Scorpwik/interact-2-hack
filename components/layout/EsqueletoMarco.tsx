import { EstadoCargando } from "@/components/ui-i2h/EstadoCargando";

import { LogoMarca } from "./LogoMarca";

export function EsqueletoMarco() {
  return (
    <div className="flex min-h-dvh flex-col bg-fondo" aria-busy="true">
      <header className="border-b border-borde bg-superficie">
        <div className="mx-auto flex max-w-[length:var(--ancho-contenido,1200px)] items-center px-esp-4 py-esp-2">
          <LogoMarca href="/" />
        </div>
      </header>
      <div className="px-esp-4 py-esp-4">
        <EstadoCargando filas={4} />
      </div>
    </div>
  );
}
