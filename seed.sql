-- Desativar temporariamente as restrições de chave estrangeira
ALTER TABLE products DROP CONSTRAINT IF EXISTS "FK_products_categoryId_categories_id";

-- Limpar sequências existentes
TRUNCATE categories, products RESTART IDENTITY CASCADE;

-- Inserir categorias mantendo os IDs
INSERT INTO categories (id, name, "imageUrl") VALUES (1, 'Dining', 'https://picsum.photos/400/400?random=dining');
INSERT INTO categories (id, name, "imageUrl") VALUES (2, 'Living', 'https://picsum.photos/400/400?random=living');
INSERT INTO categories (id, name, "imageUrl") VALUES (3, 'Bedroom', 'https://picsum.photos/400/400?random=bedroom');

-- Ajustar a sequência de ID das categorias
SELECT setval('categories_id_seq', (SELECT MAX(id) FROM categories));

-- Inserir produtos mantendo os IDs
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (1, 
                        'Syltherine', 
                        'Stylish cafe chair', 
                        2500000, 
                        3500000, 
                        '-30%', 
                        false, 
                        ARRAY['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center'], 
                        1);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (2, 
                        'Leviosa', 
                        'Stylish cafe chair', 
                        2500000, 
                        NULL, 
                        NULL, 
                        true, 
                        ARRAY['https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center'], 
                        1);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (3, 
                        'Respira', 
                        'Outdoor bar table and stool', 
                        5000000, 
                        NULL, 
                        NULL, 
                        true, 
                        ARRAY['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center'], 
                        1);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (4, 
                        'Elegance Table', 
                        'Modern dining table', 
                        8500000, 
                        NULL, 
                        NULL, 
                        false, 
                        ARRAY['https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center'], 
                        1);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (5, 
                        'Royal Chair', 
                        'Luxury dining chair set', 
                        3200000, 
                        4000000, 
                        '-20%', 
                        false, 
                        ARRAY['https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center'], 
                        1);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (6, 
                        'Lolito', 
                        'Luxury big sofa', 
                        7000000, 
                        14000000, 
                        '-50%', 
                        false, 
                        ARRAY['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center'], 
                        2);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (7, 
                        'Comfort Sofa', 
                        'Modern 3-seater sofa', 
                        12000000, 
                        NULL, 
                        NULL, 
                        true, 
                        ARRAY['https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center'], 
                        2);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (8, 
                        'Coffee Table Pro', 
                        'Glass top coffee table', 
                        2800000, 
                        NULL, 
                        NULL, 
                        false, 
                        ARRAY['https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center'], 
                        2);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (9, 
                        'TV Stand Elite', 
                        'Modern TV entertainment unit', 
                        4500000, 
                        5500000, 
                        '-18%', 
                        false, 
                        ARRAY['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center'], 
                        2);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (10, 
                        'Armchair Deluxe', 
                        'Comfortable reading chair', 
                        3800000, 
                        NULL, 
                        NULL, 
                        true, 
                        ARRAY['https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center'], 
                        2);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (11, 
                        'Pingky', 
                        'Cute bed set', 
                        7000000, 
                        14000000, 
                        '-50%', 
                        false, 
                        ARRAY['https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center'], 
                        3);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (12, 
                        'Dream Bed', 
                        'King size luxury bed', 
                        15000000, 
                        NULL, 
                        NULL, 
                        true, 
                        ARRAY['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center'], 
                        3);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (13, 
                        'Night Lamp Pro', 
                        'Modern bedside lamp', 
                        850000, 
                        NULL, 
                        NULL, 
                        false, 
                        ARRAY['https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&h=400&fit=crop&crop=center'], 
                        3);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (14, 
                        'Wardrobe Supreme', 
                        'Large bedroom wardrobe', 
                        8900000, 
                        11000000, 
                        '-19%', 
                        false, 
                        ARRAY['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center'], 
                        3);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (15, 
                        'Dresser Elite', 
                        'Elegant bedroom dresser', 
                        4200000, 
                        NULL, 
                        NULL, 
                        true, 
                        ARRAY['https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&h=400&fit=crop&crop=center'], 
                        3);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (16, 
                        'Classic Dining Chair', 
                        'Traditional wooden chair', 
                        1800000, 
                        NULL, 
                        NULL, 
                        false, 
                        ARRAY['https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center'], 
                        1);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (17, 
                        'Modern Dining Set', 
                        'Contemporary dining furniture', 
                        12000000, 
                        15000000, 
                        '-20%', 
                        false, 
                        ARRAY['https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center'], 
                        1);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (18, 
                        'Vintage Table', 
                        'Antique style dining table', 
                        9500000, 
                        NULL, 
                        NULL, 
                        true, 
                        ARRAY['https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center'], 
                        1);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (19, 
                        'Bar Stool Set', 
                        'Modern bar stools', 
                        3200000, 
                        NULL, 
                        NULL, 
                        false, 
                        ARRAY['https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center'], 
                        1);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (20, 
                        'Dining Bench', 
                        'Comfortable dining bench', 
                        2800000, 
                        3500000, 
                        '-20%', 
                        false, 
                        ARRAY['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center'], 
                        1);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (21, 
                        'Counter Height Table', 
                        'High dining table', 
                        7200000, 
                        NULL, 
                        NULL, 
                        true, 
                        ARRAY['https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&h=400&fit=crop&crop=center'], 
                        1);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (22, 
                        'Dining Cabinet', 
                        'Storage cabinet for dining room', 
                        5400000, 
                        NULL, 
                        NULL, 
                        false, 
                        ARRAY['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center'], 
                        1);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (23, 
                        'Rustic Dining Chair', 
                        'Country style chair', 
                        2100000, 
                        2800000, 
                        '-25%', 
                        false, 
                        ARRAY['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center'], 
                        1);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (24, 
                        'Glass Dining Table', 
                        'Modern glass top table', 
                        8900000, 
                        NULL, 
                        NULL, 
                        true, 
                        ARRAY['https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center'], 
                        1);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (25, 
                        'Dining Room Sideboard', 
                        'Elegant sideboard', 
                        6700000, 
                        NULL, 
                        NULL, 
                        false, 
                        ARRAY['https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center'], 
                        1);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (26, 
                        'Folding Dining Chair', 
                        'Space-saving chair', 
                        1600000, 
                        2000000, 
                        '-20%', 
                        false, 
                        ARRAY['https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center'], 
                        1);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (27, 
                        'Sectional Sofa', 
                        'Large sectional sofa', 
                        18000000, 
                        NULL, 
                        NULL, 
                        true, 
                        ARRAY['https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center'], 
                        2);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (28, 
                        'Recliner Chair', 
                        'Comfortable reclining chair', 
                        4800000, 
                        6000000, 
                        '-20%', 
                        false, 
                        ARRAY['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center'], 
                        2);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (29, 
                        'Side Table', 
                        'Modern side table', 
                        1800000, 
                        NULL, 
                        NULL, 
                        false, 
                        ARRAY['https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center'], 
                        2);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (30, 
                        'Ottoman', 
                        'Storage ottoman', 
                        2200000, 
                        NULL, 
                        NULL, 
                        true, 
                        ARRAY['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center'], 
                        2);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (31, 
                        'Console Table', 
                        'Entry console table', 
                        3600000, 
                        4500000, 
                        '-20%', 
                        false, 
                        ARRAY['https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center'], 
                        2);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (32, 
                        'Bookshelf', 
                        'Tall wooden bookshelf', 
                        5200000, 
                        NULL, 
                        NULL, 
                        false, 
                        ARRAY['https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center'], 
                        2);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (33, 
                        'Floor Lamp', 
                        'Modern floor lamp', 
                        1400000, 
                        NULL, 
                        NULL, 
                        true, 
                        ARRAY['https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&h=400&fit=crop&crop=center'], 
                        2);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (34, 
                        'Accent Chair', 
                        'Stylish accent chair', 
                        3400000, 
                        4200000, 
                        '-19%', 
                        false, 
                        ARRAY['https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center'], 
                        2);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (35, 
                        'Magazine Rack', 
                        'Wooden magazine holder', 
                        800000, 
                        NULL, 
                        NULL, 
                        false, 
                        ARRAY['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center'], 
                        2);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (36, 
                        'Entertainment Center', 
                        'Large entertainment unit', 
                        8200000, 
                        NULL, 
                        NULL, 
                        true, 
                        ARRAY['https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center'], 
                        2);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (37, 
                        'Throw Pillow Set', 
                        'Decorative pillows', 
                        600000, 
                        800000, 
                        '-25%', 
                        false, 
                        ARRAY['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center'], 
                        2);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (38, 
                        'Platform Bed', 
                        'Modern platform bed frame', 
                        9800000, 
                        NULL, 
                        NULL, 
                        true, 
                        ARRAY['https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center'], 
                        3);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (39, 
                        'Chest of Drawers', 
                        'Tall chest with drawers', 
                        4600000, 
                        5500000, 
                        '-16%', 
                        false, 
                        ARRAY['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&h=400&fit=crop&crop=center'], 
                        3);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (40, 
                        'Vanity Table', 
                        'Bedroom vanity with mirror', 
                        5800000, 
                        NULL, 
                        NULL, 
                        false, 
                        ARRAY['https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center'], 
                        3);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (41, 
                        'Bedroom Bench', 
                        'Upholstered bedroom bench', 
                        2600000, 
                        NULL, 
                        NULL, 
                        true, 
                        ARRAY['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center'], 
                        3);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (42, 
                        'Full Length Mirror', 
                        'Standing bedroom mirror', 
                        1800000, 
                        2200000, 
                        '-18%', 
                        false, 
                        ARRAY['https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center'], 
                        3);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (43, 
                        'Bedroom Armoire', 
                        'Large bedroom storage', 
                        12000000, 
                        NULL, 
                        NULL, 
                        false, 
                        ARRAY['https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center'], 
                        3);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (44, 
                        'Table Lamp', 
                        'Bedside table lamp', 
                        980000, 
                        NULL, 
                        NULL, 
                        true, 
                        ARRAY['https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&h=400&fit=crop&crop=center'], 
                        3);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (45, 
                        'Jewelry Box', 
                        'Wooden jewelry organizer', 
                        780000, 
                        950000, 
                        '-18%', 
                        false, 
                        ARRAY['https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center'], 
                        3);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (46, 
                        'Bedroom Chair', 
                        'Comfortable reading chair', 
                        3200000, 
                        NULL, 
                        NULL, 
                        false, 
                        ARRAY['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center'], 
                        3);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (47, 
                        'Storage Trunk', 
                        'Bedroom storage trunk', 
                        2400000, 
                        NULL, 
                        NULL, 
                        true, 
                        ARRAY['https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center'], 
                        3);
INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (48, 
                        'Ceiling Fan', 
                        'Bedroom ceiling fan with light', 
                        1600000, 
                        2000000, 
                        '-20%', 
                        false, 
                        ARRAY['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center','https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center'], 
                        3);

-- Ajustar a sequência de ID dos produtos
SELECT setval('products_id_seq', (SELECT MAX(id) FROM products));

-- Reativar as restrições de chave estrangeira
ALTER TABLE products ADD CONSTRAINT "FK_products_categoryId_categories_id" FOREIGN KEY ("categoryId") REFERENCES categories(id);
