import { connection } from "next/server";
import { Suspense } from "react";

import { ContenedorAvisos } from "@/components/ui-i2h/Avisos";
import { MarcoApp } from "@/components/layout/MarcoApp";
import { TableroCliente } from "@/app/(admin)/tablero/tablero-cliente";
import { cerrarSesion } from "@/lib/auth/acciones";
import { requiereAdmin } from "@/lib/auth/sesion";
import { listarTareasTablero } from "@/lib/tablero/consultas";

export const instant = false;

export default async function PaginaTablero() {
  await connection();
  const perfil = await requiereAdmin();
  const tareas = await listarTareasTablero();

  return (
    <MarcoApp
      rol="admin"
      destinoActivo="tablero"
      nombreUsuario={perfil.nombre}
      accionCerrarSesion={cerrarSesion}
    >
      <ContenedorAvisos />
      <Suspense>
        <TableroCliente inicial={tareas} perfilId={perfil.id} />
      </Suspense>
    </MarcoApp>
  );
}
