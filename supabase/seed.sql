-- NutraStation Seed Data
-- Seed: seed.sql

-- 1. Categories
insert into categories (slug, name, description, sort_order, is_active) values
('nutraglow', 'NutraGlow', 'Natural face masks and ubtans for clear, glowing skin. Mix with rose water, milk or yogurt.', 1, true),
('nutrahealth', 'NutraHealth', 'Organic powders, capsules and teas for everyday wellness.', 2, true),
('nutracare', 'NutraCare', 'NutraCare is coming soon.', 3, true),
('combos', 'Combos', 'Gift boxes of five at one price, with free delivery.', 4, true)
on conflict (slug) do nothing;

-- 2. Hero Slides
insert into hero_slides (eyebrow, title, subtitle, cta_label, cta_href, image_url, sort_order, is_active) values
('NutraGlow · from Rs 299', 'Glow that grows from the earth', 'Ubtans and clay masks made in Pakistan from whole natural ingredients.', 'Shop NutraGlow', '/collections/nutraglow', '/hero/slide-1-nutraglow.jpg', 1, true),
('NutraHealth · from Rs 349', 'Superfoods for every day', 'Organic turmeric, ginger, beetroot, moringa and herbal tea.', 'Shop NutraHealth', '/collections/nutrahealth', '/hero/slide-2-nutrahealth.jpg', 2, true),
('Combos · save up to 33%', 'Five favourites, one box', '5 Shades of Glow and 5 Roots of Wellness, Rs 1,999 each with free delivery.', 'Shop combos', '/collections/combos', '/hero/slide-3-combos.jpg', 3, true);

-- 3. Discount Codes
insert into discount_codes (code, type, value, is_active) values
('NUTRA10', 'percent', 10, true),
('GLOW200', 'fixed', 200, true)
on conflict (code) do nothing;
