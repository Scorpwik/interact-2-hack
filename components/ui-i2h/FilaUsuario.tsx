import type { UsuarioFila } from "@/lib/tipos";

import { Boton } from "./Boton";

export function FilaUsuario({
  usuario,
  onEditar,
  onEliminar,
  onCambiarContrasena,
}: {
  usuario: UsuarioFila;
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
      </div>
      {!usuario.esSuperAdmin ? (
        <div className="flex flex-wrap gap-esp-2">
          {onEditar ? (
            <Boton variante="secundario" onClick={() => onEditar(usuario.id)}>
              Editar
            </Boton>
          ) : null}
          {onCambiarContrasena ? (
            <Boton
              variante="secundario"
              onClick={() => onCambiarContrasena(usuario.id)}
            >
              Cambiar contraseña
            </Boton>
          ) : null}
          {onEliminar ? (
            <Boton variante="peligro" onClick={() => onEliminar(usuario.id)}>
              Eliminar
            </Boton>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}
