import { createConnection } from 'typeorm';
import * as fs from 'fs';

async function migrateSqliteToPostgres() {
    // Conectar ao SQLite
    const sqliteConnection = await createConnection({
        type: 'sqlite',
        database: 'database.sqlite',
        entities: [__dirname + '/../**/*.entity{.ts,.js}'],
        synchronize: false,
    });

    
    const categories = await sqliteConnection.query('SELECT * FROM categories');
    const products = await sqliteConnection.query('SELECT * FROM products');

    let sql = '-- Desativar temporariamente as restrições de chave estrangeira\n';
    sql += 'ALTER TABLE products DROP CONSTRAINT IF EXISTS "FK_products_categoryId_categories_id";\n\n';
    
    sql += '-- Limpar sequências existentes\n';
    sql += 'TRUNCATE categories, products RESTART IDENTITY CASCADE;\n\n';

    sql += '-- Inserir categorias mantendo os IDs\n';
    for (const cat of categories) {
        sql += `INSERT INTO categories (id, name, "imageUrl") VALUES (${cat.id}, '${cat.name.replace(/'/g, "''")}', '${cat.imageUrl ? cat.imageUrl.replace(/'/g, "''") : ''}');\n`;
    }
    
    sql += '\n-- Ajustar a sequência de ID das categorias\n';
    sql += `SELECT setval('categories_id_seq', (SELECT MAX(id) FROM categories));\n\n`;

    sql += '-- Inserir produtos mantendo os IDs\n';
    for (const prod of products) {
        let imagesArray = [];
        if (typeof prod.images === 'string') {
            imagesArray = prod.images.split(',').map(img => img.trim());
        } else if (Array.isArray(prod.images)) {
            imagesArray = prod.images;
        }
        
        const imagesSQL = imagesArray.length > 0 
            ? `ARRAY['${imagesArray.map(img => String(img).replace(/'/g, "''")).join("','")}']`
            : 'ARRAY[]::text[]';

        sql += `INSERT INTO products (id, name, description, price, "oldPrice", "discountText", "isNew", images, "categoryId") 
                VALUES (${prod.id}, 
                        '${prod.name.replace(/'/g, "''")}', 
                        '${prod.description ? prod.description.replace(/'/g, "''") : ''}', 
                        ${prod.price}, 
                        ${prod.oldPrice || 'NULL'}, 
                        ${prod.discountText ? `'${prod.discountText.replace(/'/g, "''")}'` : 'NULL'}, 
                        ${prod.isNew ? 'true' : 'false'}, 
                        ${imagesSQL}, 
                        ${prod.categoryId});\n`;
    }

    sql += '\n-- Ajustar a sequência de ID dos produtos\n';
    sql += `SELECT setval('products_id_seq', (SELECT MAX(id) FROM products));\n\n`;

    sql += '-- Reativar as restrições de chave estrangeira\n';
    sql += 'ALTER TABLE products ADD CONSTRAINT "FK_products_categoryId_categories_id" FOREIGN KEY ("categoryId") REFERENCES categories(id);\n';

    fs.writeFileSync('../seed.sql', sql);
    console.log('Arquivo seed.sql gerado com sucesso!');

    await sqliteConnection.close();
}

migrateSqliteToPostgres().catch(console.error);
