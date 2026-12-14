"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useRouter } from "next/navigation";

import { avisar } from "@/components/ui-i2h/Avisos";
import { useEnLinea } from "@/components/layout/use-en-linea";
import { DetalleTareaVista } from "@/components/pantallas/DetalleTareaVista";
import {
  completarTarea,
  marcarPaso,
  registrarPresencia,
} from "@/lib/ejecucion/acciones";
import { motivoCompletar } from "@/lib/ejecucion/motivo";
import { aplicarPlazo, type TareaDetalleConPlazo } from "@/lib/plazos";
import { useAhoraPlazos } from "@/lib/tiempo-real/use-ahora-plazos";
import type { PasoVista } from "@/lib/tipos";

export function DetalleTareaCliente({
  inicial,
  esResponsable,
}: {
  inicial: TareaDetalleConPlazo;
  esResponsable: boolean;
}) {
  const router = useRouter();
  const enLinea = useEnLinea();
  const ahora = useAhoraPlazos([inicial]);
  const plazo = aplicarPlazo(inicial, ahora);
  const [pasos, setPasos] = useState<PasoVista[]>(inicial.pasos);
  const [observacion, setObservacion] = useState("");
  const [guardando, setGuardando] = useState(false);
  const guardandoCuenta = useRef(0);

  useEffect(() => {
    if (!esResponsable || plazo.estado === "completada") return;
    void registrarPresencia(inicial.id);
    const id = window.setInterval(() => {
      void registrarPresencia(inicial.id);
    }, 60 * 1000);
    return () => window.clearInterval(id);
  }, [esResponsable, inicial.id, plazo.estado]);

  const completada = plazo.estado === "completada";
  const vencida = plazo.estado === "vencida";
  const soloLectura = completada || !esResponsable;
  const sinConexion = !enLinea;
  const motivo = useMemo(
    () => motivoCompletar(pasos, observacion),
    [pasos, observacion],
  );

  const tarea = { ...plazo, pasos };

  function marcarGuardando() {
    guardandoCuenta.current += 1;
    setGuardando(true);
  }

  function terminarGuardado() {
    guardandoCuenta.current = Math.max(0, guardandoCuenta.current - 1);
    setGuardando(guardandoCuenta.current > 0);
  }

  async function alternar(id: string, marcado: boolean) {
    if (soloLectura || sinConexion) return;
    const anteriores = pasos;
    flushSync(() => {
      setPasos((lista) =>
        lista.map((item) => (item.id === id ? { ...item, marcado } : item)),
      );
      marcarGuardando();
    });
    const resultado = await marcarPaso(id, marcado, inicial.id);
    terminarGuardado();
    if (!resultado.ok) {
      setPasos(anteriores);
      avisar({
        variante: resultado.tareaAbiertaId ? "tarea_abierta" : "error",
        mensaje: resultado.error,
        accion: resultado.tareaAbiertaId
          ? {
              texto: "Ir a esa tarea",
              href: `/tarea/${resultado.tareaAbiertaId}`,
            }
          : undefined,
      });
      return;
    }
    avisar({ variante: "confirmacion", mensaje: "Paso guardado." });
    router.refresh();
  }

  async function completar() {
    if (soloLectura || sinConexion || motivo || guardando) return;
    flushSync(() => marcarGuardando());
    const resultado = await completarTarea(inicial.id, observacion);
    if (!resultado.ok) {
      terminarGuardado();
      avisar({ variante: "error", mensaje: resultado.error });
      return;
    }
    avisar({ variante: "confirmacion", mensaje: "Tarea completada." });
    router.push("/mis-tareas");
    router.refresh();
  }

  return (
    <div className="flex flex-col gap-esp-5">
      {vencida && esResponsable ? (
        <p className="font-texto text-cuerpo text-aviso">
          Se venció. Si la completas ahora, quedará Fuera de hora.
        </p>
      ) : null}
      <DetalleTareaVista
        tarea={tarea}
        sinConexion={sinConexion}
        observacion={observacion}
        onAlternarPaso={(id, marcado) => {
          void alternar(id, marcado);
        }}
        onCambiarObservacion={setObservacion}
        onCompletar={() => {
          void completar();
        }}
        motivoBloqueo={
          guardando
            ? "Guardando…"
            : completada
              ? "Solo lectura"
              : !esResponsable
                ? "No eres responsable"
                : motivo
        }
        soloLectura={soloLectura}
      />
    </div>
  );
}
