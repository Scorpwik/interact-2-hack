# 12 · Componentes del tablero de cumplimiento

**Paso:** P10 · **Rama:** `feat/ui-tablero` · **Dueño:** Raymond Portilla · **Estado:** lista

## 1. Objetivo

Totales, indicador circular, grupos, filtros y vista del tablero, presentacionales.

## 2. Requisitos que cubre

| Requisito | Fuente | Cómo se cumple |
| --- | --- | --- |
| Totales por estado y por vencer | R33 · DESIGN.md §5.9 | `TotalesPorEstado` |
| Indicador de cumplimiento | DESIGN.md §5.9 | Cifra lima; círculo con `--radio-circulo` |
| Grupos R31 | R31 · D-17 | `GrupoTareas` en el orden que llega por props |
| Filtros | R32 | `PanelFiltros` con `aria-pressed` |

## 3. Fuera de alcance

Datos reales (P11). Órdenes extra (P20, P27).

## 4. Diseño técnico

Props de `01-contratos-ui.md`. Vacío: «Todavía no hay tareas. Crear la primera». Sin resultados: «No hay tareas por vencer.» Cargando: bloques estáticos, sin brillo.

## 5. Casos y bordes

- `total === 0`: estado vacío.
- `porVencer` y grupos vacíos: sin resultados.
- `cargando`: no muestra cifras.

## 6. Supuestos y preguntas

- [SUPUESTO] `TableroVista` acepta `cargando?: boolean` para el estado de carga.

## 7. Cómo se verifica

- `/catalogo` en 360, 768 y 1280 px. lint, typecheck, build.
