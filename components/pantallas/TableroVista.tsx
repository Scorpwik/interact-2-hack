"use client";

import Link from "next/link";

import { BarraBusqueda } from "@/components/ui-i2h/BarraBusqueda";
import { EstadoCargando } from "@/components/ui-i2h/EstadoCargando";
import { EstadoVacio } from "@/components/ui-i2h/EstadoVacio";
import { GrupoTareas } from "@/components/ui-i2h/GrupoTareas";
import { IndicadorCumplimiento } from "@/components/ui-i2h/IndicadorCumplimiento";
import { PanelFiltros } from "@/components/ui-i2h/PanelFiltros";
import { TarjetaTarea } from "@/components/ui-i2h/TarjetaTarea";
import { TotalesPorEstado } from "@/components/ui-i2h/TotalesPorEstado";
import type { TareaTarjeta, TotalesTablero } from "@/lib/tipos";

const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

function BotonNuevaTarea() {
  return (
    <Link
      href="/tareas/nueva"
      className={`inline-flex min-h-esp-7 items-center justify-center bg-accion px-esp-4 font-texto text-boton font-semibold text-texto-sobre-accion ${FOCO}`}
    >
      Nueva tarea
    </Link>
  );
}

const ORDENES = [
  { clave: "vencimiento", texto: "Por vencimiento" },
  { clave: "lugar", texto: "Por lugar" },
];

export function TableroVista({
  totales,
  grupos,
  orden,
  onCambiar,
  busqueda = "",
  onBuscar,
  cargando,
}: {
  totales: TotalesTablero;
  grupos: { clave: string; titulo: string; tareas: TareaTarjeta[] }[];
  orden: string;
  onCambiar: (cambio: { orden: string }) => void;
  busqueda?: string;
  onBuscar?: (valor: string) => void;
  cargando?: boolean;
}) {
  if (cargando) {
    return <EstadoCargando forma="tablero" />;
  }

  if (totales.total === 0) {
    return (
      <div className="flex flex-col gap-esp-6">
        <h1 className="font-display text-h1 font-black uppercase">Tablero</h1>
        <EstadoVacio
          mensaje="Todavía no hay tareas."
          accion={
            <Link href="/tareas/nueva" className={`text-accion ${FOCO}`}>
              Crear la primera
            </Link>
          }
        />
      </div>
    );
  }

  const visibles = grupos.filter((grupo) => grupo.tareas.length > 0);

  return (
    <div className="flex flex-col gap-esp-6">
      <h1 className="font-display text-h1 font-black uppercase">Tablero</h1>
      <div className="grid grid-cols-1 items-center gap-esp-5 md:grid-cols-2">
        <IndicadorCumplimiento
          completadas={totales.completada}
          total={totales.total}
        />
        <TotalesPorEstado totales={totales} />
      </div>
      <div className="flex flex-wrap items-end justify-between gap-esp-3">
        <PanelFiltros orden={orden} ordenes={ORDENES} onCambiar={onCambiar} />
        <BotonNuevaTarea />
      </div>
      {onBuscar ? <BarraBusqueda valor={busqueda} onCambiar={onBuscar} /> : null}
      {busqueda.trim() && visibles.length === 0 ? (
        <EstadoVacio mensaje={`No hay tareas que coincidan con «${busqueda.trim()}».`} />
      ) : null}
      {visibles.map((grupo) => (
        <GrupoTareas
          key={grupo.clave}
          titulo={grupo.titulo}
          cantidad={grupo.tareas.length}
          tono={
            grupo.clave === "por_vencer"
              ? "aviso"
              : grupo.clave === "vencida"
                ? "error"
                : grupo.clave === "en_ejecucion"
                  ? "exito"
                  : "normal"
          }
        >
          {grupo.tareas.map((tarea) => (
            <TarjetaTarea
              key={tarea.id}
              tarea={tarea}
              href={`/tablero/${tarea.id}`}
            />
          ))}
        </GrupoTareas>
      ))}
    </div>
  );
}
