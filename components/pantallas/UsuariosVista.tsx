import { PestanasPersonas } from "@/components/layout/PestanasPersonas";
import { EstadoVacio } from "@/components/ui-i2h/EstadoVacio";
import { FilaUsuario } from "@/components/ui-i2h/FilaUsuario";
import type { UsuarioFila } from "@/lib/tipos";
import Link from "next/link";

export function UsuariosVista({
  usuarios,
  onEditar,
  onEliminar,
  onCambiarContrasena,
}: {
  usuarios: UsuarioFila[];
  onEditar?: (id: string) => void;
  onEliminar?: (id: string) => void;
  onCambiarContrasena?: (id: string) => void;
}) {
  return (
    <div className="flex flex-col gap-esp-4">
      <h1 className="font-display text-h1 font-black uppercase">Personas</h1>
      <PestanasPersonas />
      <div className="flex flex-wrap items-center justify-between gap-esp-3">
        <h2 className="font-display text-h2 font-black uppercase">Usuarios</h2>
        <Link
          href="/usuarios/nuevo"
          className="inline-flex min-h-esp-7 items-center bg-accion px-esp-4 font-texto text-boton font-semibold text-texto-sobre-accion focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
        >
          Crear usuario
        </Link>
      </div>
      {usuarios.length === 0 ? (
        <EstadoVacio mensaje="Todavía no hay usuarios." />
      ) : (
        usuarios.map((usuario) => (
          <FilaUsuario
            key={usuario.id}
            usuario={usuario}
            onEditar={onEditar}
            onEliminar={onEliminar}
            onCambiarContrasena={onCambiarContrasena}
          />
        ))
      )}
    </div>
  );
}
