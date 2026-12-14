export type FormaCarga =
  | "tarjetas"
  | "tareas"
  | "completadas"
  | "lista"
  | "usuarios"
  | "estudiantes"
  | "lugares"
  | "formulario"
  | "formulario-tarea"
  | "formulario-usuario"
  | "detalle"
  | "detalle-admin"
  | "tablero"
  | "mis-tareas"
  | "perfil"
  | "reasignar"
  | "contrasena";

export function formaDeRuta(ruta: string): FormaCarga {
  if (ruta.startsWith("/tablero/")) return "detalle-admin";
  if (ruta.startsWith("/tablero")) return "tablero";
  if (ruta.startsWith("/tarea/")) return "detalle";
  if (ruta.includes("/reasignar")) return "reasignar";
  if (ruta.startsWith("/tareas/nueva") || /\/tareas\/[^/]+\/editar/.test(ruta)) {
    return "formulario-tarea";
  }
  if (ruta.startsWith("/tareas")) return "tareas";
  if (/\/usuarios\/[^/]+\/contrasena/.test(ruta)) return "contrasena";
  if (ruta.startsWith("/usuarios/nuevo") || /\/usuarios\/[^/]+/.test(ruta)) {
    return "formulario-usuario";
  }
  if (ruta.startsWith("/usuarios")) return "usuarios";
  if (ruta.startsWith("/estudiantes/")) return "completadas";
  if (ruta.startsWith("/estudiantes")) return "estudiantes";
  if (ruta.startsWith("/lugares")) return "lugares";
  if (ruta.startsWith("/mis-tareas")) return "mis-tareas";
  if (ruta.startsWith("/completadas")) return "completadas";
  if (ruta.startsWith("/por-lugar")) return "completadas";
  if (ruta.startsWith("/perfil")) return "perfil";
  return "tareas";
}

function resolver(forma: FormaCarga): FormaCarga {
  if (forma === "formulario") return "formulario-tarea";
  if (forma === "tarjetas") return "tareas";
  if (forma === "lista") return "usuarios";
  return forma;
}

function Bloque({ className }: { className: string }) {
  return <div className={`bg-borde ${className}`} aria-hidden />;
}

function Titulo() {
  return <Bloque className="h-esp-6 w-1/3" />;
}

function Seccion() {
  return <Bloque className="h-esp-5 w-1/4" />;
}

function CampoHueco({ alto = "min-h-esp-7" }: { alto?: string }) {
  return (
    <div className="flex flex-col gap-esp-1">
      <Bloque className="h-esp-2 w-1/4" />
      <div
        className={`${alto} w-full border-2 border-borde-control bg-superficie`}
        aria-hidden
      />
    </div>
  );
}

function Accion({
  variante,
  ancho = "w-1/4",
}: {
  variante: "primario" | "secundario" | "peligro";
  ancho?: string;
}) {
  const clases =
    variante === "primario"
      ? "bg-accion"
      : variante === "peligro"
        ? "border-2 border-error"
        : "border-2 border-accion";
  return (
    <span
      className={`inline-flex min-h-esp-7 ${ancho} min-w-esp-9 ${clases}`}
      aria-hidden
    />
  );
}

function EsqueletoTarjetaTarea() {
  return (
    <div className="flex min-w-0 flex-col border-2 border-borde bg-superficie p-esp-4">
      <div className="flex flex-wrap items-start justify-between gap-esp-3">
        <span
          className="inline-flex h-[calc(var(--esp-2)+var(--esp-4))] min-w-esp-9 border-2 border-borde-control"
          aria-hidden
        />
        <Bloque className="ml-auto h-esp-5 w-esp-9 shrink-0" />
      </div>
      <Bloque className="mt-esp-2 h-esp-4 w-3/4 md:mt-esp-3" />
      <Bloque className="mt-esp-1 h-esp-2 w-1/3" />
      <Bloque className="mt-esp-2 h-esp-2 w-1/4 md:mt-esp-3" />
      <div
        className="mt-esp-1 w-full bg-borde"
        style={{ height: "var(--alto-pista-progreso, 6px)" }}
        aria-hidden
      />
      <Bloque className="mt-esp-2 h-esp-2 w-1/3 md:mt-esp-3" />
    </div>
  );
}

