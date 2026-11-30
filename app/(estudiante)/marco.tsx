"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

import { ContenedorAvisos } from "@/components/ui-i2h/Avisos";
import { MarcoApp } from "@/components/layout/MarcoApp";
import type { Rol } from "@/lib/tipos";

export function MarcoEstudiante({
  rol,
  nombreUsuario,
  accionCerrarSesion,
  children,
}: {
  rol: Rol;
  nombreUsuario: string;
  accionCerrarSesion: () => Promise<void>;
  children: ReactNode;
}) {
  const ruta = usePathname();
  const destinoActivo = ruta.startsWith("/completadas")
    ? "completadas"
    : ruta.startsWith("/perfil")
      ? "perfil"
      : "mis-tareas";

  return (
    <MarcoApp
      rol={rol}
      destinoActivo={destinoActivo}
      nombreUsuario={nombreUsuario}
      accionCerrarSesion={accionCerrarSesion}
    >
      <ContenedorAvisos />
      {children}
    </MarcoApp>
  );
}
