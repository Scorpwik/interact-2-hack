import { fechaEnEcuador } from "@/lib/tareas/validacion";
import { formatearHora } from "@/lib/tiempo";
import type { BloqueDisponibilidad } from "@/lib/tipos";

function horaCorta(valor: string): string {
  return valor.slice(0, 5);
}

export function estaDisponible(
  disponibilidades: BloqueDisponibilidad[],
  venceEn: Date,
): boolean {
  const dia = fechaEnEcuador(venceEn);
  const hora = formatearHora(venceEn);
  return disponibilidades.some((bloque) => {
    if (bloque.dia !== dia) return false;
    const desde = horaCorta(bloque.desde);
    const hasta = horaCorta(bloque.hasta);
    return desde <= hora && hora <= hasta;
  });
}
