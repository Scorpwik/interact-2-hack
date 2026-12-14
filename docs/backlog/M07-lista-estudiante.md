# M07 · Lista de tareas del estudiante

## Historia

Como estudiante, quiero ver en el celular lo que me toca y lo urgente, con lo que ya terminé en otro apartado, para no buscar entre tareas de otras personas.

## Reglas

R34, R35, D-S-10. El orden por cercanía al vencimiento es [SUPUESTO S-47].

## Criterios

### Solo las suyas y las urgentes

**DADO** un estudiante con tareas asignadas y otras que no son suyas  
**CUANDO** abre «Mis tareas»  
**ENTONCES** ve las suyas y las urgentes, y ninguna más (R35, D-S-10).

### Lo que vence primero

**DADO** esa lista  
**CUANDO** se ordena  
**ENTONCES** va por cercanía al vencimiento (R35, S-47).

### Completadas aparte

**DADO** tareas que esa persona ya completó  
**CUANDO** abre el apartado de completadas  
**ENTONCES** las ve ahí, no mezcladas con las abiertas (R34, D-S-34).

## Dónde está

Specs `11-ejecucion.md` y `14-ui-pantallas.md`. Pull requests [#10](https://github.com/Scorpwik/interact-2-hack/pull/10) y [#17](https://github.com/Scorpwik/interact-2-hack/pull/17).

## Notas

**14 de diciembre de 2026 (dueño):** las abiertas de «Mis tareas» se agruparon en secciones **Vencidas**, **Por vencer** (≤ 60 min) y **Pendientes**, con total en el H2, secciones vacías ocultas, urgentes primero dentro de cada una, y recálculo en vivo. La tarjeta lleva franja y borde por plazo (rojo / ámbar / morado profundo). Ver DESIGN.md §5.2, §5.3 y §5.3.1.
