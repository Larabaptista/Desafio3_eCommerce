import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module';
import { CategoriesModule } from './categories/categories.module';
import { Product } from './entities/product.entity'; // <-- Caminho CERTO! 
import { Category } from './entities/category.entity'; // <-- Caminho CERTO!
import { SeedService } from './services/seed.service';
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // Torna o ConfigModule disponível globalmente
      envFilePath: '.env', // Aponta para o arquivo .env
    }),
    TypeOrmModule.forRoot({
      type: 'sqlite', // SQLite temporário
      database: 'database.sqlite', // Arquivo local
      entities: [Product, Category], // Indique explicitamente suas entidades
      synchronize: true, // true em desenvolvimento para criar tabelas automaticamente
    }),
    TypeOrmModule.forFeature([Product, Category]), // Adicionar para o SeedService
    ProductsModule, // <--- Adicione o ProductsModule aos imports
    CategoriesModule, // <--- Adicione o CategoriesModule aos imports
  ],
  controllers: [AppController],
  providers: [AppService, SeedService],
})
export class AppModule {
} 