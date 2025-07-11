-- Inserindo Categorias
INSERT INTO categories (name, "imageUrl") VALUES ('Living Room', 'https://picsum.photos/400/400?random=modernlivingroom_0');
INSERT INTO categories (name, "imageUrl") VALUES ('Dining Room', 'https://picsum.photos/400/400?random=moderndiningroom_0');
INSERT INTO categories (name, "imageUrl") VALUES ('Bedroom', 'https://picsum.photos/400/400?random=modernbedroom_0');

-- Inserindo Produtos

INSERT INTO products (name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId")
VALUES (
    'Modern Sofa',
    'Comfortable modern sofa for your living room',
    1299.99,
    1499.99,
    '-15%',
    false,
    ARRAY['https://picsum.photos/400/400?random=modernsofa_0', 'https://picsum.photos/400/400?random=modernsofa_1', 'https://picsum.photos/400/400?random=modernsofa_2'],
    1
);
