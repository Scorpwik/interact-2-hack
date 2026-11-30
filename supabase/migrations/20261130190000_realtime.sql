-- Publicar tablas de ejecución en Realtime (R23). RLS sigue aplicando.

do $$
begin
  alter publication supabase_realtime add table public.tareas;
exception
  when duplicate_object then null;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.pasos;
exception
  when duplicate_object then null;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.responsables;
exception
  when duplicate_object then null;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.observaciones;
exception
  when duplicate_object then null;
end $$;
