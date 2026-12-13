# M03 · Gestionar usuarios y su disponibilidad

## Historia

Como administrador, quiero crear, ver, editar y eliminar usuarios con su disponibilidad, para saber a quién puedo encargarle trabajo cada día.

## Reglas

R2, R6. Los datos son nombre, correo, teléfono, perfil y disponibilidad por día y hora (M3, P-02, N-18). Qué pasa si a la tarea le quedan otros responsables es [SUPUESTO S-37].

## Criterios

### Alta

**DADO** un administrador  
**CUANDO** crea un usuario con nombre, correo, teléfono, perfil y disponibilidad por día y hora  
**ENTONCES** el usuario queda y se puede ver (M3, R2).

### Editar y eliminar

**DADO** un usuario que no es el super administrador  
**CUANDO** el administrador lo edita o lo elimina  
**ENTONCES** el cambio queda (M3). Al super administrador no se le elimina (R3).

### Eliminar a un responsable

**DADO** un estudiante que es responsable de una tarea  
**CUANDO** un administrador lo elimina  
**ENTONCES** la tarea no se borra. Si se queda sin responsables, pasa a «Sin asignar» (R6). Lo que ya completó y los pasos que marcó siguen mostrando su nombre (R6).

## Dónde está

Specs `14-ui-pantallas.md` y `15-usuarios.md`. Pull requests [#10](https://github.com/Scorpwik/interact-2-hack/pull/10) y [#22](https://github.com/Scorpwik/interact-2-hack/pull/22).
