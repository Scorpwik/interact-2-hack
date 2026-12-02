import { fechaISOEnEcuador } from "@/lib/usuarios/dias";
import { formatearHora, textoDuracion } from "@/lib/tiempo";
import type { BloqueDisponibilidad } from "@/lib/tipos";

function aMinutos(hora: string): number {
  const [h, m] = hora.slice(0, 5).split(":").map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
}

export function minutosDisponiblesRestantes(
  bloques: BloqueDisponibilidad[],
  ahora: Date,
): number {
  const dia = fechaISOEnEcuador(ahora);
  const ahoraMin = aMinutos(formatearHora(ahora));
  let total = 0;
  for (const bloque of bloques) {
    if (bloque.dia !== dia) continue;
    const desde = aMinutos(bloque.desde);
    const hasta = aMinutos(bloque.hasta);
    if (ahoraMin >= hasta) continue;
    const inicio = ahoraMin > desde ? ahoraMin : desde;
    total += Math.max(0, hasta - inicio);
  }
  return total;
}

export function textoHorasRestantes(
  bloques: BloqueDisponibilidad[],
  ahora: Date,
): string {
  return `Le quedan ${textoDuracion(minutosDisponiblesRestantes(bloques, ahora))}`;
}
