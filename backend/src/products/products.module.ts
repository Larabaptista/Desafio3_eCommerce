import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { Product } from '../entities/product.entity'; // Caminho CORRETO para a entidade na pasta 'src/entities'!
import { Category } from '../entities/category.entity'; // Caminho CORRETO para a entidade na pasta 'src/entities'!

@Module({
  imports: [TypeOrmModule.forFeature([Product, Category])], // Registra as entidades Product e Category
  controllers: [ProductsController],
  providers: [ProductsService],
  exports: [ProductsService]
})
export class ProductsModule {}