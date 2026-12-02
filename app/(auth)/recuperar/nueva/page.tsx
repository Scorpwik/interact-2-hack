import { connection } from "next/server";

import { FormularioNuevaContrasena } from "@/app/(auth)/recuperar/nueva/formulario";
import { crearClienteServidor } from "@/lib/supabase/servidor";

export const instant = false;

export default async function PaginaNuevaContrasena() {
  await connection();
  const supabase = await crearClienteServidor();
  const { data } = await supabase.auth.getUser();
  return <FormularioNuevaContrasena sesionLista={Boolean(data.user)} />;
}
