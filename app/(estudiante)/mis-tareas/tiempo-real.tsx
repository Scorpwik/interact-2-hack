"use client";

import { useAvisoPorVencer } from "@/lib/tiempo-real/use-aviso-por-vencer";
import { useCambiosTiempoReal } from "@/lib/tiempo-real/use-cambios";
import type { Rol } from "@/lib/tipos";

export function TiempoRealMisTareas({
  rol,
  perfilId,
}: {
  rol: Rol;
  perfilId: string;
}) {
  useCambiosTiempoReal();
  useAvisoPorVencer({ rol, perfilId });
  return null;
}
