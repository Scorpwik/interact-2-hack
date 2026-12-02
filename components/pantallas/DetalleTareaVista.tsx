"use client";

import { AreaTexto } from "@/components/ui-i2h/Campo";
import { DeslizarParaCompletar } from "@/components/ui-i2h/DeslizarParaCompletar";
import { Insignia } from "@/components/ui-i2h/Insignia";
import { ItemChecklist } from "@/components/ui-i2h/ItemChecklist";
import { Temporizador } from "@/components/ui-i2h/Temporizador";
import type { TareaDetalle } from "@/lib/tipos";

function hrefTelefono(telefono: string) {
  const limpio = telefono.replace(/[^\d+]/g, "");
  return limpio ? `tel:${limpio}` : undefined;
}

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
    motivoBloqueo || tarea.pasos.some((paso) => !paso.marcado),
  );
  const motivo =
    motivoBloqueo ??
    (bloqueado
      ? `Faltan ${tarea.pasos.filter((paso) => !paso.marcado).length} pasos`
      : undefined);
  const marcados = tarea.pasos.filter((paso) => paso.marcado).length;

  return (
    <article className="flex w-full min-w-0 flex-col gap-esp-5 pb-esp-4">
      <header className="flex flex-col gap-esp-3 border-2 border-borde bg-superficie p-esp-4">
        <div className="flex flex-wrap items-start justify-between gap-esp-3">
          <div className="flex min-w-0 flex-wrap gap-esp-2">
            <Insignia tipo={tarea.estado} />
            {tarea.marcas.map((marca) => (
              <Insignia key={marca} tipo={marca} detalle={tarea.editandoPor} />
            ))}
          </div>
          <div className="ml-auto shrink-0 text-right">
            <Temporizador t={tarea.temporizador} />
          </div>
        </div>
        <h1 className="break-words font-display text-h1 font-black uppercase text-balance">
          {tarea.nombre}
        </h1>
        <p className="break-words font-texto text-meta text-texto-suave">
          {tarea.lugar}
        </p>
        {tarea.descripcion ? (
          <p className="break-words border-t border-borde pt-esp-3 font-texto text-cuerpo">
            {tarea.descripcion}
          </p>
        ) : null}
      </header>

      <section className="border-2 border-borde border-t-4 border-t-accion bg-superficie">
        <div className="flex flex-col gap-esp-2 px-esp-4 pt-esp-4 pb-esp-3">
          <p className="kicker">Pasos</p>
          <div className="flex items-end justify-between gap-esp-3">
            <h2 className="font-display text-h2 font-black uppercase">Pasos</h2>
            <p className="font-display text-temporizador font-black tabular-nums">
              {marcados}/{tarea.pasos.length}
            </p>
          </div>
        </div>
        <ul>
          {tarea.pasos.map((paso) => (
            <li key={paso.id}>
              <ItemChecklist
                paso={paso}
                sinConexion={sinConexion}
                soloLectura={soloLectura}
                onAlternar={onAlternarPaso}
              />
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-esp-4 border-t-4 border-t-accion pt-esp-4">
        <div className="flex flex-col gap-esp-2">
          <p className="kicker">Compañeros</p>
          <h2 className="font-display text-h2 font-black uppercase">Compañeros</h2>
        </div>
        <ul className="flex flex-col gap-esp-3">
          {tarea.companeros.map((persona) => {
            const href = persona.telefono ? hrefTelefono(persona.telefono) : undefined;
            return (
              <li
                key={persona.id}
                className="min-w-0 border border-borde border-l-4 border-l-exito bg-superficie/80 px-esp-4 py-esp-3"
              >
                <p className="break-words font-display text-temporizador font-black leading-none">
                  {persona.nombre}
                </p>
                {persona.telefono && href ? (
                  <a
                    href={href}
                    className="inline-flex min-h-esp-7 max-w-full items-center break-all font-texto text-cuerpo text-accion focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
                  >
                    {persona.telefono}
                  </a>
                ) : null}
              </li>
            );
          })}
        </ul>
      </section>

      <section className="flex flex-col gap-esp-3 border-2 border-borde border-t-4 border-t-accion bg-superficie p-esp-4">
        <p className="kicker">Observaciones</p>
        <AreaTexto
          etiqueta="Observaciones"
          name="observacion"
          value={observacion}
          onChange={(evento) => onCambiarObservacion(evento.target.value)}
          ayuda="Opcional"
          disabled={sinConexion || soloLectura}
        />
      </section>

      <div className="pt-esp-3">
        <DeslizarParaCompletar
          bloqueado={bloqueado || Boolean(soloLectura)}
          motivo={motivo}
          sinConexion={sinConexion}
          completada={tarea.estado === "completada"}
          onCompletar={onCompletar}
        />
      </div>
    </article>
  );
}
