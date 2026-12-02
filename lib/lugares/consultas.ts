import { crearClienteServidor } from "@/lib/supabase/servidor";
import type { LugarFila } from "@/lib/tipos";

export async function listarLugares(): Promise<LugarFila[]> {
  const supabase = await crearClienteServidor();
  const { data, error } = await supabase
    .from("lugares")
    .select("id, nombre")
    .order("nombre");
  if (error || !data) return [];
  return data.map((fila) => ({ id: fila.id, nombre: fila.nombre }));
}

export async function lugarExiste(nombre: string): Promise<boolean> {
  const supabase = await crearClienteServidor();
  const { data } = await supabase
    .from("lugares")
    .select("id")
    .ilike("nombre", nombre.trim())
    .maybeSingle();
  return Boolean(data);
}
