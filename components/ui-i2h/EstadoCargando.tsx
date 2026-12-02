export type FormaCarga =
  | "tarjetas"
  | "lista"
  | "usuarios"
  | "estudiantes"
  | "formulario"
  | "detalle"
  | "tablero"
  | "mis-tareas"
  | "perfil"
  | "reasignar";

export function formaDeRuta(ruta: string): FormaCarga {
  if (ruta.startsWith("/tablero/")) return "detalle";
  if (ruta.startsWith("/tablero")) return "tablero";
  if (ruta.startsWith("/tarea/")) return "detalle";
  if (ruta.includes("/reasignar")) return "reasignar";
  if (
    ruta.startsWith("/tareas/nueva") ||
    /\/tareas\/[^/]+\/editar/.test(ruta)
  ) {
    return "formulario";
  }
  if (ruta.startsWith("/tareas")) return "tarjetas";
  if (ruta.startsWith("/usuarios/")) return "formulario";
  if (ruta.startsWith("/usuarios")) return "usuarios";
  if (ruta.startsWith("/estudiantes/")) return "tarjetas";
  if (ruta.startsWith("/estudiantes")) return "estudiantes";
  if (ruta.startsWith("/mis-tareas")) return "mis-tareas";
  if (ruta.startsWith("/completadas")) return "tarjetas";
  if (ruta.startsWith("/perfil")) return "perfil";
  return "tarjetas";
}

function Barra({ className }: { className: string }) {
  return <div className={`bg-borde ${className}`} aria-hidden />;
}

function TituloPantalla({ ancho = "w-1/3" }: { ancho?: string }) {
  return <Barra className={`h-esp-6 ${ancho}`} />;
}

function EsqueletoTarjetaTarea() {
  return (
    <div className="flex min-w-0 flex-col border-2 border-borde bg-superficie p-esp-4">
      <div className="flex flex-wrap items-start justify-between gap-esp-2">
        <Barra className="h-esp-4 w-1/3" />
        <Barra className="h-esp-5 w-1/4" />
      </div>
      <Barra className="mt-esp-3 h-esp-4 w-3/4" />
      <Barra className="mt-esp-1 h-esp-2 w-1/3" />
      <Barra className="mt-esp-3 h-esp-1 w-full" />
      <Barra className="mt-esp-3 h-esp-2 w-1/5" />
    </div>
  );
}

function RejillaTarjetas({ cantidad }: { cantidad: number }) {
  return (
    <div className="grid grid-cols-1 gap-esp-4 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: cantidad }, (_, indice) => (
        <EsqueletoTarjetaTarea key={indice} />
      ))}
    </div>
  );
}

function EsqueletoTarjetas() {
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-esp-3">
        <TituloPantalla />
        <Barra className="h-esp-7 w-1/4 min-w-esp-9" />
      </div>
      <RejillaTarjetas cantidad={6} />
    </>
  );
}

function FilaPersona({ acciones }: { acciones: boolean }) {
  return (
    <div className="flex min-w-0 flex-col gap-esp-2 border-b border-borde py-esp-4 md:flex-row md:items-center md:justify-between">
      <div className="flex min-w-0 flex-1 flex-col gap-esp-1">
        <Barra className="h-esp-4 w-1/3" />
        <Barra className="h-esp-2 w-1/2" />
        <Barra className="h-esp-2 w-1/4" />
      </div>
      {acciones ? (
        <div className="flex flex-wrap gap-esp-2">
          <Barra className="h-esp-7 w-1/5 min-w-esp-9" />
          <Barra className="h-esp-7 w-1/4 min-w-esp-9" />
          <Barra className="h-esp-7 w-1/5 min-w-esp-9" />
        </div>
      ) : null}
    </div>
  );
}

function EsqueletoUsuarios() {
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-esp-3">
        <TituloPantalla />
        <Barra className="h-esp-7 w-1/4 min-w-esp-9" />
      </div>
      {Array.from({ length: 4 }, (_, indice) => (
        <FilaPersona key={indice} acciones />
      ))}
    </>
  );
}

