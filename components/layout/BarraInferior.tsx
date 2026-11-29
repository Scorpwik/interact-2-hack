import Link from "next/link";

import { Icono } from "@/components/ui-i2h/Icono";
import type { Rol } from "@/lib/tipos";

import { destinosDe, type ClaveDestino } from "./destinos";

const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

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
      <ul className="flex">
        {destinosDe(rol).map((destino) => {
          const activo = destino.clave === (destinoActivo as ClaveDestino);
          return (
            <li key={destino.clave} className="min-w-0 flex-1">
              <Link
                href={destino.href}
                aria-current={activo ? "page" : undefined}
                className={`flex min-h-esp-7 flex-col items-center justify-center gap-esp-1 px-esp-1 ${FOCO} ${activo ? "text-texto" : "text-texto-suave"}`}
              >
                <Icono icono={destino.icono} tamanio={24} />
                <span className="max-w-full truncate font-texto text-kicker font-semibold">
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
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
