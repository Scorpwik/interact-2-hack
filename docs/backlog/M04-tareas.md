# M04 · Crear, editar y eliminar tareas

## Historia

Como administrador, quiero crear una tarea con su checklist, lugar y vencimiento, y editarla o eliminarla solo cuando las reglas lo permiten, para que el staff no ejecute un encargo a medias o pisado por otra persona.

## Reglas

R7, R13, R21, R22. Asignar responsables es M05. El bloqueo a los 15 minutos sin actividad es [SUPUESTO S-48]. Una «Sin asignar» con pasos marcados solo admite agregar responsables: [SUPUESTO S-42].

## Criterios

### Datos obligatorios

**DADO** un administrador en el formulario  
**CUANDO** intenta guardar sin nombre, sin fecha y hora de vencimiento, sin lugar o sin al menos un paso  
**ENTONCES** la tarea no se crea (R7). La descripción puede ir vacía (R7, D-S-19).

### Sin responsables

**DADO** nombre, vencimiento, lugar y un paso, y ningún responsable  
**CUANDO** guarda  
**ENTONCES** la tarea queda «Sin asignar» (R7).

### Cuándo se edita

**DADO** una tarea Pendiente, o Sin asignar sin pasos marcados  
**CUANDO** un administrador la edita  
**ENTONCES** puede cambiarla (R21). **DADO** una tarea En ejecución **CUANDO** intenta editarla **ENTONCES** no puede (R21).

### En edición

**DADO** un administrador editando una tarea  
**CUANDO** otra persona intenta entrar a ella  
**ENTONCES** la tarjeta muestra «en edición» y no entra (R13). El bloqueo se suelta al guardar, cancelar o cerrar sesión, o tras 15 minutos sin actividad (R13, S-48).

### Cuándo se elimina

**DADO** una tarea Pendiente, Sin asignar sin pasos marcados, o Vencida  
**CUANDO** un administrador la elimina  
**ENTONCES** se elimina (R22). **DADO** una En ejecución o Completada **CUANDO** intenta eliminarla **ENTONCES** no puede (R22).

## Dónde está

Specs `07-ui-formulario-tarea.md`, `08-crear-tarea.md` y `16-edicion-bloqueo.md`. Pull requests [#14](https://github.com/Scorpwik/interact-2-hack/pull/14), [#16](https://github.com/Scorpwik/interact-2-hack/pull/16) y [#20](https://github.com/Scorpwik/interact-2-hack/pull/20).
