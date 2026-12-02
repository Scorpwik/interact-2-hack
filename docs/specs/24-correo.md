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

`lib/usuarios/correo.ts`: `pedirRecuperacion(correo)` llama `resetPasswordForEmail` con `redirectTo` = origen + `/login`. Al abrir el enlace, `/login` cambia el código por una sesión y sigue a `/recuperar/nueva`, donde la persona elige la contraseña. El mensaje de recuperación lo arma la plantilla de Supabase. `/login` ya está permitido como redirección.

`enviarAccesoAlCrear` manda un correo distinto, de bienvenida, con el nombre, el correo y la contraseña en claro (SH1). Sale por Resend (`RESEND_API_KEY` y `RESEND_FROM`) o por SMTP (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`). [SUPUESTO R4] Auth de Supabase no puede meter la contraseña en su plantilla, por eso el alta no reutiliza el correo de recuperación. Si el envío falla, el usuario igual queda creado.

`/recuperar` y `/auth/confirmar` son públicas en `proxy.ts`.

## 5. Casos y bordes

| Entrada | Resultado |
| --- | --- |
| Correo válido o no | Misma respuesta visible (no filtrar si existe) |
| Crear usuario | Perfil creado y correo de acceso enviado; si el correo falla, el usuario igual queda creado |

## 6. Supuestos

- [SUPUESTO R4] La recuperación usa Auth de Supabase. La bienvenida usa Resend o SMTP porque la plantilla de Auth no incluye la contraseña.
- [SUPUESTO] `NEXT_PUBLIC_SITE_URL` o `VERCEL_URL` para el redirect. Esa URL, con `/auth/confirmar`, debe estar en la lista de redirecciones del proyecto.

## 7. Cómo se verifica

Desde login, «Recuperar contraseña», enviar. Crear un usuario y ver el correo en la bandeja de prueba de Supabase. lint, typecheck, test, build.
