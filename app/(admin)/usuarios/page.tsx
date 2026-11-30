import { connection } from "next/server";

import { ListaUsuarios } from "@/app/(admin)/usuarios/lista";
import { listarUsuarios } from "@/lib/usuarios/consultas";

export const instant = false;

export default async function PaginaUsuarios() {
  await connection();
  const usuarios = await listarUsuarios();
  return (
    <div className="mx-auto w-full max-w-3xl">
      <ListaUsuarios usuarios={usuarios} />
    </div>
  );
}
