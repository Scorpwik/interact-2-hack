"use client";

import { useState } from "react";

import { LoginVista } from "@/components/pantallas/LoginVista";
import type { AccionFormulario } from "@/lib/tipos";

export function FormularioLogin({ accion }: { accion: AccionFormulario }) {
  const [error, setError] = useState<string | undefined>();
  const [cargando, setCargando] = useState(false);

  return (
    <LoginVista
      error={error}
      cargando={cargando}
      accion={async (formData) => {
        setCargando(true);
        setError(undefined);
        const resultado = await accion(formData);
        if (!resultado.ok) {
          setError(resultado.error);
          setCargando(false);
          return resultado;
        }
        const destino =
          resultado.datos &&
          typeof resultado.datos === "object" &&
          "destino" in resultado.datos &&
          typeof resultado.datos.destino === "string"
            ? resultado.datos.destino
            : "/";
        window.location.assign(destino);
        return resultado;
      }}
    />
  );
}
