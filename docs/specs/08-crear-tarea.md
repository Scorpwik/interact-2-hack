# 08 · Crear tareas y asignar responsables

**Paso:** P7 · **Rama:** `feat/tareas-crear` · **Dueño:** Joshua Lozada · **Estado:** lista

## 1. Objetivo

El administrador crea una tarea con los datos de R7 y, si quiere, asigna responsables. Sin responsables, la tarea queda «Sin asignar». Un estudiante no puede crear tareas.

## 2. Requisitos que cubre

| Requisito | Fuente | Cómo se cumple |
| --- | --- | --- |
| Nombre, vencimiento, lugar y al menos un paso; descripción opcional | PRD R7 | Esquema zod y campos de `FormularioTareaVista` |
| Cero, uno o varios responsables | PRD R7, R8, M5 | `responsables` opcional; cero filas → estado Sin asignar (R11) |
| Horas de Ecuador | PRD R10, S-21 | `datetime-local` interpretado como `America/Guayaquil` (UTC−5) |
| Insignia de estado en la lista | PRD R11 | `lib/estados.ts` sobre filas de `tareas_vista` |
| Disponibilidad visible al asignar | PRD R28 | El selector recibe `disponible` y `disponibilidadTexto` del día; no se puede pulsar a quien no está disponible (componente de P6) |
| Solo administradores crean | PRD R2 | `requiereAdmin()` en las rutas; la acción rechaza otro perfil |
| Aviso al guardar | PRD R37, D-13 | `avisar()` con «Tarea guardada.» o el error; errores por campo en el formulario |
| Errores por campo | DESIGN.md D-13 | Props `errores` de `FormularioTareaVista` |

## 3. Fuera de alcance

Editar, eliminar y bloqueo «en edición» (P15). Validar en el servidor que la hora de vencimiento cae en el horario del responsable (P17). Asignar a todos los estudiantes al marcar urgente (P17). Ejecutar la tarea (P9). Tablero (P11).

## 4. Diseño técnico

Archivos de este paso: `docs/specs/08-crear-tarea.md`, `lib/tareas/**`, `app/(admin)/tareas/**`.

| Archivo | Rol |
| --- | --- |
| `lib/tareas/validacion.ts` | Lee `FormData`, esquema zod (R7), convierte `vence` a `timestamptz` |
| `lib/tareas/consultas.ts` | Lista `tareas_vista` + responsables; opciones de estudiantes con disponibilidad del día |
| `app/(admin)/tareas/nueva/actions.ts` | `crearTarea`: inserta tarea, pasos y responsables; si un insert falla, borra la tarea (los pasos caen en cascada) |
| `app/(admin)/tareas/nueva/page.tsx` | `FormularioTareaVista` en modo crear |
| `app/(admin)/tareas/page.tsx` | Lista nombre + `Insignia` (P8 aún no está en `main`; no se usa `TarjetaTarea`) |
| `app/(admin)/tareas/layout.tsx` | `MarcoApp` + `ContenedorAvisos` |

`TarjetaTarea` es de P8 y no está en `main`. La lista usa `Insignia` de P2.

Esta rama no agrega migraciones (no están en las carpetas del paso). La atomicidad es insertar y, si falla el resto, borrar la tarea.

El flag `urgente` se guarda si el formulario lo manda. No se insertan todos los estudiantes como responsables (P17).

Rutas: `GET /tareas`, `GET /tareas/nueva`. El proxy de P5 ya manda a un estudiante fuera de `/tareas`.

### Validación (entrada del formulario)

`name` de los campos: `nombre`, `descripcion`, `vence` (`datetime-local`), `lugar`, `pasos` (varios), `responsables` (ids, los agrega la vista), `urgente` (`on` o vacío).

| Campo | Regla | Mensaje |
| --- | --- | --- |
| nombre | no vacío | Escribe el nombre. |
| vence | `YYYY-MM-DDTHH:mm` válido | Escribe la fecha y hora de vencimiento. |
| lugar | no vacío | Escribe el lugar o aula. |
| pasos | al menos uno con texto | Deja al menos un paso. / Escribe el texto de cada paso. |
| descripcion | opcional | — |
| responsables | lista de uuid, puede ir vacía | — |

`vence` se guarda como `timestamptz` interpretando la cadena como hora de Ecuador (UTC−5 todo el año, S-21).

