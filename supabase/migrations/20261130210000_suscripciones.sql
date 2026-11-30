-- Suscripciones Web Push para el aviso por vencer con la app cerrada (SH3).

create table public.suscripciones_push (
  id uuid primary key default gen_random_uuid(),
  perfil uuid not null references public.perfiles (id) on delete cascade,
  endpoint text not null,
  p256dh text not null,
  auth text not null,
  creada_en timestamptz not null default now(),
  constraint suscripciones_push_endpoint_unique unique (endpoint)
);

create index suscripciones_push_perfil_idx on public.suscripciones_push (perfil);

create table public.avisos_por_vencer_enviados (
  tarea uuid not null references public.tareas (id) on delete cascade,
  suscripcion uuid not null references public.suscripciones_push (id) on delete cascade,
  enviada_en timestamptz not null default now(),
  primary key (tarea, suscripcion)
);

alter table public.suscripciones_push enable row level security;
alter table public.avisos_por_vencer_enviados enable row level security;

create policy suscripciones_push_propias
  on public.suscripciones_push
  for all
  to authenticated
  using (perfil = (select auth.uid()))
  with check (perfil = (select auth.uid()));

revoke all on table public.suscripciones_push from public, authenticated;
revoke all on table public.avisos_por_vencer_enviados from public, authenticated;
grant select, insert, delete on table public.suscripciones_push to authenticated;
