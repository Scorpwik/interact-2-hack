# 36 · Entrega final

**Paso:** entrega final · **Rama:** `spec/36-entrega-final` · **Dueño:** Raymond Portilla · **Estado:** implementada

## 1. Objetivo

Dejar el README, el guion de siete minutos, el changelog y la fase 5 del plan. Sin cuentas y sin cambiar la app.

## 2. Requisitos que cubre

| Requisito | Fuente | Cómo se cumple |
| --- | --- | --- |
| README con integrantes, URL y cómo correr | Rúbrica 4 | Ya estaban. Se suma la estructura del repo |
| Guion de 5 a 10 minutos | Rúbrica 4 | `docs/entrega-final.md` |
| Changelog y estado del plan | Entrega | `CHANGELOG.md` 1.2.0 y Fase 5 en `docs/plan/estado.md` |

## 3. Fuera de alcance

- No se crean usuarios. Eso se hace en la app y las credenciales van solo a D2L.
- No se mergean los PR #48 a #53. Los revisa Joshua.
- `AGENTS.md` ya se actualizó en el PR #48. Aquí no se vuelve a tocar.

## 4. Diseño técnico

| Archivo | Papel |
| --- | --- |
| `README.md` | Equipo, URL, cómo correr y el mapa del harness |
| `docs/entrega-final.md` | Guion |
| `docs/plan/estado.md` | Fase 5 |
| `CHANGELOG.md` | 1.2.0 |

`README.md`, `CHANGELOG.md` y `docs/plan/estado.md` son de la base compartida. El PR lo dice.

## 5. Casos y bordes

| Entrada | Resultado |
| --- | --- |
| Alguien busca una contraseña en el repo | No hay ninguna. El guion dice que van por D2L |
| El README enlaza backlog o deuda | Esos archivos entran con #49 y #51. El README lo avisa |

## 6. Supuestos y preguntas

- [SUPUESTO] La presentación dura unos siete minutos, dentro de los diez que da la rúbrica.

## 7. Cómo se verifica

1. El README no contiene correos de personas ni contraseñas.
2. El guion cubre el problema, el demo del 2 de diciembre, el recorrido admin y estudiante, una spec de punta a punta y lo que quedó fuera.
3. `npm run typecheck && npm test && npm run build`.

## 8. Tabla de archivos

| Archivo | Papel |
| --- | --- |
| `README.md` | Mapa de la entrega |
| `docs/entrega-final.md` | Guion |
| `docs/plan/estado.md` | Fase 5 |
| `CHANGELOG.md` | 1.2.0 |

## 9. Resultados

Se comprueban al abrir este pull request.

## 10. Pendientes

Joshua revisa. Fuera del repo: crear las dos cuentas de revisión, correr `npm run demo` antes de presentar, y poner en D2L el enlace al commit y la URL.
