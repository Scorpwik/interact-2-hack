# M12 · Marcar una tarea como urgente

## Historia

Como administrador, quiero marcar una tarea como urgente para que les llegue a todos los estudiantes y la vean primero.

## Reglas

R27, D-S-05, D-S-10. Quién pone la marca es [SUPUESTO S-05]: la pone el administrador. Llega también a quien no está disponible ese día (R28: las urgentes son la excepción).

## Criterios

### A todos

**DADO** una tarea, con o sin responsables previos  
**CUANDO** un administrador la marca como urgente  
**ENTONCES** se asigna a todos los estudiantes, que se suman a los responsables que ya tenía (R27, N-16).

### Primero en la lista

**DADO** un estudiante  
**CUANDO** abre su lista  
**ENTONCES** ve la urgente, y va primera dentro de su grupo (R27, D-S-10).

## Dónde está

Spec `18-asignacion-urgentes.md`. Pull request [#23](https://github.com/Scorpwik/interact-2-hack/pull/23).
