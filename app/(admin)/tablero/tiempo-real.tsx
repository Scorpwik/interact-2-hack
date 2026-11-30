"use client";

import { useCambiosTiempoReal } from "@/lib/tiempo-real/use-cambios";

export function TiempoRealTablero() {
  useCambiosTiempoReal();
  return null;
}
