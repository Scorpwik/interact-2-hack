"use client";

import { useState, useSyncExternalStore } from "react";

import { avisar } from "@/components/ui-i2h/Avisos";
import { AvisoActivarAvisos } from "@/components/ui-i2h/AvisoActivarAvisos";

type EstadoAviso = "pedir" | "activado" | "bloqueado";

function estadoDePermiso(permiso: NotificationPermission | "default"): EstadoAviso {
  if (permiso === "granted") return "activado";
  if (permiso === "denied") return "bloqueado";
  return "pedir";
}

function leerPermiso(): NotificationPermission | "default" {
  if (typeof Notification === "undefined") return "denied";
  return Notification.permission;
}

export function ActivarAvisosCliente() {
  const permiso = useSyncExternalStore(
    () => () => undefined,
    leerPermiso,
    () => "default" as const,
  );
  const [estado, setEstado] = useState<EstadoAviso>(() =>
    estadoDePermiso(permiso),
  );
  const visible = (estado === "pedir" ? estadoDePermiso(permiso) : estado) !== "activado";

  if (!visible) {
    return null;
  }

  return (
    <div className="w-full min-w-0 pb-esp-3 md:hidden">
      <AvisoActivarAvisos
        estado={estado === "pedir" ? estadoDePermiso(permiso) : estado}
        onActivar={() => {
          void (async () => {
            if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
              setEstado("bloqueado");
              avisar({
                variante: "error",
                mensaje: "Este dispositivo no puede recibir avisos del celular.",
              });
              return;
            }
            const concedido = await Notification.requestPermission();
            setEstado(estadoDePermiso(concedido));
            if (concedido !== "granted") {
              avisar({
                variante: "error",
                mensaje:
                  "Los avisos están bloqueados en este dispositivo. Actívalos en los ajustes del sistema.",
              });
              return;
            }
            const clave = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
            try {
              await navigator.serviceWorker.register("/sw.js");
              const registro = await navigator.serviceWorker.ready;
              if (!clave) {
                avisar({
                  variante: "confirmacion",
                  mensaje: "Los avisos del celular están activados.",
                });
                return;
              }
              const relleno = "=".repeat((4 - (clave.length % 4)) % 4);
              const binario = atob(
                clave.replace(/-/g, "+").replace(/_/g, "/") + relleno,
              );
              const bytes = new Uint8Array(binario.length);
              for (let i = 0; i < binario.length; i += 1) {
                bytes[i] = binario.charCodeAt(i);
              }
              const sub = await registro.pushManager.subscribe({
                userVisibleOnly: true,
                applicationServerKey: bytes,
              });
              await fetch("/api/notificaciones/suscribir", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(sub.toJSON()),
              });
              avisar({
                variante: "confirmacion",
                mensaje: "Los avisos del celular están activados.",
              });
            } catch {
              setEstado("bloqueado");
              avisar({
                variante: "error",
                mensaje: "No se pudieron activar los avisos en este dispositivo.",
              });
            }
          })();
        }}
      />
    </div>
  );
}