### Consultas

Columnas explícitas, sin `select('*')`. Lista: `tareas_vista` (id, nombre, lugar, vence_en, urgente, editando_desde, completada_en, pasos_marcados, pasos_total, responsables_total, iniciada_por_nombre, completada_por_nombre) y `responsables` + `perfiles` (id, nombre, telefono) de esas tareas. El estado y las marcas salen de `calcularEstado` / `calcularMarcas` / `temporizador`, no del texto de la vista.

Opciones del selector: perfiles con `rol = estudiante`, ordenados por nombre. `disponible` y `disponibilidadTexto` se calculan con `disponibilidades` del **día de hoy** en Ecuador (el formulario no avisa un cambio de fecha a la página).

## 5. Casos y bordes

| Entrada | Resultado |
| --- | --- |
| Nombre, vencimiento, lugar y un paso, sin responsables | Tarea creada. Estado Sin asignar. Aviso «Tarea guardada.» |
| Igual, con uno o más estudiantes | Tarea Pendiente (si la hora no ha llegado). |
| Sin nombre, sin hora o sin pasos con texto | No inserta. Error en cada campo faltante. |
| Descripción vacía | Se guarda `null`. |
| Estudiante llama `crearTarea` | `{ ok: false, error: "No puedes crear tareas." }` |
| Estudiante abre `/tareas` | Proxy y `requiereAdmin()` lo mandan a `/mis-tareas` |
| Persona no disponible | El selector de P6 la deja deshabilitada. El servidor de P7 no vuelve a comprobar R28 (P17) |
| Urgente marcada | Se guarda `urgente = true`. No se asigna a todos (P17) |

## 6. Supuestos y preguntas

- [SUPUESTO R28, S-45] En P7 el selector usa la disponibilidad del día de hoy en Ecuador, no la del `vence` que aún se está escribiendo. La regla «la hora de vencimiento cae dentro del horario» se aplica en el servidor en P17.
- [SUPUESTO R8] El selector lista estudiantes, no administradores. Que un administrador sea responsable y ejecute es P20.
- [SUPUESTO R27] Guardar el booleano `urgente` no asigna a todos; eso es P17.
- [SUPUESTO R10] Ecuador continental no usa horario de verano; `YYYY-MM-DDTHH:mm` se serializa con offset `−05:00`.
- [SUPUESTO] Sin `TarjetaTarea` (P8), la lista muestra nombre, insignia de estado e insignias de marcas.
- Pregunta para el equipo: ninguna bloqueante. P2 pidió montar `ContenedorAvisos` en `app/layout.tsx`; este paso lo monta en el layout de `/tareas` para no tocar un archivo compartido fuera del paso.

## 7. Cómo se verifica

- Administrador: crear con todos los datos → aparece en `/tareas` con insignia Pendiente o Sin asignar.
- Administrador: enviar sin pasos, sin hora o sin nombre → error bajo cada campo; no hay fila nueva.
- Administrador: sin responsables → insignia «Sin asignar».
- Estudiante: `/tareas` redirige; la acción responde «No puedes crear tareas.»
- `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`.

## Tabla de archivos

| Archivo | Papel |
| --- | --- |
| `lib/estados.ts` | Lo nombra esta spec |
| `lib/tareas/**` | Lo nombra esta spec |
| `app/(admin)/tareas/**` | Lo nombra esta spec |
| `lib/tareas/validacion.ts` | Lo nombra esta spec |
| `lib/tareas/consultas.ts` | Lo nombra esta spec |
| `app/(admin)/tareas/nueva/actions.ts` | Lo nombra esta spec |
| `app/(admin)/tareas/nueva/page.tsx` | Lo nombra esta spec |
| `app/(admin)/tareas/page.tsx` | Lo nombra esta spec |
| `app/(admin)/tareas/layout.tsx` | Lo nombra esta spec |
| `app/layout.tsx` | Lo nombra esta spec |

## Resultados

El paso está en `main` (`docs/plan/estado.md`). Pull request [#16](https://github.com/Scorpwik/interact-2-hack/pull/16). Lo que se comprobó entonces está en la sección 7.

## Pendientes

Ningún pendiente propio de esta spec. Los atajos del repo están en [`docs/deuda-tecnica.md`](../deuda-tecnica.md).

