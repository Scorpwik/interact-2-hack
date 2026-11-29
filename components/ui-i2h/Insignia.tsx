import type { EstadoTarea, MarcaTarea } from "@/lib/tipos";
import {
  Check,
  Circle,
  CircleAlert,
  ClockAlert,
  Hourglass,
  Lock,
  UserRound,
  Zap,
} from "lucide-react";

import { Icono } from "./Icono";

const TEXTOS: Record<EstadoTarea | MarcaTarea, string> = {
  sin_asignar: "Sin asignar",
  pendiente: "Pendiente",
  en_ejecucion: "En ejecución",
  vencida: "Vencida",
  completada: "Completada",
  por_vencer: "Por vencer",
  urgente: "Urgente",
  en_edicion: "En edición",
  fuera_de_hora: "Fuera de hora",
};

const ESTILO: Record<EstadoTarea | MarcaTarea, string> = {
  sin_asignar:
    "border-dashed border-estado-sin-asignar text-estado-sin-asignar",
  pendiente: "border-borde-control text-estado-pendiente",
  en_ejecucion: "border-borde-control text-estado-en-ejecucion",
  vencida: "border-error text-estado-vencida",
  completada: "border-estado-completada text-estado-completada",
  por_vencer: "border-marca-por-vencer text-marca-por-vencer",
  urgente:
    "border-marca-urgente-fondo bg-marca-urgente-fondo text-marca-urgente-texto",
  en_edicion: "border-marca-en-edicion text-marca-en-edicion",
  fuera_de_hora: "border-marca-fuera-de-hora text-marca-fuera-de-hora",
};

function Glifo({ tipo }: { tipo: EstadoTarea | MarcaTarea }) {
  if (tipo === "en_ejecucion") {
    return (
      <span
        aria-hidden
        className="inline-block size-esp-2 shrink-0 bg-estado-en-ejecucion-punto"
        style={{ borderRadius: "var(--radio-circulo)" }}
      />
    );
  }

  const porTipo = {
    sin_asignar: UserRound,
    pendiente: Circle,
    vencida: CircleAlert,
    completada: Check,
    por_vencer: Hourglass,
    urgente: Zap,
    en_edicion: Lock,
    fuera_de_hora: ClockAlert,
  } as const;

  return <Icono icono={porTipo[tipo]} tamanio={16} className="shrink-0" />;
}

export function Insignia({
  tipo,
  detalle,
}: {
  tipo: EstadoTarea | MarcaTarea;
  detalle?: string;
}) {
  const etiqueta = detalle
    ? `${TEXTOS[tipo]} · ${detalle}`
    : TEXTOS[tipo];

  return (
    <span
      className={`inline-flex items-center gap-esp-1 border-2 px-esp-2 py-esp-1 font-texto text-insignia font-semibold ${ESTILO[tipo]}`}
    >
      <Glifo tipo={tipo} />
      {etiqueta}
    </span>
  );
}
