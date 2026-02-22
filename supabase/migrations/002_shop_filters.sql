-- Add filter columns for shop
alter table public.products
  add column if not exists store text,
  add column if not exists material text,
  add column if not exists sizes text[],
  add column if not exists subcategory text;

-- Normalize category for Kids
update public.products set category = 'Kids' where category = 'Kidswear';

-- Update existing products with filter values
update public.products set
  store = case name
    when 'Classic Oxford Shirt' then 'Everlane'
    when 'Cashmere Sweater' then 'COS'
    when 'Kids Hoodie' then 'Patagonia'
    when 'Linen Blazer' then 'Zara'
    when 'Chino Trousers' then 'Everlane'
    when 'Silk Midi Dress' then 'Reformation'
    when 'Striped Kids Tee' then 'Patagonia'
    when 'Essential Tee' then 'Uniqlo'
    else 'OneStore'
  end,
  material = case name
    when 'Classic Oxford Shirt' then 'Cotton'
    when 'Cashmere Sweater' then 'Cashmere'
    when 'Kids Hoodie' then 'Cotton'
    when 'Linen Blazer' then 'Linen'
    when 'Chino Trousers' then 'Cotton'
    when 'Silk Midi Dress' then 'Silk'
    when 'Striped Kids Tee' then 'Cotton'
    when 'Essential Tee' then 'Cotton'
    else 'Mixed'
  end,
  sizes = case name
    when 'Classic Oxford Shirt' then array['S','M','L','XL']
    when 'Cashmere Sweater' then array['XS','S','M','L']
    when 'Kids Hoodie' then array['4','6','8','10','12']
    when 'Linen Blazer' then array['S','M','L','XL']
    when 'Chino Trousers' then array['28','30','32','34']
    when 'Silk Midi Dress' then array['XS','S','M','L']
    when 'Striped Kids Tee' then array['2','4','6','8']
    when 'Essential Tee' then array['XS','S','M','L','XL']
    else array['One Size']
  end,
  subcategory = case name
    when 'Classic Oxford Shirt' then 'Shirts'
    when 'Cashmere Sweater' then 'Knitwear'
    when 'Kids Hoodie' then 'Tops'
    when 'Linen Blazer' then 'Formal'
    when 'Chino Trousers' then 'Trousers'
    when 'Silk Midi Dress' then 'Dresses'
    when 'Striped Kids Tee' then 'Tops'
    when 'Essential Tee' then 'Shirts'
    else 'General'
  end
where store is null;

-- Add more products with varied filter values for richer filtering
insert into public.products (name, description, price, image_url, category, store, material, sizes, subcategory) values
  ('Leather Ankle Boots', 'Smooth leather. Block heel, side zip.', 245.00, 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600', 'Women', 'COS', 'Leather', array['36','37','38','39','40'], 'Shoes'),
  ('Silver Pendant Necklace', '925 sterling silver. Minimal pendant.', 78.00, 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600', 'Women', 'Mejuri', 'Silver', array['One Size'], 'Jewelry'),
  ('Wool Suit Jacket', 'Italian wool. Fully lined, two-button.', 389.00, 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600', 'Men', 'Suitsupply', 'Wool', array['38','40','42','44'], 'Formal'),
  ('Eau de Parfum', 'Woody floral. 50ml.', 125.00, 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600', 'Beauty', 'Aesop', null, array['50ml'], 'Fragrances'),
  ('Canvas Sneakers', 'Organic canvas. Rubber sole.', 89.00, 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600', 'Men', 'Everlane', 'Canvas', array['7','8','9','10','11','12'], 'Shoes'),
  ('Silk Scarf', 'Hand-rolled edges. 90x90cm.', 95.00, 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=600', 'Women', 'COS', 'Silk', array['One Size'], 'Accessories');
