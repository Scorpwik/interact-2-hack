import { PestanasPersonas } from "@/components/layout/PestanasPersonas";
import { EstadoVacio } from "@/components/ui-i2h/EstadoVacio";
import { FilaEstudiante } from "@/components/ui-i2h/FilaEstudiante";
import type { EstudianteFila } from "@/lib/tipos";

export function EstudiantesVista({
  estudiantes,
}: {
  estudiantes: EstudianteFila[];
}) {
  return (
    <div className="flex flex-col gap-esp-4">
      <h1 className="font-display text-h1 font-black uppercase">Personas</h1>
      <PestanasPersonas />
      <h2 className="font-display text-h2 font-black uppercase">Estudiantes</h2>
      {estudiantes.length === 0 ? (
        <EstadoVacio mensaje="Todavía no hay estudiantes." />
      ) : (
        estudiantes.map((estudiante) => (
          <FilaEstudiante
            key={estudiante.id}
            estudiante={estudiante}
            href={`/estudiantes/${estudiante.id}`}
          />
        ))
      )}
    </div>
  );
}
