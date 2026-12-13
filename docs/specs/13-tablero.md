# 13 · Tablero de cumplimiento con datos reales

**Paso:** P11 · **Rama:** `feat/tablero` · **Dueño:** Joshua Lozada · **Estado:** lista

## 1. Objetivo

El administrador ve todas las tareas agrupadas por R31, con totales (R33), filtro «Por vencer» y orden por cercanía al vencimiento. El temporizador se actualiza cada minuto sin recargar.

## 2. Requisitos que cubre

| Requisito | Fuente | Cómo se cumple |
| --- | --- | --- |
| Tablero principal | PRD R30, M11 | `/tablero` lista cada tarea con estado, temporizador, lugar, responsables, «n de m» y marcas |
| Grupos y una sola vez | PRD R31 | `agrupar()`: Pendientes, Vencidas, Por vencer, En ejecución, Sin asignar, Terminadas. Por vencer no se duplica |
| Totales | PRD R33 | `contarTotales()` por estado + `por_vencer` y `total` |
| Filtro y orden | PRD R32, N-07, N-08 | `?porVencer=1&orden=vencimiento`. Órdenes `reciente` y `estado` quedan para P20 |
| Temporizador al minuto | PRD R15 | Cliente recalcula con `lib/estados.ts` cada 60 s |
| Insignia no solo color | S-31, D-01 | `Insignia` de P2 |

## 3. Fuera de alcance

Órdenes «reciente» y «estado» y panel de filtros visual de P10 (P20). `TableroVista` es de P10 y no está en `main`. Tiempo real (P19). Orden por lugar (P27).

## 4. Diseño técnico

| Archivo | Rol |
| --- | --- |
| `lib/tablero/agrupar.ts` | `grupoDe`, `ordenar`, `agrupar`, `contarTotales` |
| `lib/__tests__/tablero.test.ts` | Casos de R31 y R33 |
| `lib/tablero/consultas.ts` | Lee `tareas_vista` y responsables |
| `app/(admin)/tablero/page.tsx` | Server; pasa datos al cliente |
| `app/(admin)/tablero/tablero-cliente.tsx` | Filtro, orden, tick de 1 min |

Tipo interno `TareaTablero = TareaTarjeta & { venceEnIso: string }` (no se toca `lib/tipos.ts`).

`grupoDe`: si `estado === completada` → Terminadas; si `marcas` incluye `por_vencer` → Por vencer; si no, el estado.

Dentro de cada grupo: urgentes primero (R27), luego cercanía a `vence_en` (o más reciente si `orden=reciente`).

Totales por **estado** (R11), no por grupo: una pendiente por vencer suma en `pendiente` y en `por_vencer`.

## 5. Casos y bordes

| Entrada | Grupo |
| --- | --- |
| Pendiente, faltan 30 min | Por vencer |
| Pendiente, faltan 2 h | Pendientes |
| En ejecución, faltan 10 min | Por vencer |
| Vencida | Vencidas |
| Sin asignar, faltan 90 min | Sin asignar |
| Completada | Terminadas |
| Filtro por vencer | Solo las que tienen la marca |

## 6. Supuestos y preguntas

- [SUPUESTO R32] En P11 el orden por URL admite `vencimiento` (defecto) y `reciente`; `estado` es P20.
- [SUPUESTO] P10 no está en `main`; el tablero usa `Insignia` y listas.
- Pregunta para el equipo: ninguna.

## 7. Cómo se verifica

- Datos con los cinco estados y una tarea a menos de 60 min: esa va a Por vencer, no a Pendientes.
- Totales: completadas / total y cuentas por estado.
- `?porVencer=1` oculta el resto.
- Vitest de agrupación. `npm run lint`, `typecheck`, `test`, `build`.

## Tabla de archivos

| Archivo | Papel |
| --- | --- |
| `lib/estados.ts` | Lo nombra esta spec |
| `lib/tablero/agrupar.ts` | Lo nombra esta spec |
| `lib/__tests__/tablero.test.ts` | Lo nombra esta spec |
| `lib/tablero/consultas.ts` | Lo nombra esta spec |
| `app/(admin)/tablero/page.tsx` | Lo nombra esta spec |
| `app/(admin)/tablero/tablero-cliente.tsx` | Lo nombra esta spec |
| `lib/tipos.ts` | Lo nombra esta spec |

## Resultados

El paso está en `main` (`docs/plan/estado.md`). Pull request [#18](https://github.com/Scorpwik/interact-2-hack/pull/18). Lo que se comprobó entonces está en la sección 7.

## Pendientes

Ningún pendiente propio de esta spec. Los atajos del repo están en [`docs/deuda-tecnica.md`](../deuda-tecnica.md).

