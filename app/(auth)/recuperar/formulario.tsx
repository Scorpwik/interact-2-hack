"use client";

import { useState } from "react";

import { RecuperarVista } from "@/components/pantallas/RecuperarVista";
import { pedirRecuperacion } from "@/lib/usuarios/correo";

export function FormularioRecuperar() {
  const [correo, setCorreo] = useState("");
  const [estado, setEstado] = useState<"formulario" | "enviado">("formulario");
  const [error, setError] = useState<string | undefined>();
  const [cargando, setCargando] = useState(false);

  return (
    <RecuperarVista
      correo={correo}
      estado={estado}
      error={error}
      cargando={cargando}
      onCambiar={(valor) => {
        setCorreo(valor);
        setError(undefined);
      }}
      onEnviar={() => {
        void (async () => {
          setCargando(true);
          const resultado = await pedirRecuperacion(correo);
          setCargando(false);
          if (!resultado.ok) {
            setError(resultado.error);
            return;
          }
          setEstado("enviado");
        })();
      }}
    />
  );
}
