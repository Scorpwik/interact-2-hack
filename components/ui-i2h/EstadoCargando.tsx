import type { EstadoTarea, MarcaTarea } from "@/lib/tipos";

import { Insignia } from "./Insignia";

export type FormaCarga =
  | "tarjetas"
  | "tareas"
  | "completadas"
  | "lista"
  | "usuarios"
  | "estudiantes"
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
  if (ruta.startsWith("/mis-tareas")) return "mis-tareas";
  if (ruta.startsWith("/completadas")) return "completadas";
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

function Titulo({ children }: { children: string }) {
  return (
    <h1 className="font-display text-h1 font-black uppercase">{children}</h1>
  );
}

function Seccion({ children }: { children: string }) {
  return (
    <h2 className="font-display text-h2 font-black uppercase">{children}</h2>
  );
}

function CampoHueco({
  etiqueta,
  alto = "min-h-esp-7",
}: {
  etiqueta: string;
  alto?: string;
}) {
  return (
    <div className="flex flex-col gap-esp-1">
      <p className="font-texto text-cuerpo font-semibold">{etiqueta}</p>
      <div
        className={`${alto} w-full border-2 border-borde-control bg-superficie`}
        aria-hidden
      />
    </div>
  );
}

function Accion({
  texto,
  variante,
}: {
  texto: string;
  variante: "primario" | "secundario" | "peligro";
}) {
  const clases =
    variante === "primario"
      ? "bg-accion text-texto-sobre-accion"
      : variante === "peligro"
        ? "border-2 border-error text-error"
        : "border-2 border-accion text-accion";
  return (
    <span
      className={`inline-flex min-h-esp-7 items-center justify-center px-esp-4 font-texto text-boton font-semibold ${clases}`}
      aria-hidden
    >
      {texto}
    </span>
  );
}

function EsqueletoTarjetaTarea() {
  return (
    <div className="flex min-w-0 flex-col border-2 border-borde bg-superficie p-esp-4">
      <div className="flex flex-wrap items-start justify-between gap-esp-2">
        <span
          className="inline-flex h-[calc(var(--esp-2)+var(--esp-4))] min-w-esp-9 border-2 border-borde-control"
          aria-hidden
        />
        <Bloque className="h-esp-5 w-1/3" />
      </div>
      <Bloque className="mt-esp-3 h-esp-4 w-3/4" />
      <Bloque className="mt-esp-1 h-esp-2 w-1/3" />
      <p className="mt-esp-3 font-texto text-meta text-texto-suave" aria-hidden>
        · de · pasos
      </p>
      <div
        className="mt-esp-1 w-full bg-borde"
        style={{ height: "var(--alto-pista-progreso, 6px)" }}
        aria-hidden
      />
      <Bloque className="mt-esp-3 h-esp-2 w-1/5" />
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
    <ul className="flex flex-col gap-esp-4">
      {Array.from({ length: cantidad }, (_, indice) => (
        <li key={indice} className="min-w-0">
          <EsqueletoTarjetaTarea />
        </li>
      ))}
    </ul>
  );
}

const TOTALES: { tipo: EstadoTarea | MarcaTarea }[] = [
  { tipo: "sin_asignar" },
  { tipo: "pendiente" },
  { tipo: "en_ejecucion" },
  { tipo: "vencida" },
  { tipo: "completada" },
  { tipo: "por_vencer" },
];

const ORDENES = [
  "Por vencimiento",
  "Más reciente",
  "Por estado",
  "Por lugar",
];

const GRUPOS_TABLERO = ["Pendientes", "Vencidas", "Por vencer"];

