import { FormularioLogin } from "@/app/(auth)/login/formulario";
import { ProcesarEnlace } from "@/app/(auth)/login/procesar-enlace";
import { iniciarSesion } from "@/lib/auth/acciones";

export default function LoginPage() {
  return (
    <>
      <ProcesarEnlace />
      <FormularioLogin accion={iniciarSesion} />
    </>
  );
}
