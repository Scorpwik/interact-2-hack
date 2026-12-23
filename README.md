# Interact2Hack

Herramienta de organización de staff del hackathon Interact2Hack. Resuelve quién hace qué y cuándo: el estudiante ve qué le toca ahora y el administrador ve el tablero de cumplimiento. Proyecto final de Desarrollo Web 2 (USFQ).

[![Demo en vivo](https://img.shields.io/badge/Demo-en%20vivo-2ea44f?style=for-the-badge)](https://interact-2-hack.vercel.app) &nbsp; [interact-2-hack.vercel.app](https://interact-2-hack.vercel.app) (redirige a `/login`; puedes entrar con las [cuentas de prueba](#probar-la-demo))

<table>
  <tr>
    <td><img src="docs/capturas/login-escritorio.png" alt="Pantalla de inicio de sesión en escritorio" width="420"></td>
    <td><img src="docs/capturas/tablero-escritorio.png" alt="Tablero de cumplimiento del administrador, con datos de ejemplo" width="420"></td>
    <td><img src="docs/capturas/mis-tareas-movil.png" alt="Vista Mis tareas del estudiante en el celular, con datos de ejemplo" width="170"></td>
  </tr>
  <tr>
    <td align="center">Inicio de sesión</td>
    <td align="center">Tablero del administrador</td>
    <td align="center">Mis tareas (celular)</td>
  </tr>
</table>

<sub>La pantalla de inicio de sesión es la real. El tablero y "Mis tareas" salen del catálogo de pantallas de la app (`/catalogo`, público) con **datos de ejemplo**, no de personas reales. También hay [el login en el celular](docs/capturas/login-movil.png).</sub>

## Probar la demo

Puedes entrar a la [demo en vivo](https://interact-2-hack.vercel.app/login) con estas cuentas de prueba públicas:

| Rol | Correo | Contraseña |
| --- | --- | --- |
| Estudiante | `demo.estudiante@example.com` | `InteractDemo2026!` |
| Administrador | `demo.admin@example.com` | `InteractAdminDemo2026!` |

- **Estudiante:** abre "Mis tareas" con tareas de ejemplo asignadas, marca pasos y completa tareas.
- **Administrador:** ve el tablero de cumplimiento, crea y reasigna tareas, y administra estudiantes, lugares y usuarios.

Las dos cuentas trabajan solo con **datos de ejemplo** (personas, lugares y tareas inventadas). Están separadas de los datos reales del hackathon: no los ven ni los pueden cambiar. Las cuentas de prueba no permiten cambiar su contraseña ni su correo, y no se pueden borrar. Si alguien cambia los datos de ejemplo, se restauran con [supabase/reiniciar-demo.sql](supabase/reiniciar-demo.sql).

## Equipo y mi rol

**Equipo de la entrega:** Joshua Lozada y **Raymond Portilla**. Detalle: [CONTRIBUTORS.md](CONTRIBUTORS.md) y [docs/entrega-avance3.md](docs/entrega-avance3.md).

- **Joshua Lozada:** datos, reglas de negocio y servidor (Supabase, Vercel, autenticación y acciones).
- **Raymond Portilla:** interfaz y diseño (DESIGN.md, componentes, pantallas, PWA), datos de demo, README de uso y prueba de aceptación.

El guion de la presentación del 14 de diciembre está en [docs/entrega-final.md](docs/entrega-final.md).

## Cómo está armado el repo

El cliente aprobó la herramienta el 2 de diciembre y no pidió cambios nuevos. Lo que se suma para la entrega final es documentación y el harness, en estos pull requests: #48 a #53.

| Pieza | Dónde |
| --- | --- |
| Harness | `AGENTS.md`, skills en `.cursor/skills/` y `.agents/skills/`, hooks en `.cursor/hooks.json` |
| Diseño | `DESIGN.md` |
| Reglas | `docs/prd/PRD.md` |
| Specs | `docs/specs/` |
| Historias | `docs/backlog/` |
| Lo que dijo el cliente | `docs/cliente/demo-2-dic.md` |
| Atajos | `docs/deuda-tecnica.md` |

Las cuentas de revisión no van en el repo. Se crean en la app y las credenciales se entregan por D2L.

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Supabase (Auth, Postgres y `@supabase/ssr`), Zod, Vitest y Vercel. Correos de bienvenida y recuperación con Resend o SMTP.

## Qué incluye

- **Estudiante:** "Mis tareas" con lo que vence primero, checklist de pasos, tareas completadas y perfil con disponibilidad.
- **Administrador:** tablero de cumplimiento por estado, tareas, estudiantes, lugares y usuarios.
- Estados de tarea: sin asignar, pendiente, en ejecución, por vencer, vencida y completada.
- Reasignación con historial de ejecución.
- Inicio de sesión con cuenta dada por un administrador y recuperación de contraseña.
- Se puede instalar como PWA.

## Cómo correrlo

Necesitas Node.js 22.20 o más, npm y un proyecto de Supabase (lo crea quien administra el repo).

```bash
git clone https://github.com/Scorpwik/interact-2-hack.git
cd interact-2-hack
npm install
```

Copia `.env.example` a `.env.local` y pega ahí las variables que te pasen por un canal privado. No las pegues en el chat ni en un commit.

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). El catálogo de componentes está en `/catalogo`.

### Comandos

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript sin emitir |
| `npm test` | Vitest |
| `npm run build` | Build de Next.js |
| `npm run crear-super-admin` | Crea el super administrador único (P5) |

## Datos de demo

El archivo [datos-demo/demo.json](datos-demo/demo.json) sigue el formato de [docs/specs/09-datos-demo.md](docs/specs/09-datos-demo.md): un administrador, cuatro estudiantes con disponibilidad y tareas en todos los estados. Los nombres, lugares y tareas son **datos de ejemplo**. No son datos del cliente.

## Cómo se trabaja

Una rama por paso, carpetas propias, PR a `main`. El harness está en [AGENTS.md](AGENTS.md) y el plan en [docs/plan/PLAN.md](docs/plan/PLAN.md). Listas personales: [docs/plan/tareas-raymond.md](docs/plan/tareas-raymond.md) y [docs/plan/tareas-joshua.md](docs/plan/tareas-joshua.md).

## Créditos

**Autores:** Joshua Lozada y Raymond Portilla.

Fuentes Big Shoulders Display y Sora, SIL Open Font License 1.1. Identidad Interact2Hack Señal Neón v1.0.

## Notas de desarrollo

- La carga de los datos de demo a la base la hace el script de P29 (`scripts/cargar-demo.ts`, `npm run demo`). Hasta que esté lista, el JSON ya se puede revisar a mano.
- Se requiere un proyecto de Supabase propio: no hay un modo demo sin base de datos.
