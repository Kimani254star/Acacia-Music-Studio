-- ACACIA MUSIC STUDIO — run once in the Supabase SQL Editor (same project as Acacia Rides & Food).
-- Table uses the mst_ prefix so it never collides with Books / Rides tables.
-- No trigger is placed on auth.users (shared with other apps).

create table if not exists mst_studio_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz default now()
);

alter table mst_studio_state enable row level security;

drop policy if exists mst_state_sel on mst_studio_state;
create policy mst_state_sel on mst_studio_state for select to authenticated using (user_id = auth.uid());
drop policy if exists mst_state_ins on mst_studio_state;
create policy mst_state_ins on mst_studio_state for insert to authenticated with check (user_id = auth.uid());
drop policy if exists mst_state_upd on mst_studio_state;
create policy mst_state_upd on mst_studio_state for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

grant select, insert, update on mst_studio_state to authenticated;
