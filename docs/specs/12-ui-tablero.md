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

## 8. Pantallas

Wireframe: `docs/specs/12-ui-tablero/wireframes/index.html`.

Capturas de «Tablero» en `/catalogo`: `docs/specs/12-ui-tablero/capturas/390.png` y `1280.png`. La ruta real `/tablero` usa esta vista y pide sesión.

Comparación: el wireframe pone totales, un filtro y dos grupos. En el marco de 390 px van en columna. En el de 1280 px los dos grupos van lado a lado. La captura de `/catalogo` en 1280 px muestra el total («18 de 29»), el orden y el grupo «Por vencer» con su tarjeta, el nombre del estado en texto (R30) y el color del token. En esa captura la tarjeta ocupa la columna izquierda: el catálogo no parte el primer grupo en dos columnas dentro del alto de la foto. El wireframe no usa el color de cada estado.

## Tabla de archivos

| Archivo | Papel |
| --- | --- |
| — | Esta spec no nombra una ruta de código. El detalle está en la sección 4. |

## Resultados

El paso está en `main` (`docs/plan/estado.md`). Pull request [#21](https://github.com/Scorpwik/interact-2-hack/pull/21). Lo que se comprobó entonces está en la sección 7.

## Pendientes

Ningún pendiente propio de esta spec. Los atajos del repo están en [`docs/deuda-tecnica.md`](../deuda-tecnica.md).

