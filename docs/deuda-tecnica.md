# Deuda técnica

Atajos que quedan el 13 de diciembre de 2026. No son requisitos nuevos. La prioridad dice qué conviene mirar antes del día del evento.

| Atajo | Dónde está | Riesgo | Prioridad |
| --- | --- | --- | --- |
| `npm run lint` falla en `main` por un `setState` sincrónico dentro de un efecto | `components/ui-i2h/IndicadorCumplimiento.tsx` | El chequeo del repo no pasa hasta que entre el arreglo | Alta, ya en el PR #48 |
| El aviso «por vencer» con la app cerrada no usa la ventana de 60 minutos de R14. El plan Hobby de Vercel solo deja un cron al día (`0 13 * * *`, 08:00 en Ecuador) y avisa lo que vence en las próximas 24 h | `docs/specs/25-aviso-cerrada.md`, `vercel.json` | Un aviso puede llegar horas antes de la hora real de «por vencer». Dentro de la herramienta la marca sigue siendo de 60 minutos (M6) | Media |
| El correo de bienvenida y el de recuperar contraseña solo salen si están `RESEND_*` o `SMTP_*` | `.env.example`, spec `24-correo.md` | La cuenta sí se crea. El aviso dice que el correo no salió y el administrador entrega la contraseña a mano (R4) | Media |
| R13 no se probó con dos administradores a la vez | `docs/qa/pendiente-para-raymond.md`, `docs/qa/para-joshua-demo.md` | El bloqueo «en edición» está en el servidor, pero no hay una prueba de dos sesiones | Media |
| Quien comparte una tarea puede leer el correo del compañero si consulta la fila. RLS no esconde columnas. La interfaz solo muestra nombre y teléfono (R23) | `docs/specs/02-datos-y-rls.md`, sección 6 | Un cliente armado a mano ve un dato que la pantalla no muestra | Media |
| Las pruebas automáticas cubren `lib/**`. La de RLS de pasos lee el SQL; no hay una suite que entre a Postgres en cada `npm test`. La corrida con dos roles fue manual el 27 de noviembre | `lib/__tests__/`, spec `02-datos-y-rls.md` sección 7 | Una política nueva puede romperse sin que `npm test` lo vea | Media |
| No hay pruebas automáticas de pantallas | — | Un cambio visual no falla el CI | Baja |
| Aviso de lint: `_observacion` no se usa | `lib/ejecucion/motivo.ts` | Ninguno en la app. El archivo es de Joshua | Baja |
| CO1 (porcentaje de pasos además de «3 de 5») no se construyó | `docs/plan/estado.md`, P28, spec `26-could.md` | Ninguno: es Could y se descartó. El tablero muestra «3 de 5» (R30) | Baja. No es un atajo: es alcance que se dejó fuera |
| Quedan ramas viejas en `origin` (respaldo y ramas ya integradas, por ejemplo `backup/main-antes-de-reescribir`) | GitHub | Ninguno en la app. Ensucian la lista de ramas | Baja |

Lo que el cliente dejó abierto en reglas (S-09, S-44, S-45 y el resto de la sección 8.2 del PRD) no es deuda de código: es una decisión que nadie le preguntó.
