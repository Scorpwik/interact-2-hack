import {
  fechaEnEcuador,
  instanteDesdeLocalEcuador,
} from "@/lib/tareas/validacion";
import { formatearHora } from "@/lib/tiempo";
import type { BloqueDisponibilidad, OpcionResponsable } from "@/lib/tipos";
import { claveDia } from "@/lib/usuarios/dias";

function horaCorta(valor: string): string {
  return valor.slice(0, 5);
}

export function bloquesDelDia(
  disponibilidades: BloqueDisponibilidad[],
  venceEn: Date,
): BloqueDisponibilidad[] {
  const clave = claveDia(fechaEnEcuador(venceEn));
  if (!clave) return [];
  return disponibilidades.filter((bloque) => claveDia(bloque.dia) === clave);
}

export function estaDisponible(
  disponibilidades: BloqueDisponibilidad[],
  venceEn: Date,
): boolean {
  const hora = formatearHora(venceEn);
  return bloquesDelDia(disponibilidades, venceEn).some((bloque) => {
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
    const delDia = bloquesDelDia(opcion.bloques, instante);
    const cubre = estaDisponible(opcion.bloques, instante);
    const horarios = delDia.map(
      (bloque) => `${horaCorta(bloque.desde)}–${horaCorta(bloque.hasta)}`,
    );
    return {
      ...opcion,
      disponible: cubre,
      disponibilidadTexto: cubre
        ? horarios.join(", ")
        : delDia.length > 0
          ? `No cubre ${hora}`
          : "Sin horario ese día",
    };
  });
}
