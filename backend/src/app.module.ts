import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module';
import { CategoriesModule } from './categories/categories.module';
import { Product } from './entities/product.entity'; // <-- Caminho CERTO! 
import { Category } from './entities/category.entity'; // <-- Caminho CERTO!
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // Torna o ConfigModule disponível globalmente
      envFilePath: '.env', // Aponta para o arquivo .env
    }),
    TypeOrmModule.forRoot({
      type: 'postgres', // Ou 'mysql', 'mongodb', etc.
      host: 'localhost', // Endereço do seu banco de dados
      port: 5432, // Porta padrão do PostgreSQL
      username: 'ecommerce3desafio', // Seu usuário do PostgreSQL
      password: 'asicm2929', // Sua senha do PostgreSQL
      database: 'ecommerce_db', // Nome do seu banco de dados
       // --- ATUALIZAÇÃO AQUI ---
      entities: [Product, Category], // Indique explicitamente suas entidades
      synchronize: true, // true em desenvolvimento para criar tabelas automaticamente
      // autoLoadEntities: true, // Podemos remover isso ou deixar, mas 'entities' é mais explícito
      // --- FIM DA ATUALIZAÇÃO ---
    }),
    ProductsModule, // <--- Adicione o ProductsModule aos imports
    CategoriesModule, // <--- Adicione o CategoriesModule aos imports
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {
}