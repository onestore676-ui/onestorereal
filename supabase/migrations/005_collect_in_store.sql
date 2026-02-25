-- Add collect in store fields to orders
alter table public.orders
  add column if not exists collect_in_store boolean default false not null,
  add column if not exists store_name text,
  add column if not exists store_address text;
