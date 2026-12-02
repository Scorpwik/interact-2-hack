"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { avisar } from "@/components/ui-i2h/Avisos";
import { FormularioUsuarioVista } from "@/components/pantallas/FormularioUsuarioVista";
import { crearUsuario } from "@/lib/usuarios/acciones";

export function FormularioNuevoUsuario() {
  const router = useRouter();
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [cargando, setCargando] = useState(false);

  return (
    <FormularioUsuarioVista
      modo="crear"
      valores={{
        nombre: "",
        correo: "",
        telefono: "",
        rol: "estudiante",
        contrasena: "",
        bloques: [],
      }}
      errores={errores}
      cargando={cargando}
      accion={async (formData) => {
        setCargando(true);
        const resultado = await crearUsuario(formData);
        setCargando(false);
        if (!resultado.ok) {
          setErrores(resultado.campos ?? {});
          avisar({ variante: "error", mensaje: resultado.error });
          return resultado;
        }
        setErrores({});
        const correoEnviado =
          resultado.datos &&
          typeof resultado.datos === "object" &&
          "correoEnviado" in resultado.datos &&
          resultado.datos.correoEnviado === true;
        avisar({
          variante: correoEnviado ? "confirmacion" : "error",
          mensaje: correoEnviado
            ? "Usuario guardado. Enviamos la bienvenida con su correo y contraseña."
            : "Usuario guardado. No se pudo enviar el correo de bienvenida.",
        });
        router.push("/usuarios");
        router.refresh();
        return resultado;
      }}
    />
  );
}
