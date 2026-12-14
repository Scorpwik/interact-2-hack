"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { avisar } from "@/components/ui-i2h/Avisos";
import { DialogoConfirmar } from "@/components/ui-i2h/DialogoConfirmar";
import { UsuariosVista } from "@/components/pantallas/UsuariosVista";
import { eliminarUsuario } from "@/lib/usuarios/acciones";
import type { EstudianteFila, UsuarioFila } from "@/lib/tipos";

export function ListaUsuarios({
  usuarios,
  cargas,
}: {
  usuarios: UsuarioFila[];
  cargas: Record<string, EstudianteFila>;
}) {
  const router = useRouter();
  const [borrar, setBorrar] = useState<string | null>(null);

  return (
    <>
      <UsuariosVista
        usuarios={usuarios}
        cargas={cargas}
        onEditar={(id) => router.push(`/usuarios/${id}/editar`)}
        onCambiarContrasena={(id) => router.push(`/usuarios/${id}/contrasena`)}
        onEliminar={(id) => setBorrar(id)}
      />
      <DialogoConfirmar
        abierto={Boolean(borrar)}
        titulo="Eliminar usuario"
        mensaje="¿Eliminar a esta persona? Dejará de ser responsable de sus tareas."
        textoConfirmar="Eliminar"
        variante="peligro"
        onCancelar={() => setBorrar(null)}
        onConfirmar={() => {
          if (!borrar) return;
          void (async () => {
            const resultado = await eliminarUsuario(borrar);
            setBorrar(null);
            if (!resultado.ok) {
              avisar({ variante: "error", mensaje: resultado.error });
              return;
            }
            avisar({ variante: "confirmacion", mensaje: "Usuario eliminado." });
            router.refresh();
          })();
        }}
      />
    </>
  );
}
