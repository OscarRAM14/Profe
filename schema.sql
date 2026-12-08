-- Profe+ · base de datos en Supabase
-- Pega TODO esto en Supabase → SQL Editor → New query → Run. Solo se corre una vez.
-- Cada fila es un "documento" de la app (configuración, grupo, lista de un día, actividad, planeación…).
-- Las reglas RLS hacen que SOLO tu usuario pueda leer o escribir tus datos.

create table if not exists public.profeplus_docs (
  user_id    uuid        not null default auth.uid() references auth.users(id) on delete cascade,
  key        text        not null,
  data       jsonb,
  deleted    boolean     not null default false,
  client_ts  timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, key)
);

create index if not exists profeplus_docs_user_updated on public.profeplus_docs (user_id, updated_at);

-- updated_at lo pone el servidor (sirve para bajar solo lo nuevo)
create or replace function public.profeplus_touch() returns trigger
language plpgsql as $$
begin
  new.updated_at := clock_timestamp();
  return new;
end;
$$;

drop trigger if exists profeplus_docs_touch on public.profeplus_docs;
create trigger profeplus_docs_touch before insert or update on public.profeplus_docs
for each row execute function public.profeplus_touch();

alter table public.profeplus_docs enable row level security;

drop policy if exists "profeplus: leer lo mío"     on public.profeplus_docs;
drop policy if exists "profeplus: crear lo mío"    on public.profeplus_docs;
drop policy if exists "profeplus: editar lo mío"   on public.profeplus_docs;
drop policy if exists "profeplus: borrar lo mío"   on public.profeplus_docs;

create policy "profeplus: leer lo mío"   on public.profeplus_docs for select using (auth.uid() = user_id);
create policy "profeplus: crear lo mío"  on public.profeplus_docs for insert with check (auth.uid() = user_id);
create policy "profeplus: editar lo mío" on public.profeplus_docs for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "profeplus: borrar lo mío" on public.profeplus_docs for delete using (auth.uid() = user_id);
