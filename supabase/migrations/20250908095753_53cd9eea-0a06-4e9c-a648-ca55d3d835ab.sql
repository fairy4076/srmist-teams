
-- Promote a specific SRMIST account to admin by email
-- Safely upsert a profile row and set role='admin'

with target_user as (
  select
    u.id,
    coalesce(u.raw_user_meta_data->>'full_name', 'User') as full_name
  from auth.users u
  where lower(u.email) = lower('fb4502@srmist.edu.in')
)
insert into public.profiles (id, full_name, role)
select id, full_name, 'admin'
from target_user
on conflict (id) do update
  set role = 'admin',
      updated_at = now();
