"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

const PESTANAS = [
  { href: "/usuarios", texto: "Usuarios", prefijo: "/usuarios" },
  { href: "/estudiantes", texto: "Estudiantes", prefijo: "/estudiantes" },
] as const;

export function PestanasPersonas() {
  const ruta = usePathname();
  return (
    <nav aria-label="Personas">
      <ul className="flex flex-wrap gap-esp-2">
        {PESTANAS.map((pestana) => {
          const activa = ruta === pestana.href || ruta.startsWith(`${pestana.prefijo}/`);
          return (
            <li key={pestana.href}>
              <Link
                href={pestana.href}
                prefetch
                aria-current={activa ? "page" : undefined}
                className={`presionable inline-flex min-h-esp-7 items-center gap-esp-2 border-2 px-esp-3 font-texto text-kicker font-semibold ${FOCO} ${activa ? "border-accion text-texto" : "border-borde-control text-texto-suave"}`}
              >
                {pestana.texto}
                {activa ? (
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
  );
}
