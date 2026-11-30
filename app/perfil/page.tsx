import { connection } from "next/server";

import { ContenedorAvisos } from "@/components/ui-i2h/Avisos";
import { MarcoApp } from "@/components/layout/MarcoApp";
import { PerfilFormulario } from "@/app/perfil/formulario";
import { cerrarSesion } from "@/lib/auth/acciones";
import { requiereSesion } from "@/lib/auth/sesion";
import { obtenerUsuario } from "@/lib/usuarios/consultas";

export const instant = false;

export default async function PaginaPerfil() {
  await connection();
  const sesion = await requiereSesion();
  const perfil = await obtenerUsuario(sesion.id);
  if (!perfil) return null;
  return (
    <MarcoApp
      rol={sesion.rol}
      destinoActivo="perfil"
      nombreUsuario={sesion.nombre}
      accionCerrarSesion={cerrarSesion}
    >
      <ContenedorAvisos />
      <div className="mx-auto w-full max-w-3xl">
        <PerfilFormulario perfil={perfil} />
      </div>
    </MarcoApp>
  );
}
