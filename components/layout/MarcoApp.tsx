"use client";

import { Suspense, type ReactNode } from "react";
import { usePathname } from "next/navigation";

import { ActivarAvisosCliente } from "@/lib/notificaciones/activar";
import type { Rol } from "@/lib/tipos";

import { BandaSinConexion } from "./BandaSinConexion";
import { BarraInferior } from "./BarraInferior";
import { BarraSuperior } from "./BarraSuperior";
import { EnlaceRegresar } from "./EnlaceRegresar";
import { useEnLinea } from "./use-en-linea";

export function MarcoApp({
  rol,
  destinoActivo,
  nombreUsuario,
  accionCerrarSesion,
  children,
  forzarSinConexion,
}: {
  rol: Rol;
  destinoActivo: string;
  nombreUsuario: string;
  accionCerrarSesion: () => Promise<void>;
  children: ReactNode;
  forzarSinConexion?: boolean;
}) {
  const enLinea = useEnLinea();
  const ruta = usePathname();
  const sinConexion = forzarSinConexion || !enLinea;

  return (
    <div className="flex min-h-dvh flex-col bg-fondo">
      <BandaSinConexion visible={sinConexion} />
      <BarraSuperior
        rol={rol}
        destinoActivo={destinoActivo}
        nombreUsuario={nombreUsuario}
        accionCerrarSesion={accionCerrarSesion}
      />
      <div
        className={`min-w-0 flex-1 px-esp-4 pb-[calc(var(--esp-8)+var(--esp-5))] md:pb-esp-6 ${sinConexion ? "pt-[calc(var(--esp-7)+var(--esp-4))]" : "pt-esp-4"}`}
      >
        <div className="mx-auto w-full min-w-0 max-w-[length:var(--ancho-contenido,1200px)]">
          <ActivarAvisosCliente />
          <div key={ruta} className="entrada-ui contenido-animado min-w-0">
            <Suspense fallback={null}>
              <EnlaceRegresar />
            </Suspense>
            {children}
          </div>
        </div>
      </div>
      <BarraInferior rol={rol} destinoActivo={destinoActivo} />
    </div>
  );
}
