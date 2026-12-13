# 26 · Could

**Paso:** P27 (CO2) · **Rama:** `feat/orden-lugar` · **Dueño:** Joshua Lozada · **Estado:** lista

## CO2 · Ordenar el tablero por lugar

### 1. Objetivo

El administrador puede ordenar o agrupar el tablero por lugar (aula).

### 2. Requisitos que cubre

| Requisito | Fuente | Cómo se cumple |
| --- | --- | --- |
| Por lugar | PRD R32, CO2 | `orden=lugar` agrupa por `lugar` y ordena alfabéticamente |

### 3. Fuera de alcance

CO1 (porcentaje de pasos, P28).

### 4. Diseño técnico

`OrdenTablero` incluye `lugar`. `agrupar` con ese orden arma un grupo por cada lugar distinto, título = el lugar, tareas por cercanía al vencimiento dentro del grupo. El panel muestra «Por lugar».

### 5. Casos y bordes

Dos tareas en «Sala 3» y una en «Teatro» → dos grupos, Teatro y Sala 3 en orden alfabético.

### 6. Supuestos

- [SUPUESTO S-46] Agrupar por lugar (no una lista plana).

### 7. Cómo se verifica

Tablero → Por lugar. lint, typecheck, test, build.

## Tabla de archivos

| Archivo | Papel |
| --- | --- |
| — | Esta spec no nombra una ruta de código. El detalle está en la sección 4. |

## Resultados

El paso está en `main` (`docs/plan/estado.md`). Pull request [#33](https://github.com/Scorpwik/interact-2-hack/pull/33). Lo que se comprobó entonces está en la sección 7.

## Pendientes

CO1 (porcentaje además de «3 de 5») no se construyó. CO2 sí. Ver [`docs/deuda-tecnica.md`](../deuda-tecnica.md).

