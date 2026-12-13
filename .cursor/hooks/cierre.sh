#!/bin/bash
# Recordatorio al parar. No bloquea. loop_limit 1 en hooks.json, y aquí se corta si ya hubo un ciclo.
set -u

entrada=$(cat)
ciclos=$(printf '%s' "$entrada" | node -e '
let s = "";
process.stdin.on("data", (d) => { s += d; });
process.stdin.on("end", () => {
  try {
    const j = JSON.parse(s);
    const n = Number(j.loop_count ?? 0);
    process.stdout.write(Number.isFinite(n) ? String(n) : "0");
  } catch {
    process.stdout.write("0");
  }
});
')

if [ "${ciclos:-0}" -ge 1 ]; then
  printf '%s\n' '{}'
  exit 0
fi

printf '%s\n' '{"followup_message":"Si esta sesión cambió archivos que van a un pull request y todavía no corriste la revisión adversarial ni npm run lint && npm run typecheck && npm test && npm run build, hazlo ahora. Si no hay cambios o esas verificaciones ya pasaron, termina sin repetir el trabajo."}'
exit 0
