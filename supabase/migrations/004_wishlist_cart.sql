-- Add colors to products
alter table public.products add column if not exists colors text[];

update public.products set colors = array['Black', 'White', 'Navy', 'Grey'] where colors is null and category in ('Men', 'Women', 'Clothing');
update public.products set colors = array['Black', 'White', 'Navy', 'Pink', 'Grey'] where colors is null and category = 'Kids';
update public.products set colors = array['Silver', 'Gold', 'Rose Gold'] where colors is null and (material = 'Silver' or subcategory = 'Jewelry');
update public.products set colors = array['One'] where colors is null;

-- Wishlists table
create table if not exists public.wishlists (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles on delete cascade not null,
  product_id uuid references public.products on delete cascade not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(user_id, product_id)
);

alter table public.wishlists enable row level security;

create policy "Users can view own wishlist"
  on public.wishlists for select
  using (auth.uid() = user_id);

create policy "Users can insert own wishlist"
  on public.wishlists for insert
  with check (auth.uid() = user_id);

create policy "Users can delete own wishlist"
  on public.wishlists for delete
  using (auth.uid() = user_id);

-- Carts table
create table if not exists public.carts (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles on delete cascade not null,
  product_id uuid references public.products on delete cascade not null,
  quantity integer not null default 1 check (quantity > 0),
  size text,
  color text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create unique index carts_user_product_size_color_idx on public.carts
  (user_id, product_id, coalesce(size, ''), coalesce(color, ''));

alter table public.carts enable row level security;

create policy "Users can view own cart"
  on public.carts for select
  using (auth.uid() = user_id);

create policy "Users can insert own cart"
  on public.carts for insert
  with check (auth.uid() = user_id);

create policy "Users can update own cart"
  on public.carts for update
  using (auth.uid() = user_id);

create policy "Users can delete own cart"
  on public.carts for delete
  using (auth.uid() = user_id);

-- Addresses table
create table if not exists public.addresses (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles on delete cascade not null,
  full_name text not null,
  email text not null,
  phone text not null,
  street text not null,
  suburb text,
  city text not null,
  province text not null,
  postal_code text not null,
  is_default boolean default false not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.addresses enable row level security;

create policy "Users can view own addresses"
  on public.addresses for select
  using (auth.uid() = user_id);

create policy "Users can insert own addresses"
  on public.addresses for insert
  with check (auth.uid() = user_id);

create policy "Users can update own addresses"
  on public.addresses for update
  using (auth.uid() = user_id);

create policy "Users can delete own addresses"
  on public.addresses for delete
  using (auth.uid() = user_id);

-- Add order_number and delivery fields to orders
alter table public.orders
  add column if not exists order_number text,
  add column if not exists delivery_address jsonb,
  add column if not exists delivery_method text;

-- Backfill order_number for existing orders
update public.orders
set order_number = 'OS-' || to_char(created_at, 'YYYY') || '-' || substr(id::text, 1, 5)
where order_number is null;
