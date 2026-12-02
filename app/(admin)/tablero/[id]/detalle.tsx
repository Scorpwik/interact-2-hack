"use client";

import { useMemo, useState, useTransition } from "react";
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
import { EliminarTareaBoton } from "@/app/(admin)/tareas/[id]/editar/eliminar-boton";
import { reabrirTarea } from "@/lib/tareas/reabrir";
import type { EventoEjecucion, PasoVista, TareaDetalle } from "@/lib/tipos";

const FOCO =
  "inline-flex min-h-esp-7 items-center justify-center border-2 border-accion px-esp-4 font-texto text-boton font-semibold text-accion focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

export function DetalleTableroCliente({
  inicial,
  eventos,
  esResponsable,
}: {
  inicial: TareaDetalle;
  eventos: EventoEjecucion[];
  esResponsable: boolean;
}) {
  const router = useRouter();
  const enLinea = useEnLinea();
  const [pasos, setPasos] = useState<PasoVista[]>(inicial.pasos);
  const [observacion, setObservacion] = useState("");
  const [pendiente, startTransition] = useTransition();
  const [confirmarReabrir, setConfirmarReabrir] = useState(false);

  const completada = inicial.estado === "completada";
  const puedeEditar =
    inicial.estado === "pendiente" || inicial.estado === "sin_asignar";
  const puedeEliminar =
    inicial.estado === "pendiente" ||
    inicial.estado === "vencida" ||
    (inicial.estado === "sin_asignar" && inicial.pasosMarcados === 0);
  const puedeReasignar = inicial.estado === "vencida";
  const soloLectura = completada || !esResponsable;
  const sinConexion = !enLinea;
  const motivo = useMemo(
    () => motivoCompletar(pasos, observacion),
    [pasos, observacion],
  );

  const tarea: TareaDetalle = {
    ...inicial,
    pasos,
    iniciadaPor: inicial.iniciadaPor,
  };

  async function alternar(id: string, marcado: boolean) {
    if (soloLectura || sinConexion) return;
    const anteriores = pasos;
    setPasos((lista) =>
      lista.map((item) => (item.id === id ? { ...item, marcado } : item)),
    );
    const resultado = await marcarPaso(id, marcado, inicial.id);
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
    if (soloLectura || sinConexion || motivo) return;
    const resultado = await completarTarea(inicial.id, observacion);
    if (!resultado.ok) {
      avisar({ variante: "error", mensaje: resultado.error });
      return;
    }
    avisar({ variante: "confirmacion", mensaje: "Tarea completada." });
    router.push("/tablero");
    router.refresh();
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-esp-5">
      {inicial.estado === "en_ejecucion" && inicial.iniciadaPor ? (
        <p className="font-texto text-meta text-texto-suave">
          Inició {inicial.iniciadaPor}
        </p>
      ) : null}
      <DetalleTareaVista
        tarea={tarea}
        sinConexion={sinConexion}
        observacion={observacion}
        onAlternarPaso={(id, marcado) => {
          startTransition(() => void alternar(id, marcado));
        }}
        onCambiarObservacion={setObservacion}
        onCompletar={() => {
          startTransition(() => void completar());
        }}
        motivoBloqueo={
          pendiente ? "Guardando" : soloLectura ? "Solo lectura" : motivo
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
      <section className="flex flex-col gap-esp-3">
        <h2 className="font-display text-h2 font-bold uppercase">Historial</h2>
        <HistorialEjecucion eventos={eventos} />
      </section>
    </div>
  );
}
