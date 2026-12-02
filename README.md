# Señal de Turno

Herramienta de organización de staff del Interact2Hack. El estudiante ve qué le toca ahora y el administrador ve el tablero de cumplimiento. Proyecto final de Desarrollo Web 2 (USFQ).

**Equipo de la entrega:** Joshua Lozada (datos, reglas y servidor) y **Raymond Portilla** (interfaz, diseño y QA). Detalle: [CONTRIBUTORS.md](CONTRIBUTORS.md) y [docs/entrega-avance3.md](docs/entrega-avance3.md).

Los nombres, lugares y tareas de `datos-demo/` y del catálogo son **datos de ejemplo**. No son datos del cliente.

## Requisitos

- Node.js 22.20 o más
- npm
- Un proyecto de Supabase (lo crea quien administra el repo) y un equipo de Vercel `scorpwik`

## Instalación

```bash
git clone https://github.com/Scorpwik/interact-2-hack.git
cd interact-2-hack
npm install
```

Copia `.env.example` a `.env.local` y pega ahí las variables que te pasen por un canal privado. No las pegues en el chat ni en un commit.

## Cómo correr

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). El catálogo de componentes (cuando exista en tu rama) está en `/catalogo`.

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript sin emitir |
| `npm test` | Vitest |
| `npm run build` | Build de Next.js |
| `npm run crear-super-admin` | Crea el super administrador único (P5) |

## Datos de demo

El archivo [datos-demo/demo.json](datos-demo/demo.json) sigue el formato de [docs/specs/09-datos-demo.md](docs/specs/09-datos-demo.md): un administrador (Mateo Cruz), cuatro estudiantes con disponibilidad, y tareas en los cinco estados, más por vencer, urgente, vencida con pasos y completada fuera de hora.

La carga en la base la hace el script de P29 (`scripts/cargar-demo.ts`, `npm run demo` cuando exista). Hasta entonces el JSON ya se puede revisar a mano.

## Cómo se trabaja

Una rama por paso, carpetas propias, PR a `main`. El harness está en [AGENTS.md](AGENTS.md) y el plan en [docs/plan/PLAN.md](docs/plan/PLAN.md). Listas personales: [docs/plan/tareas-raymond.md](docs/plan/tareas-raymond.md) y [docs/plan/tareas-joshua.md](docs/plan/tareas-joshua.md).

## Créditos

**Autores:** Joshua Lozada y Raymond Portilla.

Fuentes Big Shoulders Display y Sora, SIL Open Font License 1.1. Identidad Interact2Hack Señal Neón v1.0.
