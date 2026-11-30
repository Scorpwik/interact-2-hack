import { connection } from "next/server";
import { notFound } from "next/navigation";

import { FormularioEditarUsuario } from "@/app/(admin)/usuarios/[id]/editar/formulario";
import { obtenerUsuario } from "@/lib/usuarios/consultas";

export const instant = false;

export default async function PaginaEditarUsuario({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const { id } = await params;
  const usuario = await obtenerUsuario(id);
  if (!usuario) notFound();
  return (
    <div className="mx-auto w-full max-w-3xl">
      <FormularioEditarUsuario usuario={usuario} bloques={usuario.bloques} />
    </div>
  );
}
