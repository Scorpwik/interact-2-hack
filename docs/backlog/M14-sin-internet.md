# M14 · Avisar cuando no hay internet

## Historia

Como responsable, quiero que la herramienta me avise si me quedo sin internet y no me deje marcar, para no creer que un paso quedó guardado.

## Reglas

R19, D-S-02, N-23. Trabajar sin conexión es Won't (W3).

## Criterios

### El aviso

**DADO** que se pierde la conexión  
**CUANDO** la persona está en la herramienta  
**ENTONCES** ve un aviso de que no hay internet (R19, N-23).

### No se marca

**DADO** que no hay conexión  
**CUANDO** intenta marcar un paso, desmarcarlo o completar la tarea  
**ENTONCES** no puede (R19, D-S-02).

## Dónde está

Spec `05-layout-navegacion.md`. Pull request [#7](https://github.com/Scorpwik/interact-2-hack/pull/7).
