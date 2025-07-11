// src/scripts/generate-seed.ts
import { ImageService } from '../services/image.service';
import * as fs from 'fs';
import * as path from 'path';

async function generateSeed() {
    try {
        let seedSQL = `-- Inserindo Categorias\n`;

        // Gerar imagens para categorias
        const categories = [
            { name: 'Living Room', query: 'modern living room' },
            { name: 'Dining Room', query: 'modern dining room' },
            { name: 'Bedroom', query: 'modern bedroom' }
        ];

        for (const category of categories) {
            const imageUrl = await ImageService.getUnsplashImage(category.query);
            seedSQL += `INSERT INTO categories (name, "imageUrl") VALUES ('${category.name}', '${imageUrl}');\n`;
        }

        // Gerar imagens para produtos
        const products = [
            { 
                name: 'Modern Sofa',
                description: 'Comfortable modern sofa for your living room',
                price: 1299.99,
                oldPrice: 1499.99,
                discountText: '-15%',
                isNew: false,
                query: 'modern sofa',
                categoryId: 1
            },
            // ... adicione outros produtos aqui
        ];

        seedSQL += `\n-- Inserindo Produtos\n`;
        for (const product of products) {
            const images = await Promise.all([
                ImageService.getUnsplashImage(product.query, 400, 400, 0),
                ImageService.getUnsplashImage(product.query, 400, 400, 1),
                ImageService.getUnsplashImage(product.query, 400, 400, 2)
            ]);

            seedSQL += `
INSERT INTO products (name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId")
VALUES (
    '${product.name}',
    '${product.description}',
    ${product.price},
    ${product.oldPrice || 'NULL'},
    ${product.discountText ? `'${product.discountText}'` : 'NULL'},
    ${product.isNew},
    ARRAY[${images.map(img => `'${img}'`).join(', ')}],
    ${product.categoryId}
);\n`;
        }

        // Salvar o SQL gerado
        fs.writeFileSync(path.join(__dirname, '../../seed.sql'), seedSQL);
        console.log('Seed SQL gerado com sucesso!');

    } catch (error) {
        console.error('Erro ao gerar seed:', error);
    }
}

generateSeed();