function EsqueletoEstudiantes() {
  return (
    <>
      <TituloPantalla />
      {Array.from({ length: 4 }, (_, indice) => (
        <FilaPersona key={indice} acciones={false} />
      ))}
    </>
  );
}

function EsqueletoLista({ filas }: { filas: number }) {
  return (
    <>
      <TituloPantalla />
      {Array.from({ length: filas }, (_, indice) => (
        <FilaPersona key={indice} acciones />
      ))}
    </>
  );
}

function CampoFalso() {
  return (
    <div className="flex flex-col gap-esp-1">
      <Barra className="h-esp-2 w-1/4" />
      <Barra className="h-esp-7 w-full" />
    </div>
  );
}

function EsqueletoFormulario() {
  return (
    <>
      <TituloPantalla ancho="w-2/5" />
      <CampoFalso />
      <div className="flex flex-col gap-esp-1">
        <Barra className="h-esp-2 w-1/4" />
        <Barra className="h-esp-9 w-full" />
      </div>
      <CampoFalso />
      <CampoFalso />
      <div className="flex flex-col gap-esp-2">
        <Barra className="h-esp-4 w-1/5" />
        {Array.from({ length: 3 }, (_, indice) => (
          <div
            key={indice}
            className="flex min-h-esp-7 items-center gap-esp-3 border-b border-borde"
          >
            <Barra className="size-esp-4 shrink-0" />
            <Barra className="h-esp-3 flex-1" />
          </div>
        ))}
      </div>
      <Barra className="h-esp-7 w-1/2" />
      {Array.from({ length: 3 }, (_, indice) => (
        <div
          key={indice}
          className="flex min-h-esp-7 items-center justify-between gap-esp-3 border-b border-borde"
        >
          <Barra className="h-esp-3 w-1/3" />
          <Barra className="h-esp-2 w-1/4" />
        </div>
      ))}
      <div className="flex flex-wrap gap-esp-3">
        <Barra className="h-esp-7 w-1/4 min-w-esp-9" />
        <Barra className="h-esp-7 w-1/5 min-w-esp-9" />
      </div>
    </>
  );
}

function EsqueletoDetalle() {
  return (
    <>
      <div className="flex flex-wrap gap-esp-2">
        <Barra className="h-esp-4 w-1/5" />
        <Barra className="h-esp-4 w-1/6" />
      </div>
      <Barra className="h-esp-5 w-1/4" />
      <TituloPantalla ancho="w-2/3" />
      <Barra className="h-esp-2 w-1/4" />
      <Barra className="h-esp-3 w-full" />
      <Barra className="h-esp-4 w-1/5" />
      {Array.from({ length: 4 }, (_, indice) => (
        <div
          key={indice}
          className="flex min-h-[length:var(--alto-paso)] items-center gap-esp-3 border-b border-borde px-esp-2"
        >
          <Barra className="size-esp-6 shrink-0" />
          <Barra className="h-esp-3 w-3/4" />
        </div>
      ))}
      <Barra className="mt-esp-3 h-esp-4 w-1/4" />
      <Barra className="h-esp-3 w-1/2" />
      <div className="flex flex-col gap-esp-1">
        <Barra className="h-esp-2 w-1/4" />
        <Barra className="h-esp-9 w-full" />
      </div>
      <Barra className="h-[length:var(--alto-paso)] w-full border-2 border-borde" />
    </>
  );
}

