import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const MIGRACION = "supabase/migrations/20261130220000_pasos_admin_escribe.sql";

describe("escritura de pasos", () => {
  const sql = readFileSync(resolve(MIGRACION), "utf8");

  it("da insert y delete de pasos a authenticated, no update", () => {
    expect(sql).toMatch(
      /grant insert,\s*delete on table public\.pasos to authenticated/i,
    );
    expect(sql).not.toMatch(
      /grant[^;]*update[^;]*on table public\.pasos to authenticated/i,
    );
  });

  it("solo un administrador puede insertar o borrar pasos", () => {
    expect(sql).toMatch(/create policy pasos_admin_inserta/i);
    expect(sql).toMatch(/create policy pasos_admin_borra/i);
    expect(sql).toMatch(/for insert/i);
    expect(sql).toMatch(/for delete/i);
    expect(sql).toMatch(/private\.es_admin\(\)/);
    expect(sql).not.toMatch(/for all/i);
    expect(sql).not.toMatch(/private\.puede_ver_tarea/);
  });
});
