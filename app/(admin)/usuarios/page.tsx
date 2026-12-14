import { connection } from "next/server";

import { ListaUsuarios } from "@/app/(admin)/usuarios/lista";
import { listarEstudiantesPanel, listarUsuarios } from "@/lib/usuarios/consultas";

export const instant = false;

export default async function PaginaUsuarios() {
  await connection();
  const [usuarios, cargas] = await Promise.all([
    listarUsuarios(),
    listarEstudiantesPanel(undefined, { incluirAdmins: true }),
  ]);
  return (
    <div className="mx-auto w-full max-w-3xl">
      <ListaUsuarios
        usuarios={usuarios}
        cargas={Object.fromEntries(cargas.map((carga) => [carga.id, carga]))}
      />
    </div>
  );
}
