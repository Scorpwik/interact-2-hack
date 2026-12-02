"use client";

import { usePathname } from "next/navigation";

import {
  EstadoCargando,
  formaDeRuta,
  type FormaCarga,
} from "@/components/ui-i2h/EstadoCargando";
import { Icono } from "@/components/ui-i2h/Icono";
import type { Rol } from "@/lib/tipos";

import { destinosDe } from "./destinos";
import { LogoMarca } from "./LogoMarca";

function rolDeRuta(ruta: string): Rol {
  if (
    ruta.startsWith("/mis-tareas") ||
    ruta.startsWith("/completadas") ||
    ruta.startsWith("/tarea/")
  ) {
    return "estudiante";
  }
  return "admin";
}

export function EsqueletoMarco({ forma }: { forma?: FormaCarga }) {
  const ruta = usePathname();
  const rol = rolDeRuta(ruta);
  const destinos = destinosDe(rol);
  return (
    <div className="flex min-h-dvh flex-col bg-fondo" aria-busy="true">
      <header className="border-b border-borde bg-superficie">
        <div className="mx-auto flex min-w-0 max-w-[length:var(--ancho-contenido,1200px)] items-center gap-esp-3 px-esp-4 py-esp-2">
          <div className="min-w-0 flex-1">
            <LogoMarca href={rol === "admin" ? "/tablero" : "/mis-tareas"} />
          </div>
          <nav aria-label="Principal" className="hidden min-w-0 flex-[2] md:block">
            <ul className="flex flex-wrap gap-esp-2">
              {destinos.map((destino) => (
                <li key={destino.clave}>
                  <span className="inline-flex min-h-esp-7 items-center gap-esp-2 px-esp-3 text-texto-suave">
                    <Icono icono={destino.icono} tamanio={24} />
                    <span className="font-texto text-kicker font-semibold">
                      {destino.texto}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </nav>
          <span
            className="inline-flex min-h-esp-7 shrink-0 items-center border-2 border-accion px-esp-4 font-texto text-boton font-semibold text-accion"
            aria-hidden
          >
            Cerrar sesión
          </span>
        </div>
      </header>
      <div className="min-w-0 flex-1 px-esp-4 pb-[calc(var(--esp-7)+var(--esp-4))] pt-esp-4 md:pb-esp-6">
        <div className="mx-auto w-full min-w-0 max-w-[length:var(--ancho-contenido,1200px)]">
          <EstadoCargando forma={forma ?? formaDeRuta(ruta)} />
        </div>
      </div>
      <nav
        aria-label="Principal"
        className="fixed inset-x-0 bottom-0 z-10 border-t border-borde bg-superficie md:hidden"
      >
        <ul
          className={`grid w-full ${destinos.length === 3 ? "grid-cols-3" : "grid-cols-4"}`}
        >
          {destinos.map((destino) => (
            <li key={destino.clave} className="min-w-0">
              <span className="flex min-h-esp-7 w-full flex-col items-center justify-center gap-esp-1 px-esp-1 text-texto-suave">
                <Icono icono={destino.icono} tamanio={24} />
                <span className="block w-full text-center font-texto text-kicker font-semibold leading-tight">
                  {destino.texto}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
