"use client";

const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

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
    <div className="flex flex-wrap gap-esp-2">
      <button
        type="button"
        aria-pressed={porVencer}
        onClick={() => onCambiar({ porVencer: !porVencer })}
        className={`inline-flex min-h-esp-7 items-center px-esp-3 font-texto text-boton font-semibold ${FOCO} ${porVencer ? "border-2 border-accion" : "border-2 border-borde-control"}`}
      >
        {porVencer ? "✓ " : ""}Por vencer
      </button>
      {ordenes.map((opcion) => {
        const activo = opcion.clave === orden;
        return (
          <button
            key={opcion.clave}
            type="button"
            aria-pressed={activo}
            onClick={() => onCambiar({ orden: opcion.clave })}
            className={`inline-flex min-h-esp-7 items-center px-esp-3 font-texto text-boton font-semibold ${FOCO} ${activo ? "border-2 border-accion" : "border-2 border-borde-control"}`}
          >
            {activo ? "✓ " : ""}
            {opcion.texto}
          </button>
        );
      })}
    </div>
  );
}
