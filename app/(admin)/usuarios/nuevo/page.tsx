import { FormularioNuevoUsuario } from "@/app/(admin)/usuarios/nuevo/formulario";

export const instant = false;

export default function PaginaNuevoUsuario() {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <FormularioNuevoUsuario />
    </div>
  );
}
