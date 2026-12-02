"use client";

import { useState } from "react";
import { flushSync } from "react-dom";
import { useRouter } from "next/navigation";

import { avisar } from "@/components/ui-i2h/Avisos";
import { FormularioTareaVista } from "@/components/pantallas/FormularioTareaVista";
import { crearTarea } from "@/app/(admin)/tareas/nueva/actions";
import type { OpcionResponsable } from "@/lib/tipos";

export function FormularioNuevaTarea({
  opciones,
  lugares,
}: {
  opciones: OpcionResponsable[];
  lugares: string[];
}) {
  const router = useRouter();
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [cargando, setCargando] = useState(false);

  return (
    <FormularioTareaVista
      modo="crear"
      valores={{
        nombre: "",
        descripcion: "",
        vence: "",
        lugar: "",
        pasos: [""],
        urgente: false,
      }}
      opciones={opciones}
      lugares={lugares}
      errores={errores}
      cargando={cargando}
      accion={async (formData) => {
        flushSync(() => setCargando(true));
        const resultado = await crearTarea(formData);
        setCargando(false);
        if (!resultado.ok) {
          setErrores(resultado.campos ?? {});
          avisar({ variante: "error", mensaje: resultado.error });
          return resultado;
        }
        setErrores({});
        avisar({ variante: "confirmacion", mensaje: "Tarea guardada." });
        router.push("/tablero");
        router.refresh();
        return resultado;
      }}
    />
  );
}
