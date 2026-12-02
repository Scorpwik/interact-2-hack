"use client";

import { useState, useSyncExternalStore } from "react";
import { Bell, BellOff, Check } from "lucide-react";

import { Boton } from "./Boton";
import { Icono } from "./Icono";

const CLAVE_OCULTO = "sdt-ocultar-aviso-push";

function suscribirOculto(alCambiar: () => void) {
  window.addEventListener("storage", alCambiar);
  return () => window.removeEventListener("storage", alCambiar);
}

function leerOculto() {
  try {
    return window.localStorage.getItem(CLAVE_OCULTO) === "1";
  } catch {
    return false;
  }
}

export function AvisoActivarAvisos({
  estado,
  onActivar,
}: {
  estado: "pedir" | "activado" | "bloqueado";
  onActivar: () => void;
}) {
  const persistido = useSyncExternalStore(suscribirOculto, leerOculto, () => false);
  const [cerradoAqui, setCerradoAqui] = useState(false);
  if (persistido || cerradoAqui) {
    return null;
  }

  function cerrar() {
    try {
      window.localStorage.setItem(CLAVE_OCULTO, "1");
    } catch {
      /* sin almacenamiento: basta con ocultar en esta vista */
    }
    setCerradoAqui(true);
  }

  const borde =
    estado === "pedir"
      ? "border-l-aviso"
      : estado === "activado"
        ? "border-l-exito"
        : "border-l-texto-suave";

  const glifo =
    estado === "pedir" ? (
      <Icono icono={Bell} className="text-aviso" />
    ) : estado === "activado" ? (
      <Icono icono={Check} className="text-exito" />
    ) : (
      <Icono icono={BellOff} className="text-texto-suave" />
    );

  const mensaje =
    estado === "pedir"
      ? "Activa los avisos del celular para enterarte cuando una tarea esté por vencer, aunque tengas la herramienta cerrada."
      : estado === "activado"
        ? "Los avisos del celular están activados."
        : "Los avisos están bloqueados en este dispositivo. Actívalos en los ajustes del sistema.";

  return (
    <div
      className={`flex w-full flex-col gap-esp-3 border border-borde border-l-4 bg-superficie p-esp-4 ${borde}`}
      role="status"
    >
      <div className="flex items-start gap-esp-3">
        {glifo}
        <p className="min-w-0 flex-1 font-texto text-cuerpo">{mensaje}</p>
      </div>
      {estado === "pedir" ? (
        <Boton variante="primario" onClick={onActivar}>
          Activar avisos
        </Boton>
      ) : null}
      <Boton variante="secundario" onClick={cerrar} aria-label="Cerrar aviso">
        Cerrar
      </Boton>
    </div>
  );
}
