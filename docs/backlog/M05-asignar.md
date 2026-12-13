# M05 · Asignar una tarea a una o varias personas

## Historia

Como administrador, quiero asignar una tarea a una o varias personas que están disponibles a la hora en que vence, para que el trabajo caiga en quien sí puede hacerlo.

## Reglas

R8, R28. «Disponible» significa que la hora de vencimiento cae dentro del horario de ese día: [SUPUESTO S-45]. La urgente es la excepción y va a todos (M12, R28).

## Criterios

### Una o varias

**DADO** una tarea y personas disponibles  
**CUANDO** el administrador asigna a una o a varias  
**ENTONCES** quedan como responsables (R8, M5).

### El administrador también ejecuta

**DADO** un administrador  
**CUANDO** se asigna la tarea a sí mismo  
**ENTONCES** puede marcar pasos y completarla (R8, D-S-07).

### No disponible

**DADO** un estudiante cuya disponibilidad de ese día no cubre la hora de vencimiento  
**CUANDO** un administrador intenta asignarle una tarea que no es urgente  
**ENTONCES** no se le asigna (R28, D-S-35).

## Dónde está

Specs `08-crear-tarea.md` y `18-asignacion-urgentes.md`. Pull requests [#16](https://github.com/Scorpwik/interact-2-hack/pull/16) y [#23](https://github.com/Scorpwik/interact-2-hack/pull/23).
