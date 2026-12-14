"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { MarcoApp } from "@/components/layout/MarcoApp";
import { LoginVista } from "@/components/pantallas/LoginVista";
import { RecuperarVista } from "@/components/pantallas/RecuperarVista";
import { AvisoActivarAvisos } from "@/components/ui-i2h/AvisoActivarAvisos";

import {
  AreaTexto,
  Boton,
  CampoTexto,
  Casilla,
  SelectorFechaHora,
  ContenedorAvisos,
  Insignia,
  avisar,
} from "@/components/ui-i2h";
import { FormularioTareaVista } from "@/components/pantallas/FormularioTareaVista";
import { ReasignarVista } from "@/components/pantallas/ReasignarVista";
import { HistorialEjecucion } from "@/components/ui-i2h/HistorialEjecucion";
import { CompletadasVista } from "@/components/pantallas/CompletadasVista";
import { EstudiantesVista } from "@/components/pantallas/EstudiantesVista";
import { FormularioUsuarioVista } from "@/components/pantallas/FormularioUsuarioVista";
import { PerfilVista } from "@/components/pantallas/PerfilVista";
import { UsuariosVista } from "@/components/pantallas/UsuariosVista";
import { DialogoConfirmar } from "@/components/ui-i2h/DialogoConfirmar";
import { EstadoCargando } from "@/components/ui-i2h/EstadoCargando";
import { TableroVista } from "@/components/pantallas/TableroVista";
import { DetalleTareaVista } from "@/components/pantallas/DetalleTareaVista";
import { MisTareasVista } from "@/components/pantallas/MisTareasVista";
import { DeslizarParaCompletar } from "@/components/ui-i2h/DeslizarParaCompletar";
import { ItemChecklist } from "@/components/ui-i2h/ItemChecklist";
import { TarjetaTarea } from "@/components/ui-i2h/TarjetaTarea";
import type {
  AccionFormulario,
  OpcionResponsable,
  PasoVista,
  TareaDetalle,
  TareaTarjeta,
} from "@/lib/tipos";

const ANA = { id: "ana", nombre: "Ana Torres", iniciales: "AT" };

const LUGARES_CATALOGO = [
  "Salón azul",
  "Casa Blanca",
  "Pabellón interno Da Vinci",
  "Teatro Shakespeare",
  "Teatro Calderón de la Barca",
  "Sala 3",
];

const TAREA_SALA3: TareaTarjeta = {
  id: "sala-3",
  nombre: "Preparar Sala 3 para mentorías",
  lugar: "Sala 3",
  venceEnTexto: "vence 10:00",
  estado: "en_ejecucion",
  marcas: ["por_vencer"],
  temporizador: { palabra: "Faltan", valor: "42 min", tono: "aviso" },
  pasosMarcados: 3,
  pasosTotal: 5,
  responsables: [ANA],
};

const PASOS_SALA3: PasoVista[] = [
  { id: "p1", texto: "Revisar mesas", marcado: true, marcadoPor: "Ana Torres", marcadoEn: "09:31" },
  { id: "p2", texto: "Colocar sillas", marcado: true, marcadoPor: "Ana Torres", marcadoEn: "09:40" },
  { id: "p3", texto: "Pegar señalética", marcado: true, marcadoPor: "Luis Mena", marcadoEn: "09:45" },
  { id: "p4", texto: "Probar el proyector", marcado: false },
  { id: "p5", texto: "Avisar a mentores", marcado: false },
];

const DETALLE_SALA3: TareaDetalle = {
  ...TAREA_SALA3,
  descripcion: "Dejar la sala lista para la ronda de mentorías.",
  pasos: PASOS_SALA3,
  companeros: [ANA, { id: "luis", nombre: "Luis Mena", iniciales: "LM", telefono: "099 000 0000" }],
  observaciones: [],
};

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

