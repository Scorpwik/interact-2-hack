import Link from "next/link";

import type { EstudianteFila, UsuarioFila } from "@/lib/tipos";

import { Boton } from "./Boton";

export function FilaUsuario({
  usuario,
  onEditar,
  onEliminar,
  onCambiarContrasena,
  carga,
  hrefTareas,
}: {
  usuario: UsuarioFila;
  /** Tareas abiertas, horario de hoy y tiempo que le queda. */
  carga?: EstudianteFila;
  /** Enlace a las tareas de la persona. */
  hrefTareas?: string;
  onEditar?: (id: string) => void;
  onEliminar?: (id: string) => void;
  onCambiarContrasena?: (id: string) => void;
}) {
  const perfil = usuario.esSuperAdmin
    ? "Super administrador"
    : usuario.rol === "admin"
      ? "Administrador"
      : "Estudiante";

  return (
    <article className="flex min-w-0 flex-col gap-esp-2 border-b border-borde py-esp-4 md:flex-row md:items-center md:justify-between">
      <div className="min-w-0">
        <p className="break-words font-texto text-titulo-tarea font-semibold">
          {usuario.nombre}
        </p>
        <p className="break-words font-texto text-meta text-texto-suave">
          {usuario.correo} · {usuario.telefono}
        </p>
        <p className="font-texto text-insignia font-semibold">{perfil}</p>
        {usuario.esSuperAdmin ? (
          <p className="font-texto text-meta text-texto-suave">
            Fijo · no se puede eliminar
          </p>
        ) : null}
        {carga ? (
          <dl className="mt-esp-2 grid grid-cols-1 gap-x-esp-4 gap-y-esp-1 font-texto text-meta sm:grid-cols-3">
            <div className="min-w-0">
              <dt className="text-texto-suave">Tareas abiertas</dt>
              <dd className={`font-semibold ${carga.numTareas === 0 ? "text-activo" : "text-texto"}`}>
                {carga.numTareas === 0
                  ? "Libre"
                  : carga.numTareas === 1
                    ? "1 tarea"
                    : `${carga.numTareas} tareas`}
              </dd>
            </div>
            <div className="min-w-0">
              <dt className="text-texto-suave">Horario de hoy</dt>
              <dd className="break-words font-semibold text-texto">{carga.disponibilidadTexto}</dd>
            </div>
            <div className="min-w-0">
              <dt className="text-texto-suave">Tiempo restante</dt>
              <dd className="break-words font-semibold text-texto">
                {carga.horasRestantesTexto ?? "—"}
              </dd>
            </div>
          </dl>
        ) : null}
      </div>
      {!usuario.esSuperAdmin || hrefTareas ? (
        <div className="flex flex-wrap gap-esp-2 md:justify-end">
          {hrefTareas ? (
            <Link
              href={hrefTareas}
              className="presionable inline-flex min-h-esp-7 items-center border-2 border-borde-control px-esp-4 font-texto text-boton font-semibold text-texto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
            >
              Ver tareas
            </Link>
          ) : null}
          {onEditar && !usuario.esSuperAdmin ? (
            <Boton variante="secundario" onClick={() => onEditar(usuario.id)}>
              Editar
            </Boton>
          ) : null}
          {onCambiarContrasena && !usuario.esSuperAdmin ? (
            <Boton
              variante="secundario"
              onClick={() => onCambiarContrasena(usuario.id)}
            >
              Cambiar contraseña
            </Boton>
          ) : null}
          {onEliminar && !usuario.esSuperAdmin ? (
            <Boton variante="peligro" onClick={() => onEliminar(usuario.id)}>
              Eliminar
            </Boton>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}
