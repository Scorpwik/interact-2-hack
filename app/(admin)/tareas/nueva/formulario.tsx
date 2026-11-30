"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { avisar } from "@/components/ui-i2h/Avisos";
import { FormularioTareaVista } from "@/components/pantallas/FormularioTareaVista";
import { crearTarea } from "@/app/(admin)/tareas/nueva/actions";
import type { OpcionResponsable } from "@/lib/tipos";

export function FormularioNuevaTarea({
  opciones,
}: {
  opciones: OpcionResponsable[];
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
      errores={errores}
      cargando={cargando}
      accion={async (formData) => {
        setCargando(true);
        const resultado = await crearTarea(formData);
        setCargando(false);
        if (!resultado.ok) {
          setErrores(resultado.campos ?? {});
          avisar({ variante: "error", mensaje: resultado.error });
          return resultado;
        }
        setErrores({});
        avisar({ variante: "confirmacion", mensaje: "Tarea guardada." });
        router.push("/tareas");
        router.refresh();
        return resultado;
      }}
    />
  );
}