function RejillaTarjetas({ cantidad }: { cantidad: number }) {
  return (
    <ul className="grid grid-cols-1 gap-esp-4 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: cantidad }, (_, indice) => (
        <li key={indice} className="min-w-0">
          <EsqueletoTarjetaTarea />
        </li>
      ))}
    </ul>
  );
}

function ListaTarjetas({ cantidad }: { cantidad: number }) {
  return (
    <ul className="flex flex-col gap-esp-5">
      {Array.from({ length: cantidad }, (_, indice) => (
        <li key={indice} className="min-w-0">
          <EsqueletoTarjetaTarea />
        </li>
      ))}
    </ul>
  );
}

function EsqueletoTablero() {
  return (
    <div className="flex flex-col gap-esp-6">
      <Titulo />
      <div className="grid grid-cols-1 items-center gap-esp-5 md:grid-cols-2">
        <div className="flex items-center gap-esp-4">
          <div
            className="size-esp-10 shrink-0 border-2 border-borde bg-superficie md:size-[calc(var(--esp-10)+var(--esp-7))]"
            style={{ borderRadius: "var(--radio-circulo)" }}
            aria-hidden
          />
          <Bloque className="h-esp-3 w-esp-9" />
        </div>
        <ul className="flex w-full min-w-0 flex-col">
          {Array.from({ length: 6 }, (_, indice) => (
            <li
              key={indice}
              className="flex items-center justify-between gap-esp-2 border-b border-borde py-esp-1"
            >
              <span
                className="inline-flex h-esp-4 w-esp-9 border-2 border-borde-control"
                aria-hidden
              />
              <Bloque className="h-esp-2 w-esp-3" />
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-esp-3">
        <div className="flex min-w-0 flex-col gap-esp-2">
          <Bloque className="h-esp-2 w-1/6" />
          <div className="flex min-w-0 flex-wrap gap-esp-2">
            {Array.from({ length: 2 }, (_, indice) => (
              <span
                key={indice}
                className={`inline-flex min-h-esp-7 w-1/5 min-w-esp-9 border-2 ${indice === 0 ? "border-accion" : "border-borde-control"}`}
                aria-hidden
              />
            ))}
          </div>
        </div>
        <span
          className="inline-flex min-h-esp-7 w-esp-10 bg-accion"
          aria-hidden
        />
      </div>
      {Array.from({ length: 3 }, (_, indice) => (
        <section key={indice} className="flex flex-col gap-esp-4">
          <Bloque className="h-esp-5 w-1/4" />
          <RejillaTarjetas cantidad={2} />
        </section>
      ))}
    </div>
  );
}

function EsqueletoMisTareas() {
  return (
    <div className="flex w-full min-w-0 flex-col gap-esp-4 md:gap-esp-6">
      <Titulo />
      <div className="bg-accion p-esp-4 md:p-esp-5">
        <Bloque className="h-esp-2 w-1/4 bg-superficie" />
        <Bloque className="mt-esp-2 h-esp-8 w-1/3 bg-superficie" />
        <Bloque className="mt-esp-2 h-esp-4 w-2/3 bg-superficie md:mt-esp-3" />
        <Bloque className="mt-esp-1 h-esp-2 w-1/4 bg-superficie" />
        <div
          className="mt-esp-2 w-full bg-superficie md:mt-esp-3"
          style={{ height: "var(--alto-pista-progreso, 6px)" }}
          aria-hidden
        />
      </div>
      <ListaTarjetas cantidad={3} />
      <section className="flex flex-col gap-esp-4 border-t-4 border-t-accion pt-esp-4">
        <Bloque className="h-esp-2 w-1/5" />
        <Seccion />
        <ListaTarjetas cantidad={1} />
      </section>
    </div>
  );
}

function EsqueletoTareas() {
  return (
    <div className="flex w-full min-w-0 flex-col gap-esp-5">
      <div className="flex flex-wrap items-end justify-between gap-esp-3">
        <Titulo />
        <Accion variante="primario" />
      </div>
      <RejillaTarjetas cantidad={6} />
    </div>
  );
}

function EsqueletoCompletadas() {
  return (
    <div className="flex flex-col gap-esp-4">
      <Titulo />
      <ListaTarjetas cantidad={4} />
    </div>
  );
}

function EsqueletoPestanasPersonas({
  activa,
}: {
  activa: "usuarios" | "estudiantes";
}) {
  return (
    <nav aria-hidden="true" className="flex flex-wrap gap-esp-2">
      {(["usuarios", "estudiantes"] as const).map((pestana) => {
        const esActiva = pestana === activa;
        return (
          <span
            key={pestana}
            className={`inline-flex min-h-esp-7 w-esp-10 items-center justify-between gap-esp-2 border-2 px-esp-3 ${esActiva ? "border-accion" : "border-borde-control"}`}
          >
            <Bloque className="h-esp-2 flex-1" />
            {esActiva ? (
              <span
                className="size-esp-2 shrink-0 bg-activo"
                style={{ borderRadius: "var(--radio-circulo)" }}
              />
            ) : null}
          </span>
        );
      })}
    </nav>
  );
}

function EsqueletoUsuarios() {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="flex flex-col gap-esp-4">
        <Titulo />
        <EsqueletoPestanasPersonas activa="usuarios" />
        <div className="flex flex-wrap items-center justify-between gap-esp-3">
          <Seccion />
          <Accion variante="primario" />
        </div>
        {Array.from({ length: 4 }, (_, indice) => (
          <article
            key={indice}
            className="flex min-w-0 flex-col gap-esp-2 border-b border-borde py-esp-4 md:flex-row md:items-center md:justify-between"
          >
            <div className="flex min-w-0 flex-1 flex-col gap-esp-1">
              <Bloque className="h-esp-4 w-1/3" />
              <Bloque className="h-esp-2 w-1/2" />
              <Bloque className="h-esp-2 w-1/5" />
              {indice === 0 ? <Bloque className="h-esp-2 w-1/4" /> : null}
            </div>
            {indice === 0 ? null : (
              <div className="flex flex-wrap gap-esp-2">
                <Accion variante="secundario" ancho="w-esp-9" />
                <Accion variante="secundario" ancho="w-esp-10" />
                <Accion variante="peligro" ancho="w-esp-9" />
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

function EsqueletoEstudiantes() {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="flex flex-col gap-esp-4">
        <Titulo />
        <EsqueletoPestanasPersonas activa="estudiantes" />
        <Seccion />
        {Array.from({ length: 4 }, (_, indice) => (
          <article
            key={indice}
            className="flex min-h-esp-7 min-w-0 flex-col gap-esp-1 border-b border-borde py-esp-4"
          >
            <Bloque className="h-esp-4 w-1/3" />
            <Bloque className="h-esp-2 w-1/5" />
            <Bloque className="h-esp-2 w-1/2" />
            <Bloque className="h-esp-2 w-1/4" />
          </article>
        ))}
      </div>
    </div>
  );
}

function EsqueletoLugares() {
  return (
    <div className="flex flex-col gap-esp-4">
      <Titulo />
      <Bloque className="h-esp-3 w-2/3 max-w-lg" />
      <div className="flex max-w-lg flex-col gap-esp-3">
        <CampoHueco />
        <div className="flex flex-wrap gap-esp-2">
          <Accion variante="primario" ancho="w-esp-10" />
        </div>
      </div>
      <Seccion />
      {Array.from({ length: 4 }, (_, indice) => (
        <article
          key={indice}
          className="flex min-w-0 flex-col gap-esp-2 border-b border-borde py-esp-4 md:flex-row md:items-center md:justify-between"
        >
          <Bloque className="h-esp-4 w-1/3" />
          <div className="flex flex-wrap gap-esp-2">
            <Accion variante="secundario" ancho="w-esp-9" />
            <Accion variante="peligro" ancho="w-esp-9" />
          </div>
        </article>
      ))}
    </div>
  );
}

function EsqueletoFormularioTarea() {
  return (
    <div className="flex max-w-full flex-col gap-esp-5">
      <Titulo />
      <CampoHueco />
      <CampoHueco alto="min-h-esp-9" />
      <CampoHueco />
      <CampoHueco />
      <div className="flex flex-col gap-esp-2">
        <Bloque className="h-esp-2 w-1/6" />
        {Array.from({ length: 3 }, (_, indice) => (
          <div key={indice} className="flex items-center gap-esp-2">
            <div
              className="min-h-esp-7 min-w-0 flex-1 border-2 border-borde-control bg-superficie"
              aria-hidden
            />
            <span className="size-esp-7 shrink-0 border-2 border-borde-control" aria-hidden />
          </div>
        ))}
      </div>
      <Bloque className="h-esp-7 w-1/2" />
      <div className="flex flex-col gap-esp-2">
        <Bloque className="h-esp-2 w-1/5" />
        {Array.from({ length: 4 }, (_, indice) => (
          <div
            key={indice}
            className="flex min-h-esp-7 w-full items-center gap-esp-3 border-2 border-borde-control bg-superficie px-esp-3"
          >
            <span className="size-esp-5 shrink-0 border-2 border-borde-control" aria-hidden />
            <div className="flex min-w-0 flex-1 flex-col gap-esp-1">
              <Bloque className="h-esp-3 w-1/3" />
              <Bloque className="h-esp-2 w-1/2" />
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-esp-3">
        <Accion variante="primario" />
        <Accion variante="secundario" ancho="w-1/5" />
      </div>
    </div>
  );
}

function EsqueletoFormularioUsuario() {
  return (
    <div className="flex flex-col gap-esp-5">
      <Titulo />
      <CampoHueco />
      <CampoHueco />
      <CampoHueco />
      <CampoHueco />
      <CampoHueco />
      <div className="flex flex-col gap-esp-2">
        <Bloque className="h-esp-2 w-1/5" />
        <div className="flex flex-wrap items-end gap-esp-2">
          <CampoHueco />
          <CampoHueco />
          <CampoHueco />
        </div>
      </div>
      <div className="flex flex-wrap gap-esp-3">
        <Accion variante="primario" />
        <Accion variante="secundario" ancho="w-1/5" />
      </div>
    </div>
  );
}

function EsqueletoDetalle({ admin }: { admin?: boolean }) {
  return (
    <article className="flex w-full min-w-0 flex-col gap-esp-5 pb-esp-4">
      <header className="flex flex-col gap-esp-3 border-2 border-borde bg-superficie p-esp-4">
        <div className="flex flex-wrap items-start justify-between gap-esp-3">
          <div className="flex min-w-0 flex-wrap gap-esp-2">
            <span
              className="inline-flex h-[calc(var(--esp-2)+var(--esp-4))] w-esp-10 border-2 border-borde-control"
              aria-hidden
            />
            <span
              className="inline-flex h-[calc(var(--esp-2)+var(--esp-4))] w-esp-9 border-2 border-borde-control"
              aria-hidden
            />
          </div>
          <Bloque className="ml-auto h-esp-5 w-esp-9 shrink-0" />
        </div>
        <Bloque className="h-esp-6 w-2/3" />
        <Bloque className="h-esp-2 w-1/4" />
        <div className="border-t border-borde pt-esp-3">
          <Bloque className="h-esp-3 w-full" />
        </div>
      </header>

      <section className="border-2 border-borde border-t-4 border-t-accion bg-superficie">
        <div className="flex flex-col gap-esp-2 px-esp-4 pt-esp-4 pb-esp-3">
          <Bloque className="h-esp-2 w-1/6" />
          <div className="flex items-end justify-between gap-esp-3">
            <Seccion />
            <Bloque className="h-esp-5 w-esp-7" />
          </div>
        </div>
        {Array.from({ length: 5 }, (_, indice) => (
          <div
            key={indice}
            className="flex min-h-[length:var(--alto-paso)] items-center gap-esp-3 border-b border-borde px-esp-2"
          >
            <span className="size-esp-6 shrink-0 border-2 border-borde-control" aria-hidden />
            <Bloque className="h-esp-3 w-3/4" />
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-esp-4 border-t-4 border-t-accion pt-esp-4">
        <div className="flex flex-col gap-esp-2">
          <Bloque className="h-esp-2 w-1/6" />
          <Seccion />
        </div>
        <ul className="flex flex-col gap-esp-3">
          {Array.from({ length: 2 }, (_, indice) => (
            <li
              key={indice}
              className="min-w-0 border border-borde border-l-4 border-l-exito bg-superficie/80 px-esp-4 py-esp-3"
            >
              <Bloque className="h-esp-5 w-1/2" />
              <Bloque className="mt-esp-2 h-esp-3 w-1/3" />
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-esp-3 border-2 border-borde border-t-4 border-t-accion bg-superficie p-esp-4">
        <Bloque className="h-esp-2 w-1/6" />
        <CampoHueco alto="min-h-esp-9" />
      </section>

      <div className="pt-esp-3">
        <div
          className="relative h-[length:var(--alto-paso)] overflow-hidden border-2 border-borde-control"
          aria-hidden
        >
          <span className="absolute top-1/2 left-0 size-esp-7 -translate-y-1/2 bg-accion" />
        </div>
      </div>

      {admin ? (
        <>
          <div className="flex flex-wrap gap-esp-3">
            <Accion variante="secundario" ancho="w-1/5" />
            <Accion variante="peligro" ancho="w-1/5" />
          </div>
          <section className="flex flex-col gap-esp-3">
            <Bloque className="h-esp-5 w-1/4" />
            {Array.from({ length: 2 }, (_, indice) => (
              <div key={indice} className="border-b border-borde pb-esp-3">
                <Bloque className="h-esp-3 w-1/2" />
                <Bloque className="mt-esp-1 h-esp-2 w-1/4" />
              </div>
            ))}
          </section>
        </>
      ) : null}
    </article>
  );
}

function EsqueletoPerfil() {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="flex flex-col gap-esp-5">
        <Titulo />
        <Bloque className="h-esp-3 w-1/3" />
        <Bloque className="h-esp-2 w-1/2" />
        <Bloque className="h-esp-2 w-1/4" />
        <div className="flex flex-col gap-esp-4">
          <Seccion />
          <CampoHueco />
          <CampoHueco />
          <Accion variante="primario" ancho="w-full" />
        </div>
      </div>
    </div>
  );
}

function EsqueletoReasignar() {
  return (
    <div className="flex flex-col gap-esp-5">
      <Titulo />
      <Bloque className="h-esp-4 w-2/3" />
      <Bloque className="h-esp-3 w-1/2" />
      <Bloque className="h-esp-2 w-1/3" />
      <CampoHueco />
      <div className="flex flex-col gap-esp-2">
        <Bloque className="h-esp-2 w-1/5" />
        {Array.from({ length: 4 }, (_, indice) => (
          <div
            key={indice}
            className="flex min-h-esp-7 w-full items-center gap-esp-3 border-2 border-borde-control bg-superficie px-esp-3"
          >
            <span className="size-esp-5 shrink-0 border-2 border-borde-control" aria-hidden />
            <div className="flex min-w-0 flex-1 flex-col gap-esp-1">
              <Bloque className="h-esp-3 w-1/3" />
              <Bloque className="h-esp-2 w-1/2" />
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-esp-3">
        <Accion variante="primario" />
        <Accion variante="secundario" ancho="w-1/5" />
      </div>
    </div>
  );
}

function EsqueletoContrasena() {
  return (
    <div className="flex max-w-3xl flex-col gap-esp-4">
      <Titulo />
      <CampoHueco />
      <Accion variante="primario" />
    </div>
  );
}

export function EstadoCargando({
  forma = "tareas",
}: {
  filas?: number;
  forma?: FormaCarga;
}) {
  const resuelta = resolver(forma);
  return (
    <div aria-busy="true" aria-live="polite" className="w-full min-w-0">
      <p className="sr-only">Cargando</p>
      <div className="mb-esp-4 h-esp-1 w-full bg-borde" aria-hidden>
        <div className="barra-carga h-full bg-accion" />
      </div>
      {resuelta === "tablero" ? <EsqueletoTablero /> : null}
      {resuelta === "mis-tareas" ? <EsqueletoMisTareas /> : null}
      {resuelta === "tareas" ? <EsqueletoTareas /> : null}
      {resuelta === "completadas" ? <EsqueletoCompletadas /> : null}
      {resuelta === "usuarios" ? <EsqueletoUsuarios /> : null}
      {resuelta === "estudiantes" ? <EsqueletoEstudiantes /> : null}
      {resuelta === "lugares" ? <EsqueletoLugares /> : null}
      {resuelta === "formulario-tarea" ? <EsqueletoFormularioTarea /> : null}
      {resuelta === "formulario-usuario" ? <EsqueletoFormularioUsuario /> : null}
      {resuelta === "detalle" ? <EsqueletoDetalle /> : null}
      {resuelta === "detalle-admin" ? <EsqueletoDetalle admin /> : null}
      {resuelta === "perfil" ? <EsqueletoPerfil /> : null}
      {resuelta === "reasignar" ? <EsqueletoReasignar /> : null}
      {resuelta === "contrasena" ? <EsqueletoContrasena /> : null}
    </div>
  );
}
