# 18 · Disponibilidad, urgentes y reasignación

**Paso:** P17 · **Rama:** `feat/asignacion-urgentes` · **Dueño:** Joshua Lozada · **Estado:** lista

## 1. Objetivo

Validar en el servidor que un responsable está disponible a la hora de vencimiento, asignar a todos los estudiantes las tareas urgentes y reasignar las vencidas con una hora nueva.

## 2. Requisitos que cubre

| Requisito | Fuente | Cómo se cumple |
| --- | --- | --- |
| No asignar a quien no está disponible | PRD R28, S-45, M5 | `estaDisponible` + `asegurarDisponibles` en crear, editar y reasignar |
| Urgente a todos | PRD R27, S-05, M12 | `asignar_todos_estudiantes` suma estudiantes sin duplicar; no exige disponibilidad |
| Reasignar vencida | PRD R25, M10 | `reasignar_tarea` exige `vence_en` futura; conserva pasos; recalcula estado vía `tareas_vista` |
| Avisos | PRD R37 | Confirmación o error en cada acción |

## 3. Fuera de alcance

Aviso «por vencer» en tiempo real (P19). Filtros del tablero (P20). Enlaces desde el tablero hacia reasignar (P20). `app/(admin)/tareas/nueva/actions.ts` solo reexporta `crearTarea` de `lib/tareas` para no duplicar la validación.

## 4. Diseño técnico

| Archivo | Rol |
| --- | --- |
| `lib/asignacion/disponibilidad.ts` | `estaDisponible(bloques, venceEn)` en `America/Guayaquil` |
| `lib/asignacion/servidor.ts` | Carga bloques, `asegurarDisponibles`, llama RPC de urgentes |
| `lib/asignacion/acciones.ts` | `reasignarTarea` |
| `lib/tareas/acciones.ts` | `crearTarea` con R28 y R27 |
| `lib/tareas/edicion.ts` | Misma validación al editar y al agregar responsables |
| `supabase/migrations/20261130180000_asignacion.sql` | `asignar_todos_estudiantes`, `reasignar_tarea` |
| `app/(admin)/tareas/[id]/reasignar/**` | `ReasignarVista` |

Disponible: la fecha de `venceEn` en Ecuador coincide con `dia` y la hora `HH:mm` cae en `[desde, hasta]` inclusive. [SUPUESTO S-45] Los bloques no cruzan medianoche.

Urgente: se insertan todos los perfiles `estudiante` como responsables, además de los que ya tenía la tarea. No se valida R28.

Reasignar: solo si el estado es `vencida`; `nuevaHora` obligatoria y posterior a ahora; se pueden cambiar responsables; los pasos no se tocan.

## 5. Casos y bordes

| Entrada | Resultado |
| --- | --- |
| Vence 10:00 con bloque 08:00–14:00 ese día | Disponible |
| Vence 15:00 con el mismo bloque | «No se puede asignar a quien no está disponible.» |
| Vence en el borde 08:00 o 14:00 | Disponible |
| Tarea urgente | Se asigna a todos los estudiantes aunque no estén disponibles |
| Reasignar una pendiente | «Solo se reasignan las tareas vencidas.» |
| Nueva hora vacía o pasada | Error en `nuevaHora` |
| Reasignar vencida con hora futura | Tarea pendiente o sin asignar según responsables; pasos marcados iguales |

## 6. Supuestos y preguntas

- [SUPUESTO S-45] «Dentro de su horario» es inclusivo en ambos extremos.
- [SUPUESTO S-05] Marcar urgente en crear o editar es lo que dispara la asignación a todos.

## 7. Cómo se verifica

- Pruebas de `estaDisponible` en Vitest.
- Crear una tarea no urgente con un estudiante fuera de horario: error.
- Crear o editar con urgente: todos los estudiantes aparecen como responsables.
- Reasignar una vencida en `/tareas/[id]/reasignar` con hora nueva: estado recalculado, pasos iguales.
- lint, typecheck, test, build.

## Tabla de archivos

| Archivo | Papel |
| --- | --- |
| `app/(admin)/tareas/nueva/actions.ts` | Lo nombra esta spec |
| `lib/tareas` | Lo nombra esta spec |
| `lib/asignacion/disponibilidad.ts` | Lo nombra esta spec |
| `lib/asignacion/servidor.ts` | Lo nombra esta spec |
| `lib/asignacion/acciones.ts` | Lo nombra esta spec |
| `lib/tareas/acciones.ts` | Lo nombra esta spec |
| `lib/tareas/edicion.ts` | Lo nombra esta spec |
| `supabase/migrations/20261130180000_asignacion.sql` | Lo nombra esta spec |
| `app/(admin)/tareas/[id]/reasignar/**` | Lo nombra esta spec |

## Resultados

El paso está en `main` (`docs/plan/estado.md`). Pull request [#23](https://github.com/Scorpwik/interact-2-hack/pull/23). Lo que se comprobó entonces está en la sección 7.

## Pendientes

Ningún pendiente propio de esta spec. Los atajos del repo están en [`docs/deuda-tecnica.md`](../deuda-tecnica.md).

