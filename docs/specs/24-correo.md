# 24 · Recuperación de contraseña y credenciales por correo

**Paso:** P25 · **Rama:** `feat/correo-resend` · **Dueño:** Joshua Lozada · **Estado:** lista

## 1. Objetivo

El usuario pide un enlace para recuperar la contraseña. Al crear un usuario, la herramienta le envía un correo con cómo entrar. Los dos mensajes salen por Resend, con HTML de Señal Neón.

## 2. Requisitos que cubre

| Requisito | Fuente | Cómo se cumple |
| --- | --- | --- |
| Recuperar | PRD R5, SH2 | `/recuperar` genera el enlace con Auth y lo envía Resend |
| Credenciales al crear | PRD R4, SH1 | Tras `createUser`, Resend manda correo y contraseña |
| Textos en tú, sin exclamación | DESIGN.md §8 | Plantillas en `lib/usuarios/plantillas-correo.ts` |

## 3. Fuera de alcance

Dominio propio de correo (hace falta verificarlo en Resend). WhatsApp (W2). Avisos «por vencer» por correo (P26).

## 4. Diseño técnico

Proveedor: **Resend** (`POST https://api.resend.com/emails` en `lib/usuarios/smtp.ts`). [SUPUESTO R4] No se agrega el paquete `resend`. SMTP queda como respaldo si no hay `RESEND_API_KEY`.

Remitente: `lib/usuarios/remitente.ts` (`NOMBRE_REMITENTE` y `CORREO_REMITENTE`). Opcional: `RESEND_FROM` en el entorno pisa la cabecera `Nombre <correo>`. La clave solo vive en `RESEND_API_KEY` (Vercel y `.env.local`).

`pedirRecuperacion` llama `auth.admin.generateLink({ type: "recovery" })` y manda `plantillaRecuperacion` (botón «Elegir contraseña nueva»). No usa `resetPasswordForEmail`, para no disparar la plantilla de Supabase. Si el correo no existe o el envío falla, la pantalla sigue diciendo lo mismo (no se filtra si la cuenta existe).

`enviarAccesoAlCrear` manda `plantillaBienvenida` (botón «Entrar a Señal de Turno») con nombre, correo y contraseña en claro (SH1). Si el envío falla, el usuario igual queda creado.

Las plantillas van embebidas en HTML (tablas, estilos en línea, radio 0, negro / tinta / morado / blanco). [SUPUESTO D-09] El correo no puede usar `var(--…)`; los hex salen de los tokens de DESIGN.md §4. El logo es `${origen}/marca/logo-interact2hack.png`.

`/recuperar` y `/auth/confirmar` son públicas en `proxy.ts`. El `redirectTo` del enlace es origen + `/login`.

## 5. Casos y bordes

| Entrada | Resultado |
| --- | --- |
| Correo válido o no | Misma respuesta visible (no filtrar si existe) |
| Crear usuario | Perfil creado y correo de acceso enviado; si el correo falla, el usuario igual queda creado |
| Nombre o contraseña con `<` | Sale escapado en el HTML |

## 6. Supuestos

- [SUPUESTO R4] La recuperación y la bienvenida salen por Resend. Auth solo genera el enlace de recuperación.
- [SUPUESTO] `NEXT_PUBLIC_SITE_URL` o `VERCEL_URL` para el redirect y para el logo. Esa URL, con `/login`, debe estar en la lista de redirecciones del proyecto.
- [SUPUESTO] Sin dominio verificado, Resend acepta `onboarding@resend.dev`.

## 7. Cómo se verifica

Desde login, «Recuperar contraseña», enviar, y abrir el HTML en la bandeja. Crear un usuario y ver el correo de bienvenida con el botón de entrar. lint, typecheck, test, build.

## Tabla de archivos

| Archivo | Papel |
| --- | --- |
| `lib/usuarios/plantillas-correo.ts` | Lo nombra esta spec |
| `lib/usuarios/smtp.ts` | Lo nombra esta spec |
| `lib/usuarios/remitente.ts` | Lo nombra esta spec |

## Resultados

El paso está en `main` (`docs/plan/estado.md`). Pull request [#34](https://github.com/Scorpwik/interact-2-hack/pull/34). Lo que se comprobó entonces está en la sección 7.

## Pendientes

El correo de bienvenida y el de recuperar contraseña salen solo si están las variables `RESEND_*` o `SMTP_*`. Sin eso la cuenta se crea y el aviso dice que el correo no salió. Ver [`docs/deuda-tecnica.md`](../deuda-tecnica.md).

