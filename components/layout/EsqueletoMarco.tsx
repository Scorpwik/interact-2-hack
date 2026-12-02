"use client";

import { usePathname } from "next/navigation";

import {
  EstadoCargando,
  formaDeRuta,
  type FormaCarga,
} from "@/components/ui-i2h/EstadoCargando";

import { LogoMarca } from "./LogoMarca";

export function EsqueletoMarco({ forma }: { forma?: FormaCarga }) {
  const ruta = usePathname();
  return (
    <div className="flex min-h-dvh flex-col bg-fondo" aria-busy="true">
      <header className="border-b border-borde bg-superficie">
        <div className="mx-auto flex max-w-[length:var(--ancho-contenido,1200px)] items-center px-esp-4 py-esp-2">
          <LogoMarca href="/" />
        </div>
      </header>
      <div className="min-w-0 flex-1 px-esp-4 py-esp-4">
        <div className="mx-auto w-full min-w-0 max-w-[length:var(--ancho-contenido,1200px)]">
          <EstadoCargando forma={forma ?? formaDeRuta(ruta)} />
        </div>
      </div>
    </div>
  );
}
