"use client";

import Link, { useLinkStatus } from "next/link";
import type { ReactNode } from "react";

import { Icono } from "@/components/ui-i2h/Icono";
import { Boton } from "@/components/ui-i2h/Boton";
import type { Rol } from "@/lib/tipos";

import { destinosDe, type ClaveDestino } from "./destinos";
import { LogoMarca } from "./LogoMarca";

const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

function ContenidoEnlace({ children }: { children: ReactNode }) {
  const { pending } = useLinkStatus();
  return (
    <span
      aria-busy={pending || undefined}
      className={`inline-flex min-h-esp-7 items-center gap-esp-2 ${pending ? "opacity-60" : ""}`}
    >
      {children}
      {pending ? <span className="sr-only">Cargando</span> : null}
    </span>
  );
}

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
    <header className="border-b border-borde bg-superficie">
      <div className="mx-auto flex min-w-0 max-w-[length:var(--ancho-contenido,1200px)] items-center gap-esp-3 px-esp-4 py-esp-2">
        <div className="min-w-0 flex-1">
          <LogoMarca href={rol === "admin" ? "/tablero" : "/mis-tareas"} />
        </div>
        <p className="sr-only">Sesión de {nombreUsuario}</p>
        <nav aria-label="Principal" className="hidden min-w-0 flex-[2] md:block">
          <ul className="flex flex-wrap gap-esp-2">
            {destinosDe(rol).map((destino) => {
              const activo = destino.clave === (destinoActivo as ClaveDestino);
              return (
                <li key={destino.clave}>
                  <Link
                    href={destino.href}
                    prefetch
                    aria-current={activo ? "page" : undefined}
                    className={`presionable inline-flex min-h-esp-7 items-center px-esp-3 ${FOCO} ${activo ? "text-texto" : "text-texto-suave"}`}
                  >
                    <ContenidoEnlace>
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
                    </ContenidoEnlace>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <form
          className="shrink-0"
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