function idDeSeccion(titulo: string): string {
  return titulo
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function Seccion({
  titulo,
  children,
}: {
  titulo: string;
  children: ReactNode;
}) {
  return (
    <section id={idDeSeccion(titulo)} className="flex flex-col gap-esp-4 border-b border-borde py-esp-6">
      <h2 className="font-display text-h2 font-black uppercase tracking-wide">
        {titulo}
      </h2>
      {children}
    </section>
  );
}

export default function PaginaCatalogo() {
  return (
    <main className="mx-auto flex w-full max-w-[length:var(--ancho-contenido,1200px)] flex-col gap-esp-2 px-esp-4 py-esp-5">
      <ContenedorAvisos />
      <p className="font-texto text-kicker font-semibold uppercase tracking-[0.2em] text-accion">
        Datos de ejemplo
      </p>
      <h1 className="font-display text-h1 font-black uppercase">Catálogo</h1>
      <p className="font-texto text-meta text-texto-suave">
        Personas, horas, teléfonos y pasos son inventados para ilustrar; no son
        datos del cliente. Ahora: sáb 20, 09:18.
      </p>
      <Link
        href="/revision"
        className="font-texto text-cuerpo text-accion focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
      >
        Ver capturas de los apartados
      </Link>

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
          <SelectorFechaHora
            etiqueta="Fecha y hora de vencimiento"
            name="vence"
            obligatorio
            ayuda="Hora de Ecuador"
            defaultValue="2026-12-02T10:00"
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
              lugares={LUGARES_CATALOGO}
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
              lugares={LUGARES_CATALOGO}
              errores={{
                nombre: "Pon el nombre de la tarea",
                vence: "Pon la hora de vencimiento",
                lugar: "Elige un lugar",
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
              lugares={LUGARES_CATALOGO}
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

      <Seccion titulo="Recuperar contraseña y permiso de avisos">
        <CatalogoRecuperarAvisos />
      </Seccion>

      <Seccion titulo="Tarjetas, checklist y deslizar">
        <CatalogoTareas />
      </Seccion>

      <Seccion titulo="Tablero">
        <CatalogoTablero />
      </Seccion>

      <Seccion titulo="Usuarios, estudiantes, perfil y completadas">
        <CatalogoPantallas />
      </Seccion>

      <Seccion titulo="Reasignación e historial">
        <CatalogoReasignar />
      </Seccion>
    </main>
  );
}

function CatalogoRecuperarAvisos() {
  const [correo, setCorreo] = useState("ana.torres@example.com");

  return (
    <div className="flex flex-col gap-esp-6">
      <RecuperarVista
        correo={correo}
        estado="formulario"
        cargando={false}
        onCambiar={setCorreo}
        onEnviar={() => undefined}
      />
      <RecuperarVista
        correo={correo}
        estado="formulario"
        error="No se pudo enviar el enlace. Inténtalo de nuevo."
        cargando={false}
        onCambiar={setCorreo}
        onEnviar={() => undefined}
      />
      <RecuperarVista
        correo={correo}
        estado="enviado"
        cargando={false}
        onCambiar={setCorreo}
        onEnviar={() => undefined}
      />
      <AvisoActivarAvisos estado="pedir" onActivar={() => undefined} />
      <AvisoActivarAvisos estado="activado" onActivar={() => undefined} />
      <AvisoActivarAvisos estado="bloqueado" onActivar={() => undefined} />
    </div>
  );
}

function CatalogoReasignar() {
  const [hora, setHora] = useState("2026-12-02T12:00");
  const [ids, setIds] = useState<string[]>(["ana"]);

  return (
    <div className="flex flex-col gap-esp-6">
      <HistorialEjecucion
        eventos={[
          {
            tipo: "inicio",
            persona: ANA,
            horaTexto: "09:18",
          },
          {
            tipo: "paso",
            persona: ANA,
            horaTexto: "09:31",
            detalle: "Revisar mesas",
          },
          {
            tipo: "completada",
            persona: ANA,
            horaTexto: "10:02",
          },
        ]}
      />
      <ReasignarVista
        tarea={{ ...TAREA_SALA3, estado: "vencida" }}
        opciones={OPCIONES_CATALOGO}
        seleccionados={ids}
        nuevaHora={hora}
        enviando={false}
        onCambiarHora={setHora}
        onAlternar={(id) =>
          setIds((actual) =>
            actual.includes(id)
              ? actual.filter((item) => item !== id)
              : [...actual, id],
          )
        }
        onGuardar={() => undefined}
        onCancelar={() => undefined}
      />
    </div>
  );
}

function CatalogoPantallas() {
  const [dialogo, setDialogo] = useState(false);

  return (
    <div className="flex flex-col gap-esp-8">
      <UsuariosVista
        usuarios={[
          {
            id: "super",
            nombre: "Super administrador",
            correo: "superadmin@example.com",
            telefono: "099 000 0000",
            rol: "admin",
            esSuperAdmin: true,
          },
          {
            id: "mateo",
            nombre: "Mateo Cruz",
            correo: "mateo.cruz@example.com",
            telefono: "099 000 0001",
            rol: "admin",
            esSuperAdmin: false,
          },
        ]}
        onEditar={() => undefined}
        onEliminar={() => setDialogo(true)}
        onCambiarContrasena={() => undefined}
      />
      <FormularioUsuarioVista
        modo="crear"
        valores={{
          nombre: "",
          correo: "",
          telefono: "",
          rol: "estudiante",
          contrasena: "",
          bloques: [{ dia: "2026-12-02", desde: "08:00", hasta: "18:00" }],
        }}
        errores={{}}
        accion={ACCION_CATALOGO}
      />
      <EstudiantesVista
        estudiantes={[
          {
            id: "ana",
            nombre: "Ana Torres",
            numTareas: 3,
            disponibilidadTexto: "Sáb 20 · 08:00–18:00",
          },
          {
            id: "luis",
            nombre: "Luis Mena",
            numTareas: 0,
            disponibilidadTexto: "Sáb 20 · 08:00–14:00",
          },
        ]}
      />
      <PerfilVista
        perfil={{
          id: "ana",
          nombre: "Ana Torres",
          correo: "ana.torres@example.com",
          telefono: "099 000 0002",
          rol: "estudiante",
          esSuperAdmin: false,
        }}
        accionCambiarContrasena={ACCION_CATALOGO}
      />
      <CompletadasVista
        tareas={[
          {
            ...TAREA_SALA3,
            id: "proyector-2",
            nombre: "Revisar el proyector del teatro",
            estado: "completada",
            marcas: [],
            temporizador: { palabra: "Completada", valor: "09:12", tono: "listo" },
            pasosMarcados: 3,
            pasosTotal: 3,
            completadaPor: "Ana Torres",
            completadaEn: "09:12",
          },
        ]}
      />
      <EstadoCargando forma="tablero" />
      <EstadoCargando forma="mis-tareas" />
      <EstadoCargando forma="tareas" />
      <EstadoCargando forma="usuarios" />
      <EstadoCargando forma="formulario-tarea" />
      <Boton variante="peligro" onClick={() => setDialogo(true)}>
        Abrir confirmación
      </Boton>
      <DialogoConfirmar
        abierto={dialogo}
        titulo="Eliminar usuario"
        mensaje="Vas a eliminar a esta persona. Confirma para seguir."
        textoConfirmar="Eliminar"
        variante="peligro"
        onConfirmar={() => setDialogo(false)}
        onCancelar={() => setDialogo(false)}
      />
    </div>
  );
}

function CatalogoTablero() {
  const [orden, setOrden] = useState("vencimiento");

  return (
    <TableroVista
      totales={{
        sin_asignar: 4,
        pendiente: 2,
        en_ejecucion: 3,
        vencida: 4,
        completada: 18,
        por_vencer: 1,
        total: 29,
      }}
      grupos={[
        { clave: "por_vencer", titulo: "Por vencer", tareas: [TAREA_SALA3] },
        { clave: "en_ejecucion", titulo: "En ejecución", tareas: [TAREA_SALA3] },
        { clave: "pendiente", titulo: "Pendiente", tareas: [] },
        { clave: "vencida", titulo: "Vencida", tareas: [] },
        { clave: "sin_asignar", titulo: "Sin asignar", tareas: [] },
        { clave: "completada", titulo: "Completada", tareas: [] },
      ]}
      orden={orden}
      onCambiar={(cambio) => setOrden(cambio.orden)}
    />
  );
}

function CatalogoTareas() {
  const [obs, setObs] = useState("");
  const [pasos, setPasos] = useState(() =>
    PASOS_SALA3.map((paso) => ({ ...paso })),
  );

  function alternarPaso(id: string, marcado: boolean) {
    setPasos((actual) =>
      actual.map((paso) =>
        paso.id === id
          ? {
              ...paso,
              marcado,
              marcadoPor: marcado ? "Ana Torres" : undefined,
              marcadoEn: marcado ? "09:31" : undefined,
            }
          : paso,
      ),
    );
  }

  const detalle: TareaDetalle = { ...DETALLE_SALA3, pasos };

  return (
    <div className="flex flex-col gap-esp-6">
      <MisTareasVista
        senal={TAREA_SALA3}
        secciones={[
          {
            clave: "pendiente",
            titulo: "Pendientes",
            tareas: [
              {
                ...TAREA_SALA3,
                id: "check-in",
                nombre: "Armar mesas de check-in",
                estado: "pendiente",
                marcas: [],
                temporizador: { palabra: "Faltan", valor: "2 h 42 min", tono: "normal" },
                pasosMarcados: 0,
                pasosTotal: 4,
              },
            ],
          },
        ]}
        completadas={[
          {
            ...TAREA_SALA3,
            id: "proyector",
            nombre: "Revisar el proyector del teatro",
            estado: "completada",
            marcas: [],
            temporizador: { palabra: "Completada", valor: "09:12", tono: "listo" },
            pasosMarcados: 3,
            pasosTotal: 3,
            completadaPor: "Ana Torres",
            completadaEn: "09:12",
          },
        ]}
      />
      <div className="grid gap-esp-4 md:grid-cols-2">
        <TarjetaTarea tarea={{ ...TAREA_SALA3, estado: "sin_asignar", marcas: [], responsables: [] }} />
        <TarjetaTarea
          tarea={{
            ...TAREA_SALA3,
            estado: "vencida",
            marcas: ["urgente"],
            temporizador: { palabra: "Venció hace", valor: "12 min", tono: "error" },
          }}
        />
        <TarjetaTarea
          tarea={{
            ...TAREA_SALA3,
            estado: "pendiente",
            marcas: ["urgente"],
            temporizador: { palabra: "Faltan", valor: "2 h 12 min", tono: "normal" },
          }}
        />
        <TarjetaTarea
          tarea={{
            ...TAREA_SALA3,
            marcas: ["en_edicion"],
            editandoPor: "Mateo Cruz",
          }}
        />
        <TarjetaTarea
          tarea={{
            ...TAREA_SALA3,
            estado: "completada",
            marcas: ["fuera_de_hora"],
            temporizador: { palabra: "Completada", valor: "10:18", tono: "listo" },
            completadaPor: "Luis Mena",
            completadaEn: "10:18",
          }}
        />
      </div>
      <div>
        {pasos.map((paso) => (
          <ItemChecklist
            key={paso.id}
            paso={paso}
            onAlternar={alternarPaso}
          />
        ))}
        <ItemChecklist
          paso={PASOS_SALA3[3]}
          sinConexion
          onAlternar={() => undefined}
        />
      </div>
      <DeslizarParaCompletar
        bloqueado
        motivo="Faltan 2 pasos"
        onCompletar={() => undefined}
      />
      <DeslizarParaCompletar bloqueado={false} onCompletar={() => undefined} />
      <DetalleTareaVista
        tarea={detalle}
        sinConexion={false}
        observacion={obs}
        onAlternarPaso={alternarPaso}
        onCambiarObservacion={setObs}
        onCompletar={() => undefined}
      />
    </div>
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