function EsqueletoTablero() {
  return (
    <div className="flex flex-col gap-esp-6">
      <Titulo>Tablero</Titulo>
      <div className="flex items-center gap-esp-4">
        <div
          className="size-esp-9 shrink-0 border-2 border-borde bg-superficie"
          style={{ borderRadius: "var(--radio-circulo)" }}
          aria-hidden
        />
        <p className="font-texto text-cuerpo text-texto-suave">
          · de · tareas completadas
        </p>
      </div>
      <ul className="grid grid-cols-2 gap-esp-3 md:grid-cols-3 lg:grid-cols-6">
        {TOTALES.map((fila) => (
          <li
            key={fila.tipo}
            className="flex flex-col gap-esp-2 border border-borde p-esp-3"
          >
            <Bloque className="h-esp-6 w-1/3" />
            <Insignia tipo={fila.tipo} />
          </li>
        ))}
      </ul>
      <fieldset className="min-w-0">
        <legend className="mb-esp-2 font-texto text-insignia font-semibold">
          Ordenar
        </legend>
        <div className="flex min-w-0 flex-wrap gap-esp-2">
          {ORDENES.map((texto, indice) => (
            <span
              key={texto}
              className={`inline-flex min-h-esp-7 items-center border-2 px-esp-3 font-texto text-boton font-semibold ${indice === 0 ? "border-accion text-accion" : "border-borde-control text-texto"}`}
              aria-hidden
            >
              {indice === 0 ? "✓ " : ""}
              {texto}
            </span>
          ))}
        </div>
      </fieldset>
      {GRUPOS_TABLERO.map((titulo) => (
        <section key={titulo} className="flex flex-col gap-esp-4">
          <h2 className="font-display text-h2 font-black uppercase">
            {titulo} · ·
          </h2>
          <RejillaTarjetas cantidad={2} />
        </section>
      ))}
    </div>
  );
}

function EsqueletoMisTareas() {
  return (
    <div className="flex w-full min-w-0 flex-col gap-esp-6">
      <Titulo>Mis tareas</Titulo>
      <div className="bg-accion p-esp-5">
        <p className="font-texto text-kicker font-semibold uppercase text-texto-sobre-accion">
          Vence primero · Faltan
        </p>
        <Bloque className="mt-esp-2 h-esp-8 w-1/3 bg-superficie" />
        <Bloque className="mt-esp-3 h-esp-4 w-2/3 bg-superficie" />
        <Bloque className="mt-esp-1 h-esp-2 w-1/4 bg-superficie" />
        <div
          className="mt-esp-3 w-full bg-superficie"
          style={{ height: "var(--alto-pista-progreso, 6px)" }}
          aria-hidden
        />
      </div>
      <ListaTarjetas cantidad={3} />
      <section className="flex flex-col gap-esp-4">
        <Seccion>Completadas</Seccion>
        <ListaTarjetas cantidad={1} />
      </section>
    </div>
  );
}

function EsqueletoTareas() {
  return (
    <div className="flex w-full min-w-0 flex-col gap-esp-5">
      <div className="flex flex-wrap items-end justify-between gap-esp-3">
        <Titulo>Tareas</Titulo>
        <Accion texto="Nueva tarea" variante="primario" />
      </div>
      <RejillaTarjetas cantidad={6} />
    </div>
  );
}

function EsqueletoCompletadas() {
  return (
    <div className="flex flex-col gap-esp-4">
      <Titulo>Completadas</Titulo>
      <ListaTarjetas cantidad={4} />
    </div>
  );
}

function EsqueletoUsuarios() {
  return (
    <div className="flex flex-col gap-esp-4">
      <div className="flex flex-wrap items-center justify-between gap-esp-3">
        <Titulo>Usuarios</Titulo>
        <Accion texto="Crear usuario" variante="primario" />
      </div>
      {Array.from({ length: 4 }, (_, indice) => (
        <article
          key={indice}
          className="flex min-w-0 flex-col gap-esp-2 border-b border-borde py-esp-4 md:flex-row md:items-center md:justify-between"
        >
          <div className="flex min-w-0 flex-1 flex-col gap-esp-1">
            <Bloque className="h-esp-4 w-1/3" />
            <Bloque className="h-esp-2 w-1/2" />
            <p className="font-texto text-insignia font-semibold text-texto-suave">
              {indice === 0 ? "Super administrador" : "Estudiante"}
            </p>
          </div>
          {indice === 0 ? (
            <p className="font-texto text-meta text-texto-suave">
              Fijo · no se puede eliminar
            </p>
          ) : (
            <div className="flex flex-wrap gap-esp-2">
              <Accion texto="Editar" variante="secundario" />
              <Accion texto="Cambiar contraseña" variante="secundario" />
              <Accion texto="Eliminar" variante="peligro" />
            </div>
          )}
        </article>
      ))}
    </div>
  );
}

