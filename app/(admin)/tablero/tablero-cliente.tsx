"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

import { TiempoRealTablero } from "@/app/(admin)/tablero/tiempo-real";
import { Insignia } from "@/components/ui-i2h/Insignia";
import { calcularEstado, calcularMarcas } from "@/lib/estados";
import { temporizador } from "@/lib/tiempo";
import {
  agrupar,
  contarTotales,
  type OrdenTablero,
  type TareaTablero,
} from "@/lib/tablero/agrupar";

const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

function recalcular(tareas: TareaTablero[], ahora: Date): TareaTablero[] {
  return tareas.map((tarea) => {
    const venceEn = new Date(tarea.venceEnIso);
    const datos = {
      responsables: tarea.responsables.length,
      pasosMarcados: tarea.pasosMarcados,
      venceEn,
      ahora,
      urgente: Boolean(tarea.paraTodos),
      editandoDesde: null,
      completadaEn: tarea.completadaEn ? new Date(tarea.completadaEn) : null,
    };
    return {
      ...tarea,
      estado: calcularEstado(datos),
      marcas: calcularMarcas(datos),
      temporizador: temporizador(datos, ahora),
    };
  });
}

export function TableroCliente({
  inicial,
  perfilId,
}: {
  inicial: TareaTablero[];
  perfilId: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [ahora, setAhora] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setAhora(new Date()), 60 * 1000);
    return () => window.clearInterval(id);
  }, []);

  const porVencer = params.get("porVencer") === "1";
  const orden = (params.get("orden") === "reciente" ? "reciente" : "vencimiento") satisfies OrdenTablero;

  const tareas = useMemo(() => recalcular(inicial, ahora), [inicial, ahora]);
  const totales = useMemo(() => contarTotales(tareas), [tareas]);
  const grupos = useMemo(
    () => agrupar(tareas, { porVencer, orden }),
    [tareas, porVencer, orden],
  );

  function actualizar(siguiente: { porVencer: boolean; orden: OrdenTablero }) {
    const query = new URLSearchParams();
    if (siguiente.porVencer) query.set("porVencer", "1");
    if (siguiente.orden !== "vencimiento") query.set("orden", siguiente.orden);
    const texto = query.toString();
    router.replace(texto ? `${pathname}?${texto}` : pathname);
  }

  const cumplimiento =
    totales.total === 0
      ? "0 de 0"
      : `${totales.completada} de ${totales.total}`;

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-esp-5">
      <TiempoRealTablero perfilId={perfilId} />
      <h1 className="font-display text-h1 font-black uppercase">Tablero</h1>
      <p className="font-texto text-cuerpo">
        Cumplimiento: {cumplimiento} completadas. {totales.por_vencer} por vencer,
        contadas aparte.
      </p>
      <ul className="flex flex-wrap gap-esp-3 font-texto text-meta">
        <li>Pendiente {totales.pendiente}</li>
        <li>En ejecución {totales.en_ejecucion}</li>
        <li>Vencida {totales.vencida}</li>
        <li>Sin asignar {totales.sin_asignar}</li>
        <li>Completada {totales.completada}</li>
      </ul>
      <div className="flex flex-wrap gap-esp-3">
        <button
          type="button"
          className={`min-h-esp-7 border-2 px-esp-4 font-texto text-boton ${porVencer ? "border-accion text-accion" : "border-borde-control text-texto"} ${FOCO}`}
          onClick={() => actualizar({ porVencer: !porVencer, orden })}
        >
          Por vencer
        </button>
        <button
          type="button"
          className={`min-h-esp-7 border-2 px-esp-4 font-texto text-boton ${orden === "vencimiento" ? "border-accion text-accion" : "border-borde-control text-texto"} ${FOCO}`}
          onClick={() => actualizar({ porVencer, orden: "vencimiento" })}
        >
          Por cercanía
        </button>
        <button
          type="button"
          className={`min-h-esp-7 border-2 px-esp-4 font-texto text-boton ${orden === "reciente" ? "border-accion text-accion" : "border-borde-control text-texto"} ${FOCO}`}
          onClick={() => actualizar({ porVencer, orden: "reciente" })}
        >
          Más reciente
        </button>
      </div>
      {grupos.length === 0 ? (
        <p className="font-texto text-cuerpo text-texto-suave">
          {porVencer ? "No hay tareas por vencer." : "Todavía no hay tareas."}{" "}
          <Link href="/tareas/nueva" className={`text-accion ${FOCO}`}>
            Crear la primera
          </Link>
        </p>
      ) : (
        grupos.map((grupo) => (
          <section key={grupo.clave} className="flex flex-col gap-esp-3">
            <h2 className="font-display text-h2 font-bold uppercase">
              {grupo.titulo} {grupo.tareas.length}
            </h2>
            <ul className="flex flex-col gap-esp-3">
              {grupo.tareas.map((tarea) => (
                <li
                  key={tarea.id}
                  className="flex flex-col gap-esp-2 border-2 border-borde bg-superficie p-esp-4"
                >
                  <p className="font-texto text-cuerpo font-semibold">
                    {tarea.nombre}
                  </p>
                  <p className="font-texto text-meta text-texto-suave">
                    {tarea.lugar} · {tarea.temporizador.palabra}{" "}
                    {tarea.temporizador.valor} · {tarea.pasosMarcados} de{" "}
                    {tarea.pasosTotal}
                    {tarea.responsables.length > 0
                      ? ` · ${tarea.responsables.map((p) => p.nombre).join(", ")}`
                      : ""}
                  </p>
                  <div className="flex flex-wrap gap-esp-2">
                    <Insignia tipo={tarea.estado} />
                    {tarea.marcas.map((marca) => (
                      <Insignia key={marca} tipo={marca} />
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}
