"use client";

import { useMemo, useRef, useState, useTransition } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { avisar } from "@/components/ui-i2h/Avisos";
import { Boton } from "@/components/ui-i2h/Boton";
import { DialogoConfirmar } from "@/components/ui-i2h/DialogoConfirmar";
import { HistorialEjecucion } from "@/components/ui-i2h/HistorialEjecucion";
import { useEnLinea } from "@/components/layout/use-en-linea";
import { DetalleTareaVista } from "@/components/pantallas/DetalleTareaVista";
import {
  completarTarea,
  marcarPaso,
} from "@/lib/ejecucion/acciones";
import { motivoCompletar } from "@/lib/ejecucion/motivo";
import { aplicarPlazo, type TareaDetalleConPlazo } from "@/lib/plazos";
import { EliminarTareaBoton } from "@/app/(admin)/tareas/[id]/editar/eliminar-boton";
import { reabrirTarea } from "@/lib/tareas/reabrir";
import { useAhoraPlazos } from "@/lib/tiempo-real/use-ahora-plazos";
import type { EventoEjecucion, PasoVista } from "@/lib/tipos";

const FOCO =
  "inline-flex min-h-esp-7 items-center justify-center border-2 border-accion px-esp-4 font-texto text-boton font-semibold text-accion focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

export function DetalleTableroCliente({
  inicial,
  eventos,
  esResponsable,
}: {
  inicial: TareaDetalleConPlazo;
  eventos: EventoEjecucion[];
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
  const [, startTransition] = useTransition();
  const [confirmarReabrir, setConfirmarReabrir] = useState(false);

  const completada = plazo.estado === "completada";
  const vencida = plazo.estado === "vencida";
  const puedeEditar =
    plazo.estado === "pendiente" || plazo.estado === "sin_asignar";
  const puedeEliminar =
    plazo.estado === "pendiente" ||
    plazo.estado === "vencida" ||
    (plazo.estado === "sin_asignar" && plazo.pasosMarcados === 0);
  const puedeReasignar = plazo.estado === "vencida";
  const soloLectura = completada || !esResponsable;
  const sinConexion = !enLinea;
  const motivo = useMemo(
    () => motivoCompletar(pasos, observacion),
    [pasos, observacion],
  );

  const tarea = {
    ...plazo,
    pasos,
    iniciadaPor: plazo.iniciadaPor,
  };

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
          ? { texto: "Ir a esa tarea", href: `/tablero/${resultado.tareaAbiertaId}` }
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
    router.push("/tablero");
    router.refresh();
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-esp-5">
      {vencida && esResponsable ? (
        <p className="font-texto text-cuerpo text-aviso">
          Se venció. Si la completas ahora, quedará Fuera de hora.
        </p>
      ) : null}
      {plazo.estado === "en_ejecucion" && plazo.iniciadaPor ? (
        <p className="font-texto text-meta text-texto-suave">
          Inició {inicial.iniciadaPor}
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
          guardando ? "Guardando…" : soloLectura ? "Solo lectura" : motivo
        }
        soloLectura={soloLectura}
      />
      {puedeEditar || puedeEliminar || puedeReasignar ? (
        <div className="flex flex-wrap gap-esp-3">
          {puedeEditar ? (
            <Link href={`/tareas/${inicial.id}/editar`} className={FOCO}>
              Editar
            </Link>
          ) : null}
          {puedeReasignar ? (
            <Link href={`/tareas/${inicial.id}/reasignar`} className={FOCO}>
              Reasignar
            </Link>
          ) : null}
          {puedeEliminar ? <EliminarTareaBoton tareaId={inicial.id} /> : null}
        </div>
      ) : null}
      {completada ? (
        <Boton
          variante="secundario"
          onClick={() => setConfirmarReabrir(true)}
        >
          Reabrir tarea
        </Boton>
      ) : null}
      <DialogoConfirmar
        abierto={confirmarReabrir}
        titulo="Reabrir esta tarea"
        mensaje="Los pasos marcados se conservan. La tarea deja de estar completada."
        textoConfirmar="Reabrir"
        variante="primario"
        onCancelar={() => setConfirmarReabrir(false)}
        onConfirmar={() => {
          setConfirmarReabrir(false);
          startTransition(() => {
            void (async () => {
              const resultado = await reabrirTarea(inicial.id);
              if (!resultado.ok) {
                avisar({ variante: "error", mensaje: resultado.error });
                return;
              }
              avisar({ variante: "confirmacion", mensaje: "Tarea reabierta." });
              router.refresh();
            })();
          });
        }}
      />
      <section className="flex flex-col gap-esp-3 border-t-4 border-t-accion pt-esp-4">
        <p className="kicker">Historial</p>
        <h2 className="font-display text-h2 font-black uppercase">Historial</h2>
        <HistorialEjecucion eventos={eventos} />
      </section>
    </div>
  );
}
