-- Vendors table: links a user to a store they manage
create table if not exists public.vendors (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles on delete cascade not null unique,
  store_name text not null,
  status text not null default 'pending',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Auto-update updated_at
drop trigger if exists vendors_updated_at on public.vendors;
create trigger vendors_updated_at
  before update on public.vendors
  for each row execute function public.update_updated_at();

-- Enable RLS
alter table public.vendors enable row level security;

-- Vendors can view their own record
create policy "Vendors can view own record"
  on public.vendors for select
  using (auth.uid() = user_id);

-- Any authenticated user can apply to become a vendor
create policy "Authenticated users can insert vendor application"
  on public.vendors for insert
  with check (auth.uid() = user_id);

-- Vendors can update their own record
create policy "Vendors can update own record"
  on public.vendors for update
  using (auth.uid() = user_id);
