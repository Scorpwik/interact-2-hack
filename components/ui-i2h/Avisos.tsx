"use client";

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
      className={`flex w-full max-w-full items-center gap-esp-3 border border-borde bg-superficie p-esp-4 text-texto ${ESTILO[variante]}`}
      role={variante === "error" ? "alert" : "status"}
      aria-live={variante === "error" ? "assertive" : "polite"}
    >
      {glifo}
      <p className="min-w-0 flex-1 font-texto text-cuerpo">{mensaje}</p>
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

export function ContenedorAvisos() {
  return (
    <Toaster
      position="bottom-center"
      visibleToasts={4}
      toastOptions={{ unstyled: true, className: "w-full max-w-full" }}
    />
  );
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
  const persistente = variante !== "confirmacion";

  toast.custom(
    (id) => (
      <AvisoVisual
        variante={variante}
        mensaje={mensaje}
        accion={accion}
        onCerrar={() => toast.dismiss(id)}
      />
    ),
    {
      duration: persistente ? Infinity : 4000,
      important: variante === "error",
    },
  );
}
