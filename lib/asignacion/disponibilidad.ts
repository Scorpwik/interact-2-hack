import {
  fechaEnEcuador,
  instanteDesdeLocalEcuador,
} from "@/lib/tareas/validacion";
import { formatearHora } from "@/lib/tiempo";
import type { BloqueDisponibilidad, OpcionResponsable } from "@/lib/tipos";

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

const LOCAL_ECUADOR = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;

export function opcionesSegunVence(
  opciones: OpcionResponsable[],
  venceLocal: string,
  urgente: boolean,
): OpcionResponsable[] {
  if (urgente) {
    return opciones.map((opcion) => ({ ...opcion, disponible: true }));
  }
  if (!LOCAL_ECUADOR.test(venceLocal)) {
    return opciones;
  }
  const instante = instanteDesdeLocalEcuador(venceLocal);
  const hora = venceLocal.slice(11, 16);
  return opciones.map((opcion) => {
    if (!opcion.bloques) return opcion;
    const cubre = estaDisponible(opcion.bloques, instante);
    return {
      ...opcion,
      disponible: cubre,
      disponibilidadTexto: cubre
        ? opcion.disponibilidadTexto
        : opcion.bloques.length > 0
          ? `No cubre ${hora}`
          : "Sin horario ese día",
    };
  });
}