function EsqueletoEstudiantes() {
  return (
    <div className="flex flex-col gap-esp-4">
      <Titulo>Estudiantes</Titulo>
      {Array.from({ length: 4 }, (_, indice) => (
        <article
          key={indice}
          className="flex min-h-esp-7 min-w-0 flex-col gap-esp-1 border-b border-borde py-esp-4"
        >
          <Bloque className="h-esp-4 w-1/3" />
          <p className="font-texto text-meta text-texto-suave">· tareas</p>
          <Bloque className="h-esp-2 w-1/2" />
          <Bloque className="h-esp-2 w-1/4" />
        </article>
      ))}
    </div>
  );
}

function EsqueletoFormularioTarea() {
  return (
    <div className="flex max-w-full flex-col gap-esp-5">
      <Titulo>Nueva tarea</Titulo>
      <CampoHueco etiqueta="Nombre (obligatorio)" />
      <CampoHueco etiqueta="Descripción" alto="min-h-esp-9" />
      <CampoHueco etiqueta="Fecha y hora de vencimiento (obligatorio)" />
      <CampoHueco etiqueta="Lugar o aula (obligatorio)" />
      <fieldset className="flex flex-col gap-esp-2">
        <legend className="font-texto text-insignia font-semibold">
          Pasos <span className="font-normal text-texto-suave">(obligatorio)</span>
        </legend>
        {Array.from({ length: 3 }, (_, indice) => (
          <div key={indice} className="flex items-center gap-esp-2">
            <div
              className="min-h-esp-7 min-w-0 flex-1 border-2 border-borde-control bg-superficie"
              aria-hidden
            />
            <span className="size-esp-7 shrink-0 border-2 border-borde-control" aria-hidden />
          </div>
        ))}
      </fieldset>
      <p className="font-texto text-cuerpo">Marcar como urgente</p>
      <fieldset className="flex flex-col gap-esp-2">
        <legend className="font-texto text-insignia font-semibold">
          Responsables
        </legend>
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
      </fieldset>
      <div className="flex flex-wrap gap-esp-3">
        <Accion texto="Guardar tarea" variante="primario" />
        <Accion texto="Cancelar" variante="secundario" />
      </div>
    </div>
  );
}

function EsqueletoFormularioUsuario() {
  return (
    <div className="flex flex-col gap-esp-5">
      <Titulo>Nuevo usuario</Titulo>
      <CampoHueco etiqueta="Nombre (obligatorio)" />
      <CampoHueco etiqueta="Correo (obligatorio)" />
      <CampoHueco etiqueta="Teléfono (obligatorio)" />
      <CampoHueco etiqueta="Perfil" />
      <CampoHueco etiqueta="Contraseña inicial (obligatorio)" />
      <fieldset className="flex flex-col gap-esp-2">
        <legend className="font-texto text-insignia font-semibold">
          Disponibilidad
        </legend>
        <div className="flex flex-wrap items-end gap-esp-2">
          <CampoHueco etiqueta="Día" />
          <CampoHueco etiqueta="Desde" />
          <CampoHueco etiqueta="Hasta" />
        </div>
      </fieldset>
      <div className="flex flex-wrap gap-esp-3">
        <Accion texto="Guardar usuario" variante="primario" />
        <Accion texto="Cancelar" variante="secundario" />
      </div>
    </div>
  );
}

