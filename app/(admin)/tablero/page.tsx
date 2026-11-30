import { connection } from "next/server";
import { Suspense } from "react";

import { TableroCliente } from "@/app/(admin)/tablero/tablero-cliente";
import { requiereAdmin } from "@/lib/auth/sesion";
import { listarTareasTablero } from "@/lib/tablero/consultas";

export const instant = false;

export default async function PaginaTablero() {
  await connection();
  const perfil = await requiereAdmin();
  const tareas = await listarTareasTablero();

  return (
    <Suspense>
      <TableroCliente inicial={tareas} perfilId={perfil.id} />
    </Suspense>
  );
}
