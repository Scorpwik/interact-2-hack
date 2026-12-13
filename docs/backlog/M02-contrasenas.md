# M02 · Cambiar contraseñas dentro de la herramienta

## Historia

Como usuario, quiero cambiar mi contraseña dentro de la herramienta, y como administrador quiero cambiar la de cualquiera salvo la del super administrador, para no depender de un canal externo el día del evento.

## Reglas

R3, R5. Recuperarla por correo si la persona no puede entrar es Should (SH2, R5), no parte de este Must. Entregar la contraseña al crear la cuenta es R4: la entrega el administrador; el envío por correo es SH1.

## Criterios

### La propia

**DADO** un usuario con sesión  
**CUANDO** cambia su contraseña  
**ENTONCES** entra con la nueva (R5).

### La de otro usuario

**DADO** un administrador  
**CUANDO** cambia la contraseña de un usuario que no es el super administrador  
**ENTONCES** esa persona entra con la nueva (R5).

### La del super administrador

**DADO** un administrador  
**CUANDO** intenta cambiar la contraseña del super administrador  
**ENTONCES** no puede (R3, R5).

## Dónde está

Specs `06-auth-perfiles.md` y `15-usuarios.md`. Pull requests [#4](https://github.com/Scorpwik/interact-2-hack/pull/4) y [#22](https://github.com/Scorpwik/interact-2-hack/pull/22).
