-- Cuentas de prueba públicas (demo) separadas de los datos reales.
--
-- Cada perfil tiene un ámbito: es_demo = false (datos reales del hackathon) o
-- es_demo = true (datos de ejemplo para las cuentas de prueba). Las tareas y los
-- lugares también tienen ámbito. Políticas restrictivas hacen que cada quien solo
-- vea y toque filas de su propio ámbito, y disparadores aplican la misma regla a
-- las funciones security definer. Para las cuentas reales (es_demo = false) nada
-- cambia, salvo que dejan de ver las filas de ejemplo.

alter table public.perfiles add column if not exists es_demo boolean not null default false;
alter table public.tareas add column if not exists es_demo boolean not null default false;
alter table public.lugares add column if not exists es_demo boolean not null default false;

create index if not exists perfiles_es_demo_idx on public.perfiles (es_demo);
create index if not exists tareas_es_demo_idx on public.tareas (es_demo);

-- Los lugares pueden repetir nombre entre ámbitos.
drop index if exists public.lugares_nombre_unico;
create unique index if not exists lugares_nombre_ambito_unico
  on public.lugares (es_demo, lower(trim(nombre)));

-- Ámbito de quien hace la consulta. Sin sesión (service role, cron) cuenta como real,
-- pero esas llamadas no pasan por RLS.
create or replace function private.mi_ambito_demo()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(
    (select p.es_demo from public.perfiles as p where p.id = (select auth.uid())),
    false
  );
$$;

revoke all on function private.mi_ambito_demo() from public;
grant execute on function private.mi_ambito_demo() to authenticated;

-- ¿Puede quien llama tocar una fila de este ámbito?
-- Sin sesión de usuario (service role, postgres, cron) se permite: la app revisa
-- el ámbito antes de usar la clave de servicio.
create or replace function private.ambito_permitido(p_es_demo boolean)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select (select auth.uid()) is null
    or p_es_demo = private.mi_ambito_demo();
$$;

revoke all on function private.ambito_permitido(boolean) from public;
grant execute on function private.ambito_permitido(boolean) to authenticated;

create or replace function private.ambito_de_tarea(p_tarea uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select t.es_demo from public.tareas as t where t.id = p_tarea;
$$;

revoke all on function private.ambito_de_tarea(uuid) from public;
grant execute on function private.ambito_de_tarea(uuid) to authenticated;

create or replace function private.ambito_de_perfil(p_perfil uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select p.es_demo from public.perfiles as p where p.id = p_perfil;
$$;

revoke all on function private.ambito_de_perfil(uuid) from public;
grant execute on function private.ambito_de_perfil(uuid) to authenticated;

-- Políticas restrictivas: se suman (AND) a las existentes.
create policy perfiles_ambito on public.perfiles as restrictive for all to authenticated
  using (es_demo = (select private.mi_ambito_demo()))
  with check (es_demo = (select private.mi_ambito_demo()));

create policy tareas_ambito on public.tareas as restrictive for all to authenticated
  using (es_demo = (select private.mi_ambito_demo()))
  with check (es_demo = (select private.mi_ambito_demo()));

create policy lugares_ambito on public.lugares as restrictive for all to authenticated
  using (es_demo = (select private.mi_ambito_demo()))
  with check (es_demo = (select private.mi_ambito_demo()));

create policy disponibilidades_ambito on public.disponibilidades as restrictive for all to authenticated
  using (private.ambito_de_perfil(perfil) = (select private.mi_ambito_demo()))
  with check (private.ambito_de_perfil(perfil) = (select private.mi_ambito_demo()));

create policy pasos_ambito on public.pasos as restrictive for all to authenticated
  using (private.ambito_de_tarea(tarea) = (select private.mi_ambito_demo()))
  with check (private.ambito_de_tarea(tarea) = (select private.mi_ambito_demo()));

create policy responsables_ambito on public.responsables as restrictive for all to authenticated
  using (private.ambito_de_tarea(tarea) = (select private.mi_ambito_demo()))
  with check (private.ambito_de_tarea(tarea) = (select private.mi_ambito_demo()));

create policy observaciones_ambito on public.observaciones as restrictive for all to authenticated
  using (private.ambito_de_tarea(tarea) = (select private.mi_ambito_demo()))
  with check (private.ambito_de_tarea(tarea) = (select private.mi_ambito_demo()));

create policy presencias_ambito on public.presencias as restrictive for all to authenticated
  using (private.ambito_de_tarea(tarea) = (select private.mi_ambito_demo()))
  with check (private.ambito_de_tarea(tarea) = (select private.mi_ambito_demo()));

-- Disparadores: también valen para las funciones security definer.

-- Perfiles: heredan el ámbito de quien los crea; el ámbito no cambia después;
-- las cuentas públicas de prueba no cambian de rol.
create or replace function private.perfiles_ambito()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if tg_op = 'INSERT' then
    if (select auth.uid()) is not null then
      new.es_demo := private.mi_ambito_demo();
    end if;
    return new;
  end if;

  if tg_op = 'UPDATE' then
    if new.es_demo is distinct from old.es_demo then
      raise exception 'No se puede cambiar el ámbito de un perfil.';
    end if;
    if not private.ambito_permitido(old.es_demo) then
      raise exception 'Ese usuario no existe.';
    end if;
    return new;
  end if;

  if not private.ambito_permitido(old.es_demo) then
    raise exception 'Ese usuario no existe.';
  end if;
  return old;
end;
$$;

create trigger perfiles_ambito
  before insert or update or delete on public.perfiles
  for each row execute function private.perfiles_ambito();

-- Tareas: heredan el ámbito de quien las crea; nadie toca tareas de otro ámbito.
create or replace function private.tareas_ambito()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if tg_op = 'INSERT' then
    if (select auth.uid()) is not null then
      new.es_demo := private.mi_ambito_demo();
    end if;
    if new.creada_por is not null
      and private.ambito_de_perfil(new.creada_por) is distinct from new.es_demo then
      raise exception 'La tarea y quien la crea tienen que ser del mismo ámbito.';
    end if;
    return new;
  end if;

  if tg_op = 'UPDATE' then
    if new.es_demo is distinct from old.es_demo then
      raise exception 'No se puede cambiar el ámbito de una tarea.';
    end if;
    if not private.ambito_permitido(old.es_demo) then
      raise exception 'Esa tarea no existe.';
    end if;
    return new;
  end if;

  if not private.ambito_permitido(old.es_demo) then
    raise exception 'Esa tarea no existe.';
  end if;
  return old;
end;
$$;

create trigger tareas_ambito
  before insert or update or delete on public.tareas
  for each row execute function private.tareas_ambito();

create or replace function private.lugares_ambito()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if tg_op = 'INSERT' then
    if (select auth.uid()) is not null then
      new.es_demo := private.mi_ambito_demo();
    end if;
    return new;
  end if;
  if tg_op = 'UPDATE' then
    if new.es_demo is distinct from old.es_demo then
      raise exception 'No se puede cambiar el ámbito de un lugar.';
    end if;
    if not private.ambito_permitido(old.es_demo) then
      raise exception 'Ese lugar no existe.';
    end if;
    return new;
  end if;
  if not private.ambito_permitido(old.es_demo) then
    raise exception 'Ese lugar no existe.';
  end if;
  return old;
end;
$$;

create trigger lugares_ambito
  before insert or update or delete on public.lugares
  for each row execute function private.lugares_ambito();

-- Filas hijas: la tarea y el perfil tienen que ser del mismo ámbito, y del ámbito de quien llama.
create or replace function private.hijo_ambito_tarea()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_tarea uuid;
begin
  if tg_op = 'DELETE' then
    v_tarea := old.tarea;
  else
    v_tarea := new.tarea;
  end if;
  if not private.ambito_permitido(coalesce(private.ambito_de_tarea(v_tarea), false)) then
    raise exception 'Esa tarea no existe.';
  end if;
  if tg_op = 'DELETE' then
    return old;
  end if;
  return new;
end;
$$;

create trigger pasos_ambito
  before insert or update or delete on public.pasos
  for each row execute function private.hijo_ambito_tarea();

create trigger observaciones_ambito
  before insert or update or delete on public.observaciones
  for each row execute function private.hijo_ambito_tarea();

create trigger presencias_ambito
  before insert or update or delete on public.presencias
  for each row execute function private.hijo_ambito_tarea();

create or replace function private.responsables_ambito()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_tarea uuid;
begin
  if tg_op = 'DELETE' then
    if not private.ambito_permitido(coalesce(private.ambito_de_tarea(old.tarea), false)) then
      raise exception 'Esa tarea no existe.';
    end if;
    return old;
  end if;
  v_tarea := new.tarea;
  if not private.ambito_permitido(coalesce(private.ambito_de_tarea(v_tarea), false)) then
    raise exception 'Esa tarea no existe.';
  end if;
  if private.ambito_de_perfil(new.perfil) is distinct from private.ambito_de_tarea(v_tarea) then
    raise exception 'La tarea y el responsable tienen que ser del mismo ámbito.';
  end if;
  return new;
end;
$$;

create trigger responsables_ambito
  before insert or update or delete on public.responsables
  for each row execute function private.responsables_ambito();

create or replace function private.disponibilidades_ambito()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_perfil uuid;
begin
  if tg_op = 'DELETE' then v_perfil := old.perfil; else v_perfil := new.perfil; end if;
  if not private.ambito_permitido(coalesce(private.ambito_de_perfil(v_perfil), false)) then
    raise exception 'Ese usuario no existe.';
  end if;
  if tg_op = 'DELETE' then return old; end if;
  return new;
end;
$$;

create trigger disponibilidades_ambito
  before insert or update or delete on public.disponibilidades
  for each row execute function private.disponibilidades_ambito();

-- Una tarea urgente se asigna solo a estudiantes del mismo ámbito.
create or replace function public.asignar_todos_estudiantes(p_tarea uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
begin
  if v_uid is null or not private.es_admin() then
    raise exception 'Solo un administrador puede marcar una tarea urgente.';
  end if;

  if not exists (select 1 from public.tareas as tareas where tareas.id = p_tarea) then
    raise exception 'Esa tarea no existe.';
  end if;

  insert into public.responsables (tarea, perfil)
  select p_tarea, perfiles.id
  from public.perfiles as perfiles
  where perfiles.rol = 'estudiante'
    and perfiles.es_demo = private.ambito_de_tarea(p_tarea)
  on conflict do nothing;
end;
$$;

-- Cuentas públicas de prueba: no se borran, no cambian de rol y no cambian
-- su contraseña ni su correo.
create table if not exists private.cuentas_demo_publicas (
  correo text primary key
);
revoke all on table private.cuentas_demo_publicas from public, anon, authenticated;

insert into private.cuentas_demo_publicas (correo)
values ('demo.estudiante@example.com'), ('demo.admin@example.com')
on conflict do nothing;

create or replace function private.proteger_perfil_demo_publico()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if exists (select 1 from private.cuentas_demo_publicas where correo = lower(old.correo)) then
    if tg_op = 'DELETE' then
      raise exception 'La cuenta de prueba no se puede borrar.';
    end if;
    if new.rol is distinct from old.rol or new.correo is distinct from old.correo then
      raise exception 'La cuenta de prueba no puede cambiar de rol ni de correo.';
    end if;
  end if;
  if tg_op = 'DELETE' then return old; end if;
  return new;
end;
$$;

create trigger perfiles_proteger_demo_publico
  before update or delete on public.perfiles
  for each row execute function private.proteger_perfil_demo_publico();

create or replace function private.proteger_cuenta_demo_publica()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  -- El script de reinicio activa demo.reinicio solo dentro de su transacción.
  if coalesce(current_setting('demo.reinicio', true), '') = 'on' then
    if tg_op = 'DELETE' then return old; end if;
    return new;
  end if;

  if exists (select 1 from private.cuentas_demo_publicas where correo = lower(old.email)) then
    if tg_op = 'DELETE' then
      raise exception 'La cuenta de prueba no se puede borrar.';
    end if;
    if new.encrypted_password is distinct from old.encrypted_password
      or new.email is distinct from old.email then
      raise exception 'La cuenta de prueba no permite cambiar la contraseña ni el correo.';
    end if;
  end if;
  if tg_op = 'DELETE' then return old; end if;
  return new;
end;
$$;

create trigger proteger_cuenta_demo_publica
  before update or delete on auth.users
  for each row execute function private.proteger_cuenta_demo_publica();
