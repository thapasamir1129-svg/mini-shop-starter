-- Demo products for the practice shop. Run this after the migration.
-- Running it again resets these products to the values below.

begin;

insert into public.products (slug, name, description, price_paisa, choice_name, sort_order) values
  ('dhaka-tote-bag', 'Dhaka fabric tote bag', 'A tote bag made with Dhaka fabric. Pick one of 2 colours.', 85000, 'Colour', 1),
  ('felt-coasters', 'Handmade felt coasters, set of 4', 'Four handmade felt coasters, sold as one set.', 45000, null, 2),
  ('lokta-notebook', 'Lokta paper notebook', 'A notebook made with lokta paper. Pick a plain or printed cover.', 35000, 'Cover', 3)
on conflict (slug) do update set
  name = excluded.name,
  description = excluded.description,
  price_paisa = excluded.price_paisa,
  choice_name = excluded.choice_name,
  sort_order = excluded.sort_order,
  active = true;

insert into public.product_variants (product_id, label, stock, image_path, image_alt, sort_order)
select products.id, choice.label, choice.stock, choice.image_path, choice.image_alt, choice.sort_order
from (values
  ('dhaka-tote-bag', 'Orange', 5, '/products/tote-orange.webp', 'Orange patterned fabric bag with short round handles', 1),
  ('dhaka-tote-bag', 'Red', 0, '/products/tote-red.webp', 'Red striped fabric bag lying on paving stones', 2),
  ('felt-coasters', 'Standard', 8, '/products/coasters.webp', 'Handmade round coasters beside a cup of coffee and an open book', 1),
  ('lokta-notebook', 'Plain', 6, '/products/notebook-plain.webp', 'Closed notebook with a plain black cover', 1),
  ('lokta-notebook', 'Printed', 2, '/products/notebook-printed.webp', 'Closed notebook with a blue and purple patterned cover', 2)
) as choice (slug, label, stock, image_path, image_alt, sort_order)
join public.products on products.slug = choice.slug
on conflict (product_id, label) do update set
  stock = excluded.stock,
  image_path = excluded.image_path,
  image_alt = excluded.image_alt,
  sort_order = excluded.sort_order,
  active = true;

commit;

-- You should see 5 rows.
select products.name, product_variants.label, products.price_paisa / 100 as price_npr, product_variants.stock
from public.products
join public.product_variants on product_variants.product_id = products.id
order by products.sort_order, product_variants.sort_order;
