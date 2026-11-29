import Link from "next/link";

import { Icono } from "@/components/ui-i2h/Icono";
import { Boton } from "@/components/ui-i2h/Boton";
import type { Rol } from "@/lib/tipos";

import { destinosDe, type ClaveDestino } from "./destinos";

const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

export function BarraSuperior({
  rol,
  destinoActivo,
  nombreUsuario,
  accionCerrarSesion,
}: {
  rol: Rol;
  destinoActivo: string;
  nombreUsuario: string;
  accionCerrarSesion: () => Promise<void>;
}) {
  return (
    <header className="hidden border-b border-borde bg-superficie md:block">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-esp-3 px-esp-4 py-esp-2">
        <p className="min-w-0 break-words font-texto text-meta text-texto-suave">
          {nombreUsuario}
        </p>
        <nav aria-label="Principal" className="min-w-0 flex-1">
          <ul className="flex flex-wrap gap-esp-2">
            {destinosDe(rol).map((destino) => {
              const activo = destino.clave === (destinoActivo as ClaveDestino);
              return (
                <li key={destino.clave}>
                  <Link
                    href={destino.href}
                    aria-current={activo ? "page" : undefined}
                    className={`inline-flex min-h-esp-7 items-center gap-esp-2 px-esp-3 ${FOCO} ${activo ? "text-texto" : "text-texto-suave"}`}
                  >
                    <Icono icono={destino.icono} tamanio={24} />
                    <span className="font-texto text-kicker font-semibold">
                      {destino.texto}
                    </span>
                    {activo ? (
                      <span
                        aria-hidden
                        className="size-esp-2 bg-activo"
                        style={{ borderRadius: "var(--radio-circulo)" }}
                      />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <form
          action={async () => {
            await accionCerrarSesion();
          }}
        >
          <Boton variante="secundario" type="submit">
            Cerrar sesión
          </Boton>
        </form>
      </div>
    </header>
  );
}
