"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import { avisar } from "@/components/ui-i2h/Avisos";
import { AreaTexto } from "@/components/ui-i2h/Campo";
import { Boton } from "@/components/ui-i2h/Boton";
import { Insignia } from "@/components/ui-i2h/Insignia";
import { useEnLinea } from "@/components/layout/use-en-linea";
import {
  completarTarea,
  marcarPaso,
  registrarPresencia,
} from "@/lib/ejecucion/acciones";
import { motivoCompletar } from "@/lib/ejecucion/motivo";
import type { PasoVista, TareaDetalle } from "@/lib/tipos";

const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

export function DetalleTareaCliente({
  inicial,
  esResponsable,
}: {
  inicial: TareaDetalle;
  esResponsable: boolean;
}) {
  const router = useRouter();
  const enLinea = useEnLinea();
  const [pasos, setPasos] = useState<PasoVista[]>(inicial.pasos);
  const [observacion, setObservacion] = useState("");
  const [pendiente, startTransition] = useTransition();

  useEffect(() => {
    if (!esResponsable || inicial.estado === "completada") return;
    void registrarPresencia(inicial.id);
    const id = window.setInterval(() => {
      void registrarPresencia(inicial.id);
    }, 60 * 1000);
    return () => window.clearInterval(id);
  }, [esResponsable, inicial.id, inicial.estado]);

  const completada = inicial.estado === "completada";
  const vencida = inicial.estado === "vencida";
  const soloLectura = completada || !esResponsable;
  const sinConexion = !enLinea;
  const motivo = useMemo(
    () => motivoCompletar(pasos, observacion),
    [pasos, observacion],
  );
  const bloqueado = Boolean(motivo) || sinConexion || soloLectura || pendiente;

  async function alternar(paso: PasoVista) {
    if (soloLectura || sinConexion) return;
    const siguiente = !paso.marcado;
    const anteriores = pasos;
    setPasos((lista) =>
      lista.map((item) =>
        item.id === paso.id ? { ...item, marcado: siguiente } : item,
      ),
    );
    const resultado = await marcarPaso(paso.id, siguiente, inicial.id);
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
    if (bloqueado) return;
    const resultado = await completarTarea(inicial.id, observacion);
    if (!resultado.ok) {
      avisar({ variante: "error", mensaje: resultado.error });
      return;
    }
    avisar({ variante: "confirmacion", mensaje: "Tarea completada." });
    router.push("/mis-tareas");
    router.refresh();
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-esp-5">
      <div className="flex flex-col gap-esp-2">
        <h1 className="font-display text-h1 font-black uppercase">
          {inicial.nombre}
        </h1>
        <p className="font-texto text-meta text-texto-suave">
          {inicial.lugar} · {inicial.temporizador.palabra}{" "}
          {inicial.temporizador.valor}
        </p>
        <div className="flex flex-wrap gap-esp-2">
          <Insignia tipo={inicial.estado} />
          {inicial.marcas.map((marca) => (
            <Insignia key={marca} tipo={marca} />
          ))}
        </div>
        {vencida && esResponsable ? (
          <p className="font-texto text-cuerpo text-aviso">
            Se venció. Si la completas ahora, quedará Fuera de hora.
          </p>
        ) : null}
      </div>
      {inicial.descripcion ? (
        <p className="font-texto text-cuerpo">{inicial.descripcion}</p>
      ) : null}
      <ol className="flex flex-col gap-esp-1">
        {pasos.map((paso) => (
          <li key={paso.id}>
            <button
              type="button"
              disabled={soloLectura || sinConexion}
              onClick={() => startTransition(() => void alternar(paso))}
              className={`flex min-h-[length:var(--alto-paso)] w-full items-center gap-esp-3 border-2 border-borde-control bg-superficie px-esp-3 text-left font-texto text-cuerpo disabled:text-texto-deshabilitado ${FOCO}`}
            >
              <span
                aria-hidden
                className={`flex size-esp-5 shrink-0 items-center justify-center border-2 ${paso.marcado ? "border-exito bg-exito text-texto-sobre-accion" : "border-borde-control"}`}
              >
                {paso.marcado ? "✓" : ""}
              </span>
              <span className="flex min-w-0 flex-col">
                <span>{paso.texto}</span>
                {paso.marcado && paso.marcadoPor ? (
                  <span className="text-meta text-texto-suave">
                    {paso.marcadoPor}
                    {paso.marcadoEn ? ` · ${paso.marcadoEn}` : ""}
                  </span>
                ) : null}
              </span>
            </button>
          </li>
        ))}
      </ol>
      {inicial.companeros.length > 0 ? (
        <p className="font-texto text-meta text-texto-suave">
          Responsables:{" "}
          {inicial.companeros
            .map((persona) =>
              persona.telefono
                ? `${persona.nombre} (${persona.telefono})`
                : persona.nombre,
            )
            .join(", ")}
        </p>
      ) : null}
      {inicial.observaciones.length > 0 ? (
        <ul className="flex flex-col gap-esp-2">
          {inicial.observaciones.map((item) => (
            <li key={item.id} className="font-texto text-meta text-texto-suave">
              {item.autor} · {item.hora}: {item.texto}
            </li>
          ))}
        </ul>
      ) : null}
      {!completada && esResponsable ? (
        <AreaTexto
          etiqueta="Observaciones (obligatorio para completar)"
          name="observacion"
          value={observacion}
          onChange={(evento) => setObservacion(evento.target.value)}
          disabled={sinConexion}
        />
      ) : null}
      {!completada && esResponsable ? (
        <Boton
          variante="primario"
          disabled={bloqueado}
          motivoDeshabilitado={
            sinConexion ? "Sin conexión" : motivo
          }
          onClick={() => startTransition(() => void completar())}
        >
          Completar tarea
        </Boton>
      ) : null}
    </div>
  );
}
