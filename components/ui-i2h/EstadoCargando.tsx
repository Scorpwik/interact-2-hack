export type FormaCarga =
  | "tarjetas"
  | "lista"
  | "formulario"
  | "detalle"
  | "tablero"
  | "mis-tareas";

function Barra({ className }: { className: string }) {
  return <div className={`bg-borde ${className}`} aria-hidden />;
}

function Tarjeta({
  lineas,
}: {
  lineas: { className: string }[];
}) {
  return (
    <div className="flex flex-col gap-esp-3 border-2 border-borde bg-superficie p-esp-4">
      {lineas.map((linea, indice) => (
        <Barra key={indice} className={linea.className} />
      ))}
    </div>
  );
}

function EsqueletoTarjetas({ filas }: { filas: number }) {
  return (
    <>
      {Array.from({ length: filas }, (_, indice) => (
        <Tarjeta
          key={indice}
          lineas={[
            { className: "h-esp-3 w-1/3" },
            { className: "h-esp-4 w-2/3" },
            { className: "h-esp-2 w-1/2" },
          ]}
        />
      ))}
    </>
  );
}

function EsqueletoLista({ filas }: { filas: number }) {
  return (
    <>
      <Barra className="h-esp-6 w-1/3" />
      {Array.from({ length: filas }, (_, indice) => (
        <div
          key={indice}
          className="flex min-h-esp-7 items-center justify-between gap-esp-3 border-2 border-borde bg-superficie px-esp-4"
        >
          <Barra className="h-esp-3 w-1/2" />
          <Barra className="h-esp-3 w-1/5" />
        </div>
      ))}
    </>
  );
}

function EsqueletoFormulario() {
  return (
    <>
      <Barra className="h-esp-6 w-2/5" />
      {Array.from({ length: 6 }, (_, indice) => (
        <div key={indice} className="flex flex-col gap-esp-1">
          <Barra className="h-esp-2 w-1/4" />
          <Barra className="h-esp-7 w-full" />
        </div>
      ))}
      <div className="flex gap-esp-3">
        <Barra className="h-esp-7 w-1/4" />
        <Barra className="h-esp-7 w-1/5" />
      </div>
    </>
  );
}

function EsqueletoDetalle() {
  return (
    <>
      <Barra className="h-esp-6 w-2/3" />
      <Barra className="h-esp-3 w-1/4" />
      <Tarjeta
        lineas={[
          { className: "h-esp-2 w-full" },
          { className: "h-esp-2 w-5/6" },
          { className: "h-esp-2 w-2/3" },
        ]}
      />
      {Array.from({ length: 4 }, (_, indice) => (
        <div
          key={indice}
          className="flex min-h-esp-7 items-center gap-esp-3 border-2 border-borde bg-superficie px-esp-4"
        >
          <Barra className="size-esp-4 shrink-0" />
          <Barra className="h-esp-3 w-3/4" />
        </div>
      ))}
      <Barra className="h-esp-9 w-full" />
    </>
  );
}

function EsqueletoTablero() {
  return (
    <>
      <Barra className="h-esp-6 w-1/4" />
      <div className="flex items-center gap-esp-3">
        <Barra className="size-esp-9 shrink-0 rounded-full" />
        <Barra className="h-esp-3 flex-1" />
      </div>
      <div className="grid grid-cols-2 gap-esp-3 md:grid-cols-3 lg:grid-cols-6">
        {Array.from({ length: 6 }, (_, indice) => (
          <div
            key={indice}
            className="flex flex-col gap-esp-2 border-2 border-borde bg-superficie p-esp-3"
          >
            <Barra className="h-esp-2 w-2/3" />
            <Barra className="h-esp-4 w-1/3" />
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-esp-2">
        {Array.from({ length: 5 }, (_, indice) => (
          <Barra key={indice} className="h-esp-7 w-1/5 min-w-esp-9" />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-esp-4 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, indice) => (
          <Tarjeta
            key={indice}
            lineas={[
              { className: "h-esp-3 w-1/3" },
              { className: "h-esp-4 w-3/4" },
              { className: "h-esp-2 w-1/2" },
            ]}
          />
        ))}
      </div>
    </>
  );
}

function EsqueletoMisTareas() {
  return (
    <>
      <Barra className="h-esp-6 w-1/3" />
      <div className="flex flex-col gap-esp-3 border-2 border-accion bg-superficie p-esp-4">
        <Barra className="h-esp-3 w-1/4" />
        <Barra className="h-esp-6 w-2/3" />
        <Barra className="h-esp-4 w-1/3" />
      </div>
      {Array.from({ length: 3 }, (_, indice) => (
        <Tarjeta
          key={indice}
          lineas={[
            { className: "h-esp-3 w-1/3" },
            { className: "h-esp-4 w-2/3" },
            { className: "h-esp-2 w-1/2" },
          ]}
        />
      ))}
    </>
  );
}

export function EstadoCargando({
  filas = 4,
  forma = "tarjetas",
}: {
  filas?: number;
  forma?: FormaCarga;
}) {
  return (
    <div
      aria-busy="true"
      aria-live="polite"
      className="flex flex-col gap-esp-3"
    >
      <p className="font-texto text-cuerpo text-texto-suave">Cargando</p>
      <div className="h-esp-1 w-full bg-borde" aria-hidden>
        <div className="barra-carga h-full bg-accion" />
      </div>
      {forma === "tablero" ? <EsqueletoTablero /> : null}
      {forma === "lista" ? <EsqueletoLista filas={filas} /> : null}
      {forma === "formulario" ? <EsqueletoFormulario /> : null}
      {forma === "detalle" ? <EsqueletoDetalle /> : null}
      {forma === "mis-tareas" ? <EsqueletoMisTareas /> : null}
      {forma === "tarjetas" ? <EsqueletoTarjetas filas={filas} /> : null}
    </div>
  );
}
