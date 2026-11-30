"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { avisar } from "@/components/ui-i2h/Avisos";
import { PerfilVista } from "@/components/pantallas/PerfilVista";
import { cambiarMiContrasena } from "@/lib/usuarios/acciones";
import type { UsuarioFila } from "@/lib/tipos";

export function PerfilFormulario({ perfil }: { perfil: UsuarioFila }) {
  const router = useRouter();
  const [error, setError] = useState<string | undefined>();

  return (
    <PerfilVista
      perfil={perfil}
      error={error}
      accionCambiarContrasena={async (formData) => {
        const resultado = await cambiarMiContrasena(formData);
        if (!resultado.ok) {
          setError(resultado.error);
          avisar({ variante: "error", mensaje: resultado.error });
          return resultado;
        }
        setError(undefined);
        avisar({ variante: "confirmacion", mensaje: "Contraseña actualizada." });
        router.refresh();
        return resultado;
      }}
    />
  );
}
