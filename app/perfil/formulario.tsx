"use client";

import { useRouter } from "next/navigation";

import { avisar } from "@/components/ui-i2h/Avisos";
import { PerfilVista } from "@/components/pantallas/PerfilVista";
import { cambiarMiContrasena } from "@/lib/usuarios/acciones";
import type { UsuarioFila } from "@/lib/tipos";

export function PerfilFormulario({ perfil }: { perfil: UsuarioFila }) {
  const router = useRouter();

  return (
    <PerfilVista
      perfil={perfil}
      accionCambiarContrasena={async (formData) => {
        const resultado = await cambiarMiContrasena(formData);
        if (!resultado.ok) {
          avisar({ variante: "error", mensaje: resultado.error });
          return resultado;
        }
        avisar({ variante: "confirmacion", mensaje: "Contraseña actualizada." });
        router.refresh();
        return resultado;
      }}
    />
  );
}
