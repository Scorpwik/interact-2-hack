#!/bin/bash
# Formato al editar: eslint --fix sobre el archivo de código que el agente acaba de tocar.
# Sale 0 siempre. Un error de lint que no se puede corregir solo lo atrapan las verificaciones del PR.
set -u

entrada=$(cat)
archivo=$(printf '%s' "$entrada" | node -e '
let s = "";
process.stdin.on("data", (d) => { s += d; });
process.stdin.on("end", () => {
  try {
    const j = JSON.parse(s);
    const anidado = j.tool_input || {};
    const ruta = j.file_path || j.path || anidado.file_path || anidado.path || "";
    process.stdout.write(String(ruta));
  } catch {
    process.stdout.write("");
  }
});
')

if [ -z "$archivo" ] || [ ! -f "$archivo" ]; then
  exit 0
fi

case "$archivo" in
  *.js|*.jsx|*.ts|*.tsx|*.mjs|*.cjs) ;;
  *) exit 0 ;;
esac

npx eslint --fix "$archivo" >/dev/null 2>&1 || true
exit 0