function EsqueletoDetalle({ admin }: { admin?: boolean }) {
  return (
    <article className="flex w-full min-w-0 flex-col gap-esp-5">
      <div className="flex flex-wrap gap-esp-2">
        <span
          className="inline-flex h-[calc(var(--esp-2)+var(--esp-4))] w-1/5 border-2 border-borde-control"
          aria-hidden
        />
        <span
          className="inline-flex h-[calc(var(--esp-2)+var(--esp-4))] w-1/6 border-2 border-borde-control"
          aria-hidden
        />
      </div>
      <Bloque className="h-esp-5 w-1/3" />
      <Bloque className="h-esp-6 w-2/3" />
      <Bloque className="h-esp-2 w-1/4" />
      <Bloque className="h-esp-3 w-full" />
      <section>
        <h2 className="mb-esp-2 font-display text-h2 font-black uppercase">
          Pasos
        </h2>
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
      <section>
        <h2 className="mb-esp-2 font-display text-h2 font-black uppercase">
          Compañeros
        </h2>
        <Bloque className="h-esp-3 w-1/2" />
        <Bloque className="mt-esp-2 h-esp-3 w-2/5" />
      </section>
      <CampoHueco etiqueta="Observaciones (obligatorio)" alto="min-h-esp-9" />
      <p className="font-texto text-meta text-texto-suave">
        Obligatorio para completar
      </p>
      <div
        className="relative h-[length:var(--alto-paso)] overflow-hidden border-2 border-borde-control"
        aria-hidden
      >
        <span className="absolute top-1/2 left-0 size-esp-7 -translate-y-1/2 bg-accion" />
      </div>
      {admin ? (
        <>
          <div className="flex flex-wrap gap-esp-3">
            <Accion texto="Editar" variante="secundario" />
            <Accion texto="Eliminar" variante="peligro" />
          </div>
          <section className="flex flex-col gap-esp-3">
            <h2 className="font-display text-h2 font-bold uppercase">
              Historial
            </h2>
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
    <div className="flex flex-col gap-esp-5">
      <Titulo>Perfil</Titulo>
      <Bloque className="h-esp-3 w-1/3" />
      <Bloque className="h-esp-2 w-1/2" />
      <Bloque className="h-esp-2 w-1/4" />
      <div className="flex flex-col gap-esp-4">
        <Seccion>Cambiar contraseña</Seccion>
        <CampoHueco etiqueta="Contraseña actual (obligatorio)" />
        <CampoHueco etiqueta="Contraseña nueva (obligatorio)" />
        <Accion texto="Guardar contraseña" variante="primario" />
      </div>
    </div>
  );
}

function EsqueletoReasignar() {
  return (
    <div className="flex flex-col gap-esp-5">
      <Titulo>Reasignar</Titulo>
      <Bloque className="h-esp-4 w-2/3" />
      <p className="font-texto text-cuerpo text-texto-suave">
        Se conservan los pasos ya marcados.
      </p>
      <p className="font-texto text-meta text-texto-suave">· de · pasos marcados</p>
      <CampoHueco etiqueta="Nueva hora de vencimiento (obligatorio)" />
      <fieldset className="flex flex-col gap-esp-2">
        <legend className="font-texto text-insignia font-semibold">
          Responsables
        </legend>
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
      </fieldset>
      <div className="flex flex-wrap gap-esp-3">
        <Accion texto="Guardar reasignación" variante="primario" />
        <Accion texto="Cancelar" variante="secundario" />
      </div>
    </div>
  );
}

function EsqueletoContrasena() {
  return (
    <div className="flex max-w-3xl flex-col gap-esp-4">
      <Titulo>Contraseña</Titulo>
      <CampoHueco etiqueta="Contraseña nueva (obligatorio)" />
      <Accion texto="Guardar contraseña" variante="primario" />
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
