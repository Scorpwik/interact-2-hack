"use client";

import { useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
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

type MetaAviso = {
  variante: VarianteAviso;
  ruta: string;
  temporizador?: number;
};

const idsPorVariante: Record<VarianteAviso, string[]> = {
  confirmacion: [],
  error: [],
  por_vencer: [],
  tarea_abierta: [],
  bloqueo: [],
};

const metas = new Map<string, MetaAviso>();

const VARIANTES_DE_PAGINA: VarianteAviso[] = ["confirmacion", "error"];

function rutaDelNavegador(): string {
  if (typeof window === "undefined") return "";
  return window.location.pathname;
}

function recordarAviso(variante: VarianteAviso, id: string) {
  const lista = idsPorVariante[variante];
  if (!lista.includes(id)) lista.push(id);
}

function olvidarAviso(id: string) {
  const meta = metas.get(id);
  if (!meta) return;
  if (meta.temporizador !== undefined) window.clearTimeout(meta.temporizador);
  metas.delete(id);
  idsPorVariante[meta.variante] = idsPorVariante[meta.variante].filter(
    (item) => item !== id,
  );
}

function cerrarAviso(id: string) {
  olvidarAviso(id);
  toast.dismiss(id);
}

function cerrarVariantes(variantes: VarianteAviso[]) {
  for (const variante of variantes) {
    for (const id of idsPorVariante[variante]) {
      const meta = metas.get(id);
      if (meta?.temporizador !== undefined) window.clearTimeout(meta.temporizador);
      metas.delete(id);
      toast.dismiss(id);
    }
    idsPorVariante[variante] = [];
  }
}

function cerrarAvisosDeOtraPagina(ruta: string) {
  for (const variante of VARIANTES_DE_PAGINA) {
    for (const id of [...idsPorVariante[variante]]) {
      const meta = metas.get(id);
      if (meta && meta.ruta !== ruta) cerrarAviso(id);
    }
  }
}

function suscribirNada() {
  return () => undefined;
}

export function ContenedorAvisos() {
  const ruta = usePathname();
  const enCliente = useSyncExternalStore(suscribirNada, () => true, () => false);

  useEffect(() => {
    cerrarAvisosDeOtraPagina(ruta);
  }, [ruta]);

  if (!enCliente) return null;

  return createPortal(
    <Toaster
      position="bottom-center"
      offset={{
        top: "var(--esp-4)",
        right: "var(--esp-4)",
        bottom: "calc(var(--esp-7) + var(--esp-4))",
        left: "var(--esp-4)",
      }}
      style={{ zIndex: 40 }}
      visibleToasts={4}
      toastOptions={{
        unstyled: true,
        className:
          "w-[min(100%,var(--ancho-contenido,1200px))] max-w-[min(100%,var(--ancho-contenido,1200px))]",
      }}
    />,
    document.body,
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
  const previo = metas.get(idFijo);
  if (previo?.temporizador !== undefined) window.clearTimeout(previo.temporizador);

  let temporizador: number | undefined;
  if (variante === "confirmacion" && typeof window !== "undefined") {
    temporizador = window.setTimeout(() => {
      cerrarAviso(idFijo);
    }, duracionAviso(variante));
  }

  metas.set(idFijo, {
    variante,
    ruta: rutaDelNavegador(),
    temporizador,
  });
  recordarAviso(variante, idFijo);

  toast.custom(
    (id) => (
      <AvisoVisual
        variante={variante}
        mensaje={mensaje}
        accion={accion}
        onCerrar={() => cerrarAviso(String(id))}
      />
    ),
    // El cierre de la confirmación lo lleva el temporizador de arriba.
    // Sonner pausa el suyo al pasar el cursor y lo reinicia si el contenedor se vuelve a montar.
    { id: idFijo, duration: Number.POSITIVE_INFINITY },
  );
}
