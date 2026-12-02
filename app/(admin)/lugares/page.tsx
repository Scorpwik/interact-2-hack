import { connection } from "next/server";

import { ListaLugares } from "@/app/(admin)/lugares/lista";
import { listarLugares } from "@/lib/lugares/consultas";

export const instant = false;

export default async function PaginaLugares() {
  await connection();
  const lugares = await listarLugares();
  return <ListaLugares lugares={lugares} />;
}
