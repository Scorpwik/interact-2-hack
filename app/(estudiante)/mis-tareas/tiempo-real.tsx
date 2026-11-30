"use client";

import { useCambiosTiempoReal } from "@/lib/tiempo-real/use-cambios";

export function TiempoRealMisTareas() {
  useCambiosTiempoReal();
  return null;
}
