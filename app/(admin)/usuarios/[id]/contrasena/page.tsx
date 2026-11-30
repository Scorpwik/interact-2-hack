import { connection } from "next/server";
import { notFound } from "next/navigation";

import { FormularioContrasenaAjena } from "@/app/(admin)/usuarios/[id]/contrasena/formulario";
import { obtenerUsuario } from "@/lib/usuarios/consultas";

export const instant = false;

export default async function PaginaContrasenaUsuario({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const { id } = await params;
  const usuario = await obtenerUsuario(id);
  if (!usuario) notFound();
  if (usuario.esSuperAdmin) notFound();
  return (
    <div className="mx-auto w-full max-w-3xl">
      <FormularioContrasenaAjena usuarioId={id} nombre={usuario.nombre} />
    </div>
  );
}
