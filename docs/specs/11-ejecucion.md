# 11 · Ejecución de tareas por el estudiante

**Paso:** P9 · **Rama:** `feat/ejecucion` · **Dueño:** Joshua Lozada · **Estado:** lista

## 1. Objetivo

El estudiante ve sus tareas y las urgentes, marca y desmarca pasos en cualquier orden, escribe observaciones y completa deslizando (o el control equivalente) cuando todo está listo. Las escrituras van por RPC, no por la tabla.

## 2. Requisitos que cubre

| Requisito | Fuente | Cómo se cumple |
| --- | --- | --- |
| Pasos en cualquier orden | PRD R9 | `marcar_paso` no exige un orden |
| Completar: todos los pasos, observación y confirmación | PRD R16, S-40 | `completar_tarea` exige pasos marcados y texto no vacío |
| Desmarcar si no está completada | PRD R18 | `marcar_paso(..., false)` limpia el paso |
| Sin conexión no se marca ni completa | PRD R19, D-11 | Cliente con `useEnLinea()` bloquea; el servidor no es el canal sin red |
| Observaciones con autor | PRD R20 | `escribir_observacion` y la observación de completar |
| Quién marcó, inició y completó | PRD R23 | `marcado_por/en`, `iniciada_por/en` al primer paso, `completada_por/en` |
| Lista del estudiante y completadas al final | PRD R35, R34, S-47 | `/mis-tareas` y `/completadas`; orden por `vence_en` |
| Avisos | PRD R37, D-13 | «Paso guardado.» / «Tarea completada.» / error en español |
| Deslizador dice qué falta | D-12 | `motivoBloqueo` en el detalle |

## 3. Fuera de alcance

Una tarea abierta a la vez (R17, S-41) y terminar una vencida con presencia (R24, S-38, S-43): **P18**. TODO en esta spec, no en el código.

`MisTareasVista`, `DetalleTareaVista`, `TarjetaSenal`, `ItemChecklist` y `DeslizarParaCompletar` son de P8 y **no están en `main`**. Este paso no mergea esa rama. Las páginas usan `Insignia`, `Casilla`, `AreaTexto` y `Boton` ya en `main`.

## 4. Diseño técnico

| Archivo | Rol |
| --- | --- |
| `supabase/migrations/<fecha>_ejecucion.sql` | RPC `marcar_paso`, `escribir_observacion`, `completar_tarea` |
| `lib/ejecucion/consultas.ts` | Lista y detalle desde `tareas_vista` |
| `lib/ejecucion/acciones.ts` | Acciones de servidor |
| `app/(estudiante)/mis-tareas/` | Lista |
| `app/(estudiante)/tarea/[id]/` | Detalle |
| `app/(estudiante)/completadas/` | Completadas del estudiante |

### RPC (`SECURITY DEFINER`, `search_path` vacío)

Todas leen `auth.uid()`, bloquean la fila de `tareas` con `for update` y comprueban que esa persona es responsable. Ver una urgente no basta para marcarla (R27 se materializa en P17 al asignar a todos).

| Función | Efecto | Errores |
| --- | --- | --- |
| `marcar_paso(p_paso uuid, p_marcado boolean)` | Actualiza el paso. Si es el primer paso marcado de la tarea, llena `iniciada_*`. Desmarcar pone nulos en el paso | «Solo un responsable puede marcar pasos.» · «No se puede marcar un paso de una tarea completada.» · «Ese paso no existe.» |
| `escribir_observacion(p_tarea uuid, p_texto text)` | Inserta en `observaciones` | «La observación no puede estar vacía.» · «Solo un responsable puede escribir observaciones.» · «La tarea ya está completada.» |
| `completar_tarea(p_tarea uuid, p_observacion text)` | Inserta la observación, pone `completada_*` y `fuera_de_hora` si `now() >= vence_en` | «Marca todos los pasos antes de completar.» · «Escribe una observación para completar.» · «La tarea ya está completada.» · «Solo un responsable puede completar la tarea.» |

`grant execute` a `authenticated`. `revoke` de `public`.

El primer paso marcado registra quién inició (R11, R23). Desmarcar el último no borra `iniciada_*` (el PRD no lo pide).

TODO P18 (R17): en `marcar_paso`, si el usuario tiene otra tarea en ejecución (no vencida) con un paso marcado por él, rechazar. TODO P18 (R24): `completar_tarea` de una vencida solo si hay presencia continua.

### Acciones

Devuelven `ResultadoAccion`. Mapean el mensaje de Postgres al aviso. No lanzan al cliente.

### Lista

Tareas visibles (RLS: responsable o urgente), no completadas, orden `vence_en` ascendente. Completadas aparte, las más recientes primero (S-47: cercanía al vencimiento en las abiertas).

Tarjeta señal: la primera con marca `por_vencer` o estado `en_ejecucion`, una sola (D-08). Sin `TarjetaSenal` de P8 se resalta con borde de acción.

## 5. Casos y bordes

| Entrada | Resultado |
| --- | --- |
| Marcar un paso siendo responsable | Paso con autor y hora. Aviso «Paso guardado.» |
| Desmarcar | Paso vacío. Si era el último, la vista vuelve a Pendiente o sigue Vencida |
| Marcar sin ser responsable | Error de la RPC |
| Completar con un paso libre | «Marca todos los pasos antes de completar.» |
| Completar sin observación | «Escribe una observación para completar.» |
| Completar en hora | Completada, `fuera_de_hora` falso |
| Completar después de `vence_en` | Completada con `fuera_de_hora` (P18 limitará esto a quien está dentro) |
| Sin conexión | Banda y controles bloqueados (R19) |

## 6. Supuestos y preguntas

- [SUPUESTO S-40] Completar exige el texto de esa acción; no reutiliza en silencio una observación anterior.
- [SUPUESTO S-47] Abiertas por `vence_en` ascendente; completadas por `completada_en` descendente.
- [SUPUESTO] P8 no está en `main`; la interfaz de este paso usa componentes ya mergeados.
- TODO P18 · R17 una tarea abierta a la vez.
- TODO P18 · R24 terminar una vencida solo con presencia.
- Pregunta para el equipo: ninguna bloqueante.

## 7. Cómo se verifica

- Estudiante responsable: marcar y desmarcar en cualquier orden.
- Completar sin observación: rechazado.
- Completar con todo listo: Completada y aparece en `/completadas`.
- Sin conexión en las herramientas del navegador: no se marca.
- `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`.

## Tabla de archivos

| Archivo | Papel |
| --- | --- |
| `supabase/migrations/<fecha>_ejecucion.sql` | Lo nombra esta spec |
| `lib/ejecucion/consultas.ts` | Lo nombra esta spec |
| `lib/ejecucion/acciones.ts` | Lo nombra esta spec |
| `app/(estudiante)/mis-tareas/` | Lo nombra esta spec |
| `app/(estudiante)/tarea/[id]/` | Lo nombra esta spec |
| `app/(estudiante)/completadas/` | Lo nombra esta spec |

## Resultados

El paso está en `main` (`docs/plan/estado.md`). Pull request [#17](https://github.com/Scorpwik/interact-2-hack/pull/17). Lo que se comprobó entonces está en la sección 7.

## Pendientes

Ningún pendiente propio de esta spec. Los atajos del repo están en [`docs/deuda-tecnica.md`](../deuda-tecnica.md).