function EsqueletoTablero() {
  return (
    <>
      <TituloPantalla ancho="w-1/4" />
      <div className="flex items-center gap-esp-4">
        <div
          className="size-esp-9 shrink-0 bg-borde"
          style={{ borderRadius: "var(--radio-circulo)" }}
          aria-hidden
        />
        <Barra className="h-esp-3 flex-1" />
      </div>
      <div className="grid grid-cols-2 gap-esp-3 md:grid-cols-3 lg:grid-cols-6">
        {Array.from({ length: 6 }, (_, indice) => (
          <div
            key={indice}
            className="flex flex-col gap-esp-2 border border-borde p-esp-3"
          >
            <Barra className="h-esp-5 w-1/3" />
            <Barra className="h-esp-4 w-2/3" />
          </div>
        ))}
      </div>
      <div className="flex min-w-0 flex-wrap gap-esp-2">
        {Array.from({ length: 4 }, (_, indice) => (
          <Barra key={indice} className="h-esp-7 w-1/5 min-w-esp-9" />
        ))}
      </div>
      <Barra className="h-esp-5 w-1/4" />
      <RejillaTarjetas cantidad={3} />
    </>
  );
}

function EsqueletoMisTareas() {
  return (
    <>
      <TituloPantalla />
      <div className="flex flex-col bg-borde p-esp-5">
        <Barra className="h-esp-2 w-1/4" />
        <Barra className="mt-esp-2 h-esp-8 w-1/3" />
        <Barra className="mt-esp-3 h-esp-4 w-2/3" />
        <Barra className="mt-esp-1 h-esp-2 w-1/4" />
        <Barra className="mt-esp-3 h-esp-1 w-full" />
      </div>
      <div className="flex flex-col gap-esp-4">
        {Array.from({ length: 3 }, (_, indice) => (
          <EsqueletoTarjetaTarea key={indice} />
        ))}
      </div>
    </>
  );
}

function EsqueletoPerfil() {
  return (
    <>
      <TituloPantalla ancho="w-1/4" />
      <Barra className="h-esp-3 w-1/3" />
      <Barra className="h-esp-2 w-1/2" />
      <Barra className="h-esp-2 w-1/4" />
      <Barra className="h-esp-5 w-2/5" />
      <CampoFalso />
      <CampoFalso />
      <Barra className="h-esp-7 w-1/3 min-w-esp-9" />
    </>
  );
}

function EsqueletoReasignar() {
  return (
    <>
      <TituloPantalla ancho="w-1/4" />
      <Barra className="h-esp-4 w-2/3" />
      <Barra className="h-esp-3 w-1/2" />
      <CampoFalso />
      {Array.from({ length: 4 }, (_, indice) => (
        <div
          key={indice}
          className="flex min-h-esp-7 items-center justify-between gap-esp-3 border-b border-borde"
        >
          <Barra className="h-esp-3 w-1/3" />
          <Barra className="h-esp-2 w-1/4" />
        </div>
      ))}
      <div className="flex flex-wrap gap-esp-3">
        <Barra className="h-esp-7 w-1/4 min-w-esp-9" />
        <Barra className="h-esp-7 w-1/5 min-w-esp-9" />
      </div>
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
      className="flex w-full min-w-0 flex-col gap-esp-5"
    >
      <p className="font-texto text-cuerpo text-texto-suave">Cargando</p>
      <div className="h-esp-1 w-full bg-borde" aria-hidden>
        <div className="barra-carga h-full bg-accion" />
      </div>
      {forma === "tablero" ? <EsqueletoTablero /> : null}
      {forma === "mis-tareas" ? <EsqueletoMisTareas /> : null}
      {forma === "tarjetas" ? <EsqueletoTarjetas /> : null}
      {forma === "usuarios" ? <EsqueletoUsuarios /> : null}
      {forma === "estudiantes" ? <EsqueletoEstudiantes /> : null}
      {forma === "lista" ? <EsqueletoLista filas={filas} /> : null}
      {forma === "formulario" ? <EsqueletoFormulario /> : null}
      {forma === "detalle" ? <EsqueletoDetalle /> : null}
      {forma === "perfil" ? <EsqueletoPerfil /> : null}
      {forma === "reasignar" ? <EsqueletoReasignar /> : null}
    </div>
  );
}
