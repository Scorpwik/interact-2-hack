# M01 · Entrar con una cuenta creada por un administrador

## Historia

Como administrador, quiero que el staff entre solo con la cuenta que yo creé, para que nadie se registre solo durante el evento.

## Reglas

R1, R2, R3. Won't: W1 (no hay registro abierto) y W4 (el super administrador no se crea ni se borra desde la herramienta).

## Criterios

### Sin registro propio

**DADO** que no existe registro abierto  
**CUANDO** una persona sin cuenta intenta entrar  
**ENTONCES** no entra (R1, W1).

### Correo que registró el administrador

**DADO** un administrador que creó una cuenta con un correo y una contraseña  
**CUANDO** esa persona entra con esos datos  
**ENTONCES** entra. El correo no tiene que ser estudiantil (R1, D-S-17).

### Un perfil

**DADO** un usuario  
**CUANDO** se mira su cuenta  
**ENTONCES** tiene un solo perfil: administrador o estudiante (R2). Un administrador puede crear los dos perfiles.

### Super administrador fijo

**DADO** el super administrador único, leído de `SUPER_ADMIN_EMAIL`  
**CUANDO** alguien intenta crearlo, borrarlo o cambiarle la contraseña desde la herramienta  
**ENTONCES** no puede (R3, W4). El correo no está escrito en el código.

## Dónde está

Specs `02-datos-y-rls.md`, `05-layout-navegacion.md` y `06-auth-perfiles.md`. Pull requests [#3](https://github.com/Scorpwik/interact-2-hack/pull/3), [#4](https://github.com/Scorpwik/interact-2-hack/pull/4) y [#7](https://github.com/Scorpwik/interact-2-hack/pull/7).
