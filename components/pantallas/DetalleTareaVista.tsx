"use client";

import { AreaTexto } from "@/components/ui-i2h/Campo";
import { DeslizarParaCompletar } from "@/components/ui-i2h/DeslizarParaCompletar";
import { Insignia } from "@/components/ui-i2h/Insignia";
import { ItemChecklist } from "@/components/ui-i2h/ItemChecklist";
import { Temporizador } from "@/components/ui-i2h/Temporizador";
import type { TareaDetalle } from "@/lib/tipos";

export function DetalleTareaVista({
  tarea,
  sinConexion,
  observacion,
  onAlternarPaso,
  onCambiarObservacion,
  onCompletar,
  motivoBloqueo,
  soloLectura,
}: {
  tarea: TareaDetalle;
  sinConexion: boolean;
  observacion: string;
  onAlternarPaso: (id: string, marcado: boolean) => void;
  onCambiarObservacion: (texto: string) => void;
  onCompletar: () => void;
  motivoBloqueo?: string;
  soloLectura?: boolean;
}) {
  const bloqueado = Boolean(
    motivoBloqueo ||
      tarea.pasos.some((paso) => !paso.marcado) ||
      observacion.trim() === "",
  );
  const motivo =
    motivoBloqueo ??
    (bloqueado
      ? `Faltan ${tarea.pasos.filter((paso) => !paso.marcado).length} pasos y la observación`
      : undefined);

  return (
    <article className="mx-auto flex w-full max-w-[length:var(--ancho-contenido,1200px)] flex-col gap-esp-5">
      <div className="flex flex-wrap gap-esp-2">
        <Insignia tipo={tarea.estado} />
        {tarea.marcas.map((marca) => (
          <Insignia key={marca} tipo={marca} detalle={tarea.editandoPor} />
        ))}
      </div>
      <Temporizador t={tarea.temporizador} />
      <h1 className="break-words font-display text-h1 font-black uppercase">
        {tarea.nombre}
      </h1>
      <p className="break-words font-texto text-meta text-texto-suave">
        {tarea.lugar}
      </p>
      {tarea.descripcion ? (
        <p className="font-texto text-cuerpo">{tarea.descripcion}</p>
      ) : null}
      <section>
        <h2 className="mb-esp-2 font-display text-h2 font-black uppercase">
          Pasos
        </h2>
        {tarea.pasos.map((paso) => (
          <ItemChecklist
            key={paso.id}
            paso={paso}
            sinConexion={sinConexion}
            soloLectura={soloLectura}
            onAlternar={onAlternarPaso}
          />
        ))}
      </section>
      <section>
        <h2 className="mb-esp-2 font-display text-h2 font-black uppercase">
          Compañeros
        </h2>
        <ul className="font-texto text-cuerpo">
          {tarea.companeros.map((persona) => (
            <li key={persona.id}>
              {persona.nombre}
              {persona.telefono ? ` · ${persona.telefono}` : ""}
            </li>
          ))}
        </ul>
      </section>
      <AreaTexto
        etiqueta="Observaciones"
        name="observacion"
        obligatorio
        value={observacion}
        onChange={(evento) => onCambiarObservacion(evento.target.value)}
        ayuda="Obligatorio para completar"
        disabled={sinConexion || soloLectura}
      />
      <DeslizarParaCompletar
        bloqueado={bloqueado || Boolean(soloLectura)}
        motivo={motivo}
        sinConexion={sinConexion}
        completada={tarea.estado === "completada"}
        onCompletar={onCompletar}
      />
    </article>
  );
}
