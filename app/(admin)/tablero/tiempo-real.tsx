"use client";

import { useAvisoPorVencer } from "@/lib/tiempo-real/use-aviso-por-vencer";
import { useCambiosTiempoReal } from "@/lib/tiempo-real/use-cambios";

export function TiempoRealTablero({ perfilId }: { perfilId: string }) {
  useCambiosTiempoReal();
  useAvisoPorVencer({ rol: "admin", perfilId });
  return null;
}
