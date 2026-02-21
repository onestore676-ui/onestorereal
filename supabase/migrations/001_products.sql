-- Products table for OneStore
create table if not exists public.products (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  description text,
  price decimal(10, 2) not null,
  image_url text,
  category text
);

-- Enable RLS
alter table public.products enable row level security;

-- Allow public read access
create policy "Anyone can read products"
  on public.products
  for select
  using (true);

-- Seed some sample products
insert into public.products (name, description, price, image_url, category) values
  ('Classic Oxford Shirt', 'Crisp cotton oxford. Tailored fit, mother-of-pearl buttons.', 89.00, 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600', 'Men'),
  ('Cashmere Sweater', 'Soft blend. Relaxed fit, ribbed cuffs.', 165.00, 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600', 'Women'),
  ('Kids Hoodie', 'Organic cotton fleece. Kangaroo pocket, relaxed fit.', 45.00, 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=600', 'Kidswear'),
  ('Linen Blazer', 'Unstructured. Linen blend, year-round layer.', 189.00, 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600', 'Clothing'),
  ('Chino Trousers', 'Stretch cotton chino. Flat-front, slim leg.', 95.00, 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600', 'Men'),
  ('Silk Midi Dress', 'Lightweight silk. Bias cut, midi length.', 195.00, 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600', 'Women'),
  ('Striped Kids Tee', 'Soft jersey. Breathable cotton, relaxed fit.', 28.00, 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600', 'Kidswear'),
  ('Essential Tee', 'Organic cotton. Crew neck, versatile staple.', 42.00, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600', 'Clothing');
