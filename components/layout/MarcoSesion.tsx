import { Suspense, type ReactNode } from "react";

import { ContenedorAvisos } from "@/components/ui-i2h/Avisos";
import { cerrarSesion } from "@/lib/auth/acciones";
import { requiereAdmin, requiereSesion } from "@/lib/auth/sesion";

import type { ClaveDestino } from "./destinos";
import { EsqueletoMarco } from "./EsqueletoMarco";
import { MarcoApp } from "./MarcoApp";

export function MarcoConPerfil({
  destinoActivo,
  exigeAdmin,
  children,
}: {
  destinoActivo: ClaveDestino;
  exigeAdmin?: boolean;
  children: ReactNode;
}) {
  return (
    <Suspense fallback={<EsqueletoMarco />}>
      <MarcoListo destinoActivo={destinoActivo} exigeAdmin={exigeAdmin}>
        {children}
      </MarcoListo>
    </Suspense>
  );
}

async function MarcoListo({
  destinoActivo,
  exigeAdmin,
  children,
}: {
  destinoActivo: ClaveDestino;
  exigeAdmin?: boolean;
  children: ReactNode;
}) {
  const perfil = exigeAdmin ? await requiereAdmin() : await requiereSesion();
  return (
    <MarcoApp
      rol={perfil.rol}
      destinoActivo={destinoActivo}
      nombreUsuario={perfil.nombre}
      accionCerrarSesion={cerrarSesion}
    >
      <ContenedorAvisos />
      {children}
    </MarcoApp>
  );
}
