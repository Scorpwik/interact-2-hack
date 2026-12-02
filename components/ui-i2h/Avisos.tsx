"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { CircleAlert, Hourglass, Lock, TriangleAlert } from "lucide-react";
import { toast, Toaster } from "sonner";

import { Boton } from "./Boton";
import { Icono } from "./Icono";

export type VarianteAviso =
  | "confirmacion"
  | "error"
  | "por_vencer"
  | "tarea_abierta"
  | "bloqueo";

export type AccionAviso = {
  texto: string;
  href?: string;
  onClick?: () => void;
};

const ESTILO: Record<VarianteAviso, string> = {
  confirmacion: "border-l-4 border-l-exito",
  error: "border-l-4 border-l-error",
  por_vencer: "border-l-4 border-l-aviso",
  tarea_abierta: "border-l-4 border-l-aviso",
  bloqueo: "border-l-4 border-l-texto-suave",
};

function AvisoVisual({
  variante,
  mensaje,
  accion,
  onCerrar,
}: {
  variante: VarianteAviso;
  mensaje: string;
  accion?: AccionAviso;
  onCerrar: () => void;
}) {
  const glifo =
    variante === "confirmacion" ? (
      <span
        aria-hidden
        className="flex size-esp-6 items-center justify-center font-texto text-h2 font-semibold text-exito"
      >
        ✓
      </span>
    ) : variante === "error" ? (
      <Icono icono={CircleAlert} className="text-error" />
    ) : variante === "bloqueo" ? (
      <Icono icono={Lock} className="text-texto-suave" />
    ) : variante === "por_vencer" ? (
      <Icono icono={Hourglass} className="text-aviso" />
    ) : (
      <Icono icono={TriangleAlert} className="text-aviso" />
    );

  return (
    <div
      className={`entrada-ui flex w-full min-w-0 flex-col items-stretch gap-esp-3 border border-borde bg-superficie p-esp-4 text-texto md:flex-row md:items-center ${ESTILO[variante]}`}
      role={variante === "error" ? "alert" : "status"}
      aria-live={variante === "error" ? "assertive" : "polite"}
    >
      {glifo}
      <p className="min-w-0 flex-1 break-words font-texto text-cuerpo">{mensaje}</p>
      {accion ? (
        accion.href ? (
          <a
            href={accion.href}
            className="inline-flex min-h-esp-7 items-center px-esp-4 font-texto text-boton font-semibold text-accion focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
          >
            {accion.texto}
          </a>
        ) : (
          <Boton
            variante="secundario"
            onClick={() => {
              accion.onClick?.();
            }}
          >
            {accion.texto}
          </Boton>
        )
      ) : null}
      <Boton variante="secundario" onClick={onCerrar} aria-label="Cerrar aviso">
        Cerrar
      </Boton>
    </div>
  );
}

const idsPorVariante: Record<VarianteAviso, Array<string | number>> = {
  confirmacion: [],
  error: [],
  por_vencer: [],
  tarea_abierta: [],
  bloqueo: [],
};

function recordarAviso(variante: VarianteAviso, id: string | number) {
  const lista = idsPorVariante[variante];
  if (!lista.includes(id)) lista.push(id);
}

function cerrarVariantes(variantes: VarianteAviso[]) {
  for (const variante of variantes) {
    for (const id of idsPorVariante[variante]) {
      toast.dismiss(id);
    }
    idsPorVariante[variante] = [];
  }
}

export function ContenedorAvisos() {
  const ruta = usePathname();
  const previa = useRef(ruta);

  useEffect(() => {
    if (previa.current === ruta) return;
    previa.current = ruta;
    cerrarVariantes(["confirmacion", "error"]);
  }, [ruta]);

  return (
    <Toaster
      position="bottom-center"
      visibleToasts={4}
      toastOptions={{
        unstyled: true,
        className:
          "w-[min(100%,var(--ancho-contenido,1200px))] max-w-[min(100%,var(--ancho-contenido,1200px))]",
      }}
    />
  );
}

function milisegundosDeToken(nombre: string, respaldo: number): number {
  if (typeof document === "undefined") return respaldo;
  const crudo = getComputedStyle(document.documentElement)
    .getPropertyValue(nombre)
    .trim();
  if (!crudo) return respaldo;
  const numero = Number.parseFloat(crudo);
  if (!Number.isFinite(numero)) return respaldo;
  if (crudo.endsWith("ms")) return numero;
  if (crudo.endsWith("s")) return numero * 1000;
  return numero;
}

function duracionAviso(variante: VarianteAviso): number {
  if (variante === "confirmacion") {
    return milisegundosDeToken("--mov-aviso-confirmacion", 4000);
  }
  return Number.POSITIVE_INFINITY;
}

export function avisar({
  variante,
  mensaje,
  accion,
}: {
  variante: VarianteAviso;
  mensaje: string;
  accion?: AccionAviso;
}) {
  if (variante === "confirmacion") {
    cerrarVariantes(["error"]);
  }
  const idFijo = `${variante}:${mensaje}`;
  toast.custom(
    (id) => (
      <AvisoVisual
        variante={variante}
        mensaje={mensaje}
        accion={accion}
        onCerrar={() => toast.dismiss(id)}
      />
    ),
    { id: idFijo, duration: duracionAviso(variante) },
  );
  recordarAviso(variante, idFijo);
}
