"use client";

const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

function chip(activo: boolean): string {
  return `inline-flex min-h-esp-7 items-center px-esp-3 font-texto text-boton font-semibold ${FOCO} ${activo ? "border-2 border-accion text-accion" : "border-2 border-borde-control text-texto"}`;
}

export function PanelFiltros({
  porVencer,
  orden,
  ordenes,
  onCambiar,
}: {
  porVencer: boolean;
  orden: string;
  ordenes: { clave: string; texto: string }[];
  onCambiar: (cambio: { porVencer?: boolean; orden?: string }) => void;
}) {
  return (
    <div className="flex min-w-0 flex-col gap-esp-4">
      <fieldset className="min-w-0">
        <legend className="mb-esp-2 font-texto text-insignia font-semibold">
          Filtrar
        </legend>
        <button
          type="button"
          aria-pressed={porVencer}
          onClick={() => onCambiar({ porVencer: !porVencer })}
          className={chip(porVencer)}
        >
          {porVencer ? "✓ " : ""}Por vencer
        </button>
      </fieldset>
      <fieldset className="min-w-0">
        <legend className="mb-esp-2 font-texto text-insignia font-semibold">
          Ordenar
        </legend>
        <div className="flex min-w-0 flex-wrap gap-esp-2">
          {ordenes.map((opcion) => {
            const activo = opcion.clave === orden;
            return (
              <button
                key={opcion.clave}
                type="button"
                aria-pressed={activo}
                onClick={() => onCambiar({ orden: opcion.clave })}
                className={chip(activo)}
              >
                {activo ? "✓ " : ""}
                {opcion.texto}
              </button>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}
