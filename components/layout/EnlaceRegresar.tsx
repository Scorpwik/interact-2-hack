"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { Icono } from "@/components/ui-i2h/Icono";

const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

const DESTINOS: { prefijo: string; href: string; texto: string }[] = [
  { prefijo: "/tareas/", href: "/tareas", texto: "Tareas" },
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
      ? { href: "/tareas", texto: "Tareas" }
      : DESTINOS.find((item) => ruta.startsWith(item.prefijo));
  if (!destino) return null;

  return (
    <Link
      href={destino.href}
      className={`presionable mb-esp-4 inline-flex min-h-esp-7 items-center gap-esp-2 font-texto text-boton font-semibold text-accion ${FOCO}`}
    >
      <Icono icono={ArrowLeft} />
      Regresar a {destino.texto}
    </Link>
  );
}
