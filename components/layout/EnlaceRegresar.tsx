"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { Icono } from "@/components/ui-i2h/Icono";

const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

const DESTINOS: { prefijo: string; href: string; texto: string }[] = [
  { prefijo: "/tareas/", href: "/tablero", texto: "Tablero" },
  { prefijo: "/usuarios/", href: "/usuarios", texto: "Usuarios" },
  { prefijo: "/estudiantes/", href: "/estudiantes", texto: "Estudiantes" },
  { prefijo: "/tablero/", href: "/tablero", texto: "Tablero" },
  { prefijo: "/tarea/", href: "/mis-tareas", texto: "Mis tareas" },
];

export function EnlaceRegresar() {
  const ruta = usePathname();
  const params = useSearchParams();
  const destino =
    params.get("desde") === "tareas"
      ? { href: "/tablero", texto: "Tablero" }
      : DESTINOS.find((item) => ruta.startsWith(item.prefijo));
  if (!destino) return null;

  return (
    <Link
      href={destino.href}
      className={`presionable mb-esp-4 inline-flex min-h-esp-7 max-w-full min-w-0 items-center gap-esp-2 py-esp-1 font-texto text-boton font-semibold text-accion ${FOCO}`}
    >
      <span className="inline-flex shrink-0 items-center justify-center">
        <Icono icono={ArrowLeft} />
      </span>
      <span className="min-w-0 text-left break-words">Regresar a {destino.texto}</span>
    </Link>
  );
}
