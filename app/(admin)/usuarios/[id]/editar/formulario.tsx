"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { avisar } from "@/components/ui-i2h/Avisos";
import { FormularioUsuarioVista } from "@/components/pantallas/FormularioUsuarioVista";
import { editarUsuario } from "@/lib/usuarios/acciones";
import type { BloqueDisponibilidad, UsuarioFila } from "@/lib/tipos";

export function FormularioEditarUsuario({
  usuario,
  bloques,
}: {
  usuario: UsuarioFila;
  bloques: BloqueDisponibilidad[];
}) {
  const router = useRouter();
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [cargando, setCargando] = useState(false);

  return (
    <FormularioUsuarioVista
      modo="editar"
      valores={{
        nombre: usuario.nombre,
        correo: usuario.correo,
        telefono: usuario.telefono,
        rol: usuario.rol,
        contrasena: "",
        bloques,
      }}
      errores={errores}
      cargando={cargando}
      accion={async (formData) => {
        setCargando(true);
        const resultado = await editarUsuario(usuario.id, formData);
        setCargando(false);
        if (!resultado.ok) {
          setErrores(resultado.campos ?? {});
          avisar({ variante: "error", mensaje: resultado.error });
          return resultado;
        }
        setErrores({});
        avisar({ variante: "confirmacion", mensaje: "Usuario guardado." });
        router.push("/usuarios");
        router.refresh();
        return resultado;
      }}
    />
  );
}
