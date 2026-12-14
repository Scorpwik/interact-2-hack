import Link from "next/link";

import { EstadoVacio } from "@/components/ui-i2h/EstadoVacio";
import { FilaUsuario } from "@/components/ui-i2h/FilaUsuario";
import type { EstudianteFila, UsuarioFila } from "@/lib/tipos";

/** Panel único de Personas: administradores y staff con su carga de tareas. */
export function UsuariosVista({
  usuarios,
  cargas = {},
  onEditar,
  onEliminar,
  onCambiarContrasena,
}: {
  usuarios: UsuarioFila[];
  /** Carga de cada persona por id: tareas abiertas, horario de hoy y tiempo restante. */
  cargas?: Record<string, EstudianteFila>;
  onEditar?: (id: string) => void;
  onEliminar?: (id: string) => void;
  onCambiarContrasena?: (id: string) => void;
}) {
  const admins = usuarios.filter((usuario) => usuario.rol === "admin");
  const staff = usuarios.filter((usuario) => usuario.rol !== "admin");
  const libres = staff.filter((usuario) => (cargas[usuario.id]?.numTareas ?? 0) === 0).length;

  const grupos = [
    { titulo: "Administradores", personas: admins, vacio: "Todavía no hay administradores.", resumen: `${admins.length}` },
    {
      titulo: "Staff",
      personas: staff,
      vacio: "Todavía no hay staff.",
      resumen: `${staff.length} · ${libres} ${libres === 1 ? "libre" : "libres"}`,
    },
  ];

  return (
    <div className="flex flex-col gap-esp-4">
      <div className="flex flex-wrap items-center justify-between gap-esp-3">
        <h1 className="font-display text-h1 font-black uppercase">Personas</h1>
        <Link
          href="/usuarios/nuevo"
          className="inline-flex min-h-esp-7 items-center bg-accion px-esp-4 font-texto text-boton font-semibold text-texto-sobre-accion focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
        >
          Crear usuario
        </Link>
      </div>
      {grupos.map((grupo) => (
        <section key={grupo.titulo} aria-label={grupo.titulo} className="flex flex-col">
          <div className="flex flex-wrap items-baseline justify-between gap-esp-2 border-b-2 border-borde-control pb-esp-2">
            <h2 className="font-display text-h2 font-black uppercase">{grupo.titulo}</h2>
            <p className="font-texto text-meta text-texto-suave">{grupo.resumen}</p>
          </div>
          {grupo.personas.length === 0 ? (
            <EstadoVacio mensaje={grupo.vacio} />
          ) : (
            grupo.personas.map((usuario) => (
              <FilaUsuario
                key={usuario.id}
                usuario={usuario}
                carga={cargas[usuario.id]}
                hrefTareas={usuario.rol === "admin" ? undefined : `/estudiantes/${usuario.id}`}
                onEditar={onEditar}
                onEliminar={onEliminar}
                onCambiarContrasena={onCambiarContrasena}
              />
            ))
          )}
        </section>
      ))}
    </div>
  );
}
