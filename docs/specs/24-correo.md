# 24 · Recuperación de contraseña y credenciales por correo

**Paso:** P25 · **Rama:** `feat/correo` · **Dueño:** Joshua Lozada · **Estado:** lista

## 1. Objetivo

El usuario pide un enlace para recuperar la contraseña. Al crear un usuario, la herramienta le envía un correo con cómo entrar.

## 2. Requisitos que cubre

| Requisito | Fuente | Cómo se cumple |
| --- | --- | --- |
| Recuperar | PRD R5, SH2 | `/recuperar` + `resetPasswordForEmail` |
| Credenciales al crear | PRD R4, SH1 | Tras `createUser`, se envía el mismo tipo de correo de acceso |

## 3. Fuera de alcance

Plantillas HTML a medida. Un proveedor de correo propio (Resend, etc.).

## 4. Diseño técnico

Proveedor: **Supabase Auth** (SMTP del proyecto). [SUPUESTO R4] No hay otro servicio.

`lib/usuarios/correo.ts`: `pedirRecuperacion(correo)` y `enviarAccesoAlCrear(correo)`. Ambos llaman `resetPasswordForEmail` con `redirectTo` = origen + `/login`. El mensaje lo arma la plantilla de Supabase. [SUPUESTO R4] El correo de alta no incluye la contraseña en claro; el administrador la entrega y el correo sirve para recuperar o confirmar el acceso.

`/recuperar` usa `RecuperarVista`. La ruta es pública en `proxy.ts`.

## 5. Casos y bordes

| Entrada | Resultado |
| --- | --- |
| Correo válido o no | Misma respuesta visible (no filtrar si existe) |
| Crear usuario | Perfil creado y correo de acceso enviado; si el correo falla, el usuario igual queda creado |

## 6. Supuestos

- [SUPUESTO R4] Proveedor = Auth de Supabase.
- [SUPUESTO R4] El texto del mensaje es el de la plantilla de recuperación de Supabase.
- [SUPUESTO] `NEXT_PUBLIC_SITE_URL` o `VERCEL_URL` para el redirect.

## 7. Cómo se verifica

Desde login, «Recuperar contraseña», enviar. Crear un usuario y ver el correo en la bandeja de prueba de Supabase. lint, typecheck, test, build.
