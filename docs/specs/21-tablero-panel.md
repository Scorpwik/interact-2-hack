# 21 · Tablero completo y panel de estudiantes

**Paso:** P20 · **Rama:** `feat/tablero-filtros-panel` · **Dueño:** Joshua Lozada · **Estado:** lista

## 1. Objetivo

Completar los órdenes y el filtro del tablero, el detalle del administrador (con historial y ejecución si es responsable) y el orden del panel de estudiantes.

## 2. Requisitos que cubre

| Requisito | Fuente | Cómo se cumple |
| --- | --- | --- |
| Órdenes y filtro | PRD R32, M11 | `PanelFiltros` vía URL `orden` y `porVencer` |
| Quién y cuándo | PRD R23, M9 | Detalle `/tablero/[id]` + `HistorialEjecucion` |
| Panel | PRD R36, M13 | `/estudiantes` con `numTareas` 0 primero |
| Admin responsable | PRD R8, D-S-07 | Mismas acciones de `lib/ejecucion` |

## 3. Fuera de alcance

Ordenar por lugar (CO2). Horas que le quedan (SH5). Historial de completadas del estudiante (SH6).

## 4. Diseño técnico

`OrdenTablero`: `vencimiento` | `reciente` | `estado`.

Los tres órdenes mantienen los grupos de R31. Dentro de cada grupo: `vencimiento` por hora más cercana, `reciente` de más nueva a más vieja, `estado` el mismo agrupado con cercanía interna [SUPUESTO S-46].

`app/(admin)/tablero/[id]`: `obtenerDetalleTarea` + eventos desde `tareas_vista` y `pasos`. Si el administrador está en `responsables`, `soloLectura` es falso.

## 5. Casos y bordes

| Entrada | Resultado |
| --- | --- |
| `?orden=estado` | Seis grupos de R31 |
| `?orden=reciente` | Grupos de R31; dentro, de más nueva a más vieja |
| `?porVencer=1` | Solo marcas por vencer |
| Admin no responsable | Detalle en solo lectura |
| Admin responsable | Puede marcar y completar |
| Panel | Quienes tienen 0 tareas van primero |

## 6. Supuestos y preguntas

- [SUPUESTO R36] El panel ordena primero a quienes no tienen tareas abiertas, luego por nombre.
- [SUPUESTO S-46] Los tres órdenes conservan los grupos de R31.

## 7. Cómo se verifica

Tablero en 390 y 1280 px: los tres órdenes y el filtro. Abrir una en ejecución y ver quién inició. Estudiantes sin tareas arriba. lint, typecheck, test, build.

## Tabla de archivos

| Archivo | Papel |
| --- | --- |
| `lib/ejecucion` | Lo nombra esta spec |
| `app/(admin)/tablero/[id]` | Lo nombra esta spec |

## Resultados

El paso está en `main` (`docs/plan/estado.md`). Pull request [#25](https://github.com/Scorpwik/interact-2-hack/pull/25). Lo que se comprobó entonces está en la sección 7.

## Pendientes

Ningún pendiente propio de esta spec. Los atajos del repo están en [`docs/deuda-tecnica.md`](../deuda-tecnica.md).

