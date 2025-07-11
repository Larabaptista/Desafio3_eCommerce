-- Criar o banco de dados se não existir
CREATE DATABASE mydatabase;

-- Conectar ao banco de dados
\c mydatabase;

-- Criar a tabela de categorias se não existir
CREATE TABLE IF NOT EXISTS categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    "imageUrl" TEXT
);

-- Criar a tabela de produtos se não existir
CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    "oldPrice" DECIMAL(10,2),
    "discountText" VARCHAR(255),
    "isNew" BOOLEAN DEFAULT false,
    images TEXT[],
    "categoryId" INTEGER REFERENCES categories(id)
);
