-- Catálogo de lugares para el desplegable de tareas.
-- Completar ya no exige observación (pedido del administrador).

create table public.lugares (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  constraint lugares_nombre_no_vacio check (char_length(trim(nombre)) > 0)
);

create unique index lugares_nombre_unico on public.lugares (lower(trim(nombre)));

alter table public.lugares enable row level security;

revoke all on table public.lugares from public;
revoke all on table public.lugares from authenticated;
grant select, insert, update, delete on table public.lugares to authenticated;

create policy lugares_lee
  on public.lugares
  for select
  to authenticated
  using (true);

create policy lugares_admin_inserta
  on public.lugares
  for insert
  to authenticated
  with check ((select private.es_admin()));

create policy lugares_admin_actualiza
  on public.lugares
  for update
  to authenticated
  using ((select private.es_admin()))
  with check ((select private.es_admin()));

create policy lugares_admin_borra
  on public.lugares
  for delete
  to authenticated
  using ((select private.es_admin()));

insert into public.lugares (nombre)
select v.nombre
from (
  values
    ('Salón azul'),
    ('Casa Blanca'),
    ('Pabellón interno Da Vinci'),
    ('Teatro Shakespeare'),
    ('Teatro Calderón de la Barca')
) as v(nombre)
where not exists (
  select 1
  from public.lugares as lugares
  where lower(trim(lugares.nombre)) = lower(trim(v.nombre))
);

insert into public.lugares (nombre)
select distinct trim(tareas.lugar)
from public.tareas as tareas
where char_length(trim(tareas.lugar)) > 0
  and not exists (
    select 1
    from public.lugares as lugares
    where lower(trim(lugares.nombre)) = lower(trim(tareas.lugar))
  );

create or replace function public.completar_tarea(p_tarea uuid, p_observacion text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_nombre text;
  v_texto text := trim(both from coalesce(p_observacion, ''));
  v_completada timestamptz;
  v_vence timestamptz;
  v_total integer;
  v_marcados integer;
  v_desde timestamptz;
  v_latido timestamptz;
begin
  if v_uid is null then
    raise exception 'Inicia sesión para completar la tarea.';
  end if;

  select
    tareas.completada_en,
    tareas.vence_en
    into v_completada, v_vence
  from public.tareas as tareas
  where tareas.id = p_tarea
  for update;

  if not found then
    raise exception 'Esa tarea no existe.';
  end if;

  if v_completada is not null then
    raise exception 'La tarea ya está completada.';
  end if;

  if not exists (
    select 1
    from public.responsables as responsables
    where responsables.tarea = p_tarea
      and responsables.perfil = v_uid
  ) then
    raise exception 'Solo un responsable puede completar la tarea.';
  end if;

  if now() >= v_vence then
    select presencias.desde, presencias.ultimo_latido
      into v_desde, v_latido
    from public.presencias as presencias
    where presencias.tarea = p_tarea
      and presencias.perfil = v_uid;

    if v_desde is null
      or v_desde >= v_vence
      or v_latido < now() - interval '2 minutes' then
      raise exception 'Ya no puedes completar esta tarea. Un administrador tiene que reasignarla.';
    end if;
  end if;

  select
    count(*)::integer,
    count(*) filter (where pasos.marcado_en is not null)::integer
    into v_total, v_marcados
  from public.pasos as pasos
  where pasos.tarea = p_tarea;

  if v_total = 0 or v_marcados < v_total then
    raise exception 'Marca todos los pasos antes de completar.';
  end if;

  select perfiles.nombre
    into v_nombre
  from public.perfiles as perfiles
  where perfiles.id = v_uid;

  if v_texto <> '' then
    insert into public.observaciones (tarea, autor, autor_nombre, texto)
    values (p_tarea, v_uid, v_nombre, v_texto);
  end if;

  update public.tareas as tareas
  set
    completada_por = v_uid,
    completada_en = now(),
    completada_por_nombre = v_nombre,
    fuera_de_hora = (now() >= v_vence)
  where tareas.id = p_tarea;
end;
$$;
