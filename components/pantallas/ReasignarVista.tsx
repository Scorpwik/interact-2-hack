"use client";

import { Boton } from "@/components/ui-i2h/Boton";
import { SelectorFechaHora } from "@/components/ui-i2h/SelectorFechaHora";
import { SelectorResponsables } from "@/components/ui-i2h/SelectorResponsables";
import { opcionesSegunVence } from "@/lib/asignacion/disponibilidad";
import type { OpcionResponsable, TareaTarjeta } from "@/lib/tipos";

export function ReasignarVista({
  tarea,
  opciones,
  seleccionados,
  nuevaHora,
  errores,
  enviando,
  onCambiarHora,
  onAlternar,
  onGuardar,
  onCancelar,
}: {
  tarea: TareaTarjeta;
  opciones: OpcionResponsable[];
  seleccionados: string[];
  nuevaHora: string;
  errores?: Record<string, string>;
  enviando: boolean;
  onCambiarHora: (v: string) => void;
  onAlternar: (id: string) => void;
  onGuardar: () => void;
  onCancelar: () => void;
}) {
  const lista = opcionesSegunVence(
    opciones.map((opcion) => ({
      ...opcion,
      seleccionado: seleccionados.includes(opcion.id) || opcion.seleccionado,
    })),
    nuevaHora,
    Boolean(tarea.paraTodos),
  );

  return (
    <div className="flex flex-col gap-esp-5">
      <h1 className="font-display text-h1 font-black uppercase">Reasignar</h1>
      <p className="break-words font-texto text-titulo-tarea font-semibold">
        {tarea.nombre}
      </p>
      <p className="font-texto text-cuerpo text-texto-suave">
        Se conservan los pasos ya marcados.
      </p>
      <p className="font-texto text-meta text-texto-suave">
        {tarea.pasosMarcados} de {tarea.pasosTotal} pasos marcados
      </p>
      <SelectorFechaHora
        etiqueta="Nueva hora de vencimiento"
        name="nuevaHora"
        obligatorio
        value={nuevaHora}
        onChange={onCambiarHora}
        error={errores?.nuevaHora}
      />
      <SelectorResponsables
        opciones={lista}
        urgente={Boolean(tarea.paraTodos)}
        onAlternar={onAlternar}
      />
      <div className="flex flex-wrap gap-esp-3">
        <Boton variante="primario" cargando={enviando} onClick={onGuardar}>
          Guardar reasignación
        </Boton>
        <Boton variante="secundario" onClick={onCancelar}>
          Cancelar
        </Boton>
      </div>
    </div>
  );
}
