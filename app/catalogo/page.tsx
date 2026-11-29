"use client";

import { useState, type ReactNode } from "react";
import { MarcoApp } from "@/components/layout/MarcoApp";
import { LoginVista } from "@/components/pantallas/LoginVista";

import {
  AreaTexto,
  Boton,
  CampoTexto,
  Casilla,
  ContenedorAvisos,
  Insignia,
  avisar,
} from "@/components/ui-i2h";
import { FormularioTareaVista } from "@/components/pantallas/FormularioTareaVista";
import type { AccionFormulario, OpcionResponsable } from "@/lib/tipos";

const ACCION_CATALOGO: AccionFormulario = async () => ({ ok: true, datos: undefined });

const OPCIONES_CATALOGO: OpcionResponsable[] = [
  {
    id: "ana",
    nombre: "Ana Torres",
    disponibilidadTexto: "Disponible hoy 08:00–18:00",
    disponible: true,
    seleccionado: true,
  },
  {
    id: "luis",
    nombre: "Luis Mena",
    disponibilidadTexto: "No disponible sáb 20",
    disponible: false,
    seleccionado: false,
  },
  {
    id: "sofia",
    nombre: "Sofía Paredes",
    disponibilidadTexto: "Disponible hoy 08:00–14:00",
    disponible: true,
    seleccionado: false,
  },
];

function Seccion({
  titulo,
  children,
}: {
  titulo: string;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-esp-4 border-b border-borde py-esp-6">
      <h2 className="font-display text-h2 font-black uppercase tracking-wide">
        {titulo}
      </h2>
      {children}
    </section>
  );
}

export default function PaginaCatalogo() {
  return (
    <main className="mx-auto flex w-full max-w-[1200px] flex-col gap-esp-2 px-esp-4 py-esp-5">
      <ContenedorAvisos />
      <p className="font-texto text-kicker font-semibold uppercase tracking-[0.2em] text-accion">
        Datos de ejemplo
      </p>
      <h1 className="font-display text-h1 font-black uppercase">Catálogo</h1>
      <p className="font-texto text-meta text-texto-suave">
        Personas, horas, teléfonos y pasos son inventados para ilustrar; no son
        datos del cliente. Ahora: sáb 20, 09:18.
      </p>

      <Seccion titulo="Insignias de estado">
        <div className="flex flex-wrap gap-esp-3">
          <Insignia tipo="sin_asignar" />
          <Insignia tipo="pendiente" />
          <Insignia tipo="en_ejecucion" />
          <Insignia tipo="vencida" />
          <Insignia tipo="completada" />
        </div>
      </Seccion>

      <Seccion titulo="Insignias de marca">
        <div className="flex flex-wrap gap-esp-3">
          <Insignia tipo="por_vencer" detalle="faltan 42 min" />
          <Insignia tipo="urgente" />
          <Insignia tipo="en_edicion" detalle="Mateo Cruz" />
          <Insignia tipo="fuera_de_hora" />
        </div>
      </Seccion>

      <Seccion titulo="Botones">
        <div className="flex flex-wrap items-start gap-esp-3">
          <Boton variante="primario">Guardar tarea</Boton>
          <Boton variante="secundario">Cancelar</Boton>
          <Boton variante="peligro">Eliminar</Boton>
          <Boton variante="primario" cargando>
            Guardar tarea
          </Boton>
          <Boton
            variante="primario"
            motivoDeshabilitado="La tarea está en ejecución"
          >
            Guardar tarea
          </Boton>
        </div>
      </Seccion>

      <Seccion titulo="Avisos">
        <div className="flex flex-wrap gap-esp-3">
          <Boton
            variante="secundario"
            onClick={() =>
              avisar({ variante: "confirmacion", mensaje: "Paso guardado" })
            }
          >
            Confirmación
          </Boton>
          <Boton
            variante="secundario"
            onClick={() =>
              avisar({
                variante: "error",
                mensaje: "No se pudo guardar el paso. Revisa la conexión.",
                accion: {
                  texto: "Reintentar",
                  onClick: () =>
                    avisar({
                      variante: "confirmacion",
                      mensaje: "Paso guardado",
                    }),
                },
              })
            }
          >
            Error
          </Boton>
          <Boton
            variante="secundario"
            onClick={() =>
              avisar({
                variante: "por_vencer",
                mensaje: "«Preparar Sala 3» vence en 60 min",
                accion: { texto: "Ver tarea", href: "#catalogo-detalle" },
              })
            }
          >
            Por vencer
          </Boton>
          <Boton
            variante="secundario"
            onClick={() =>
              avisar({
                variante: "tarea_abierta",
                mensaje:
                  "Termina «Preparar Sala 3» antes de empezar otra tarea.",
                accion: { texto: "Ir a esa tarea", href: "#catalogo-detalle" },
              })
            }
          >
            Tarea abierta
          </Boton>
          <Boton
            variante="secundario"
            onClick={() =>
              avisar({
                variante: "bloqueo",
                mensaje: "No se puede editar: la tarea está en ejecución.",
              })
            }
          >
            Bloqueo
          </Boton>
        </div>
      </Seccion>

      <Seccion titulo="Campos">
        <div className="flex max-w-full flex-col gap-esp-5 md:max-w-[32rem]">
          <CampoTexto
            etiqueta="Nombre"
            name="nombre"
            obligatorio
            placeholder="Preparar Sala 3 para mentorías"
          />
          <CampoTexto
            etiqueta="Lugar o aula"
            name="lugar"
            obligatorio
            error="Pon el lugar o aula"
          />
          <CampoTexto
            etiqueta="Fecha y hora de vencimiento"
            name="vence"
            obligatorio
            ayuda="Hora de Ecuador (America/Guayaquil)"
            defaultValue="2026-12-02T10:00"
            type="datetime-local"
          />
          <AreaTexto
            etiqueta="Descripción"
            name="descripcion"
            placeholder="Qué hay que dejar listo en la sala"
          />
          <Casilla
            etiqueta="Marcar como urgente"
            name="urgente"
            ayuda="Se asigna a todos los estudiantes, estén o no disponibles"
          />
          <Casilla
            etiqueta="He leído las observaciones"
            name="observaciones-ok"
            obligatorio
            error="Marca esta casilla para completar"
          />
        </div>
      </Seccion>

      <Seccion titulo="Formulario de tarea">
        <div className="flex flex-col gap-esp-8">
          <div>
            <h3 className="mb-esp-4 font-texto text-titulo-tarea font-semibold">
              Vacío
            </h3>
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
              opciones={OPCIONES_CATALOGO.map((opcion) => ({
                ...opcion,
                seleccionado: false,
              }))}
              errores={{}}
              accion={ACCION_CATALOGO}
            />
          </div>
          <div>
            <h3 className="mb-esp-4 font-texto text-titulo-tarea font-semibold">
              Con errores
            </h3>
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
              opciones={OPCIONES_CATALOGO}
              errores={{
                nombre: "Pon el nombre de la tarea",
                vence: "Pon la hora de vencimiento",
                lugar: "Pon el lugar o aula",
                pasos: "Escribe al menos un paso",
              }}
              accion={ACCION_CATALOGO}
            />
          </div>
          <div>
            <h3 className="mb-esp-4 font-texto text-titulo-tarea font-semibold">
              Editar
            </h3>
            <FormularioTareaVista
              modo="editar"
              valores={{
                nombre: "Preparar Sala 3 para mentorías",
                descripcion: "Dejar mesas, sillas y señalética listas",
                vence: "2026-12-02T10:00",
                lugar: "Sala 3",
                pasos: [
                  "Revisar mesas",
                  "Colocar sillas",
                  "Pegar señalética",
                  "Probar el proyector",
                  "Avisar a mentores",
                ],
                urgente: false,
              }}
              opciones={OPCIONES_CATALOGO}
              errores={{}}
              accion={ACCION_CATALOGO}
            />
          </div>
        </div>
      </Seccion>

      <Seccion titulo="Navegación y sin conexión">
        <CatalogoMarco />
      </Seccion>

      <Seccion titulo="Inicio de sesión">
        <div className="flex flex-col gap-esp-6">
          <LoginVista accion={ACCION_CATALOGO} />
          <LoginVista
            accion={ACCION_CATALOGO}
            error="El correo o la contraseña no coinciden."
          />
        </div>
      </Seccion>
    </main>
  );
}

function CatalogoMarco() {
  const [sinConexion, setSinConexion] = useState(false);

  return (
    <div className="flex flex-col gap-esp-4">
      <Casilla
        etiqueta="Simular sin conexión"
        name="simular-offline"
        checked={sinConexion}
        onChange={(evento) => setSinConexion(evento.target.checked)}
      />
      <div className="relative min-h-[28rem] overflow-hidden border border-borde">
        <MarcoApp
          rol="estudiante"
          destinoActivo="mis-tareas"
          nombreUsuario="Ana Torres"
          accionCerrarSesion={async () => undefined}
          forzarSinConexion={sinConexion}
        >
          <p className="font-texto text-cuerpo">Lista de tareas de ejemplo.</p>
        </MarcoApp>
      </div>
      <div className="relative min-h-[12rem] overflow-hidden border border-borde">
        <MarcoApp
          rol="admin"
          destinoActivo="tablero"
          nombreUsuario="Mateo Cruz"
          accionCerrarSesion={async () => undefined}
          forzarSinConexion={sinConexion}
        >
          <p className="font-texto text-cuerpo">Tablero de ejemplo.</p>
        </MarcoApp>
      </div>
    </div>
  );
}
