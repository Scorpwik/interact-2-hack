"use client";

import Link, { useLinkStatus } from "next/link";
import type { ReactNode } from "react";

import { Icono } from "@/components/ui-i2h/Icono";
import type { Rol } from "@/lib/tipos";

import { destinosDe, type ClaveDestino } from "./destinos";

const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

function ContenidoEnlace({ children }: { children: ReactNode }) {
  const { pending } = useLinkStatus();
  return (
    <span
      aria-busy={pending || undefined}
      className={`flex min-h-esp-7 w-full min-w-0 flex-col items-center justify-center gap-esp-1 ${pending ? "opacity-60" : ""}`}
    >
      {children}
      {pending ? <span className="sr-only">Cargando</span> : null}
    </span>
  );
}

export function BarraInferior({
  rol,
  destinoActivo,
}: {
  rol: Rol;
  destinoActivo: string;
}) {
  return (
    <nav
      aria-label="Principal"
      className="fixed inset-x-0 bottom-0 z-10 border-t border-borde bg-superficie md:hidden"
    >
      <ul
        className={`grid w-full ${destinosDe(rol).length === 3 ? "grid-cols-3" : "grid-cols-4"}`}
      >
        {destinosDe(rol).map((destino) => {
          const activo = destino.clave === (destinoActivo as ClaveDestino);
          return (
            <li key={destino.clave} className="min-w-0">
              <Link
                href={destino.href}
                prefetch
                aria-current={activo ? "page" : undefined}
                className={`flex min-h-esp-7 w-full flex-col items-center justify-center px-esp-1 text-center ${FOCO} ${activo ? "text-texto" : "text-texto-suave"}`}
              >
                <ContenidoEnlace>
                  <Icono icono={destino.icono} tamanio={24} />
                  <span className="block w-full text-center font-texto text-kicker font-semibold leading-tight break-words">
                    {destino.texto}
                  </span>
                  {activo ? (
                    <span
                      aria-hidden
                      className="size-esp-1 bg-activo"
                      style={{ borderRadius: "var(--radio-circulo)" }}
                    />
                  ) : (
                    <span aria-hidden className="size-esp-1" />
                  )}
                </ContenidoEnlace>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
