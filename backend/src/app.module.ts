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
      port: 5433, // Porta mapeada no docker-compose
      username: 'postgres',
      password: '1234567',
      database: 'mydatabase', // Nome do banco definido no docker-compose
      entities: [Product, Category], // Indique explicitamente suas entidades
      synchronize: true, // true em desenvolvimento para criar tabelas automaticamente
    }),
    ProductsModule, // <--- Adicione o ProductsModule aos imports
    CategoriesModule, // <--- Adicione o CategoriesModule aos imports
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {
}