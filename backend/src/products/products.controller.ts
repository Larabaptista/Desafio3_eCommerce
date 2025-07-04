// backend/src/products/products.controller.ts
import { Controller, Get } from '@nestjs/common';
import { ProductsService } from './products.service';

@Controller('products') // O endpoint base para este controller será /products
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  findAll(): any[] {
    return this.productsService.findAll();
  }

  // Você pode adicionar um método para buscar um produto por ID depois, por exemplo:
  // @Get(':id')
  // findOne(@Param('id') id: string): any {
  //   return this.productsService.findOne(+id);
  // }
}