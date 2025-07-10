// backend/src/products/products.controller.ts

import { Controller, Get, Param, Query, NotFoundException, DefaultValuePipe, ParseIntPipe } from '@nestjs/common';
import { ProductsService } from './products.service';
import { Product } from '../entities/product.entity'; // Caminho correto para Product

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get() // GET /products?page=1&perPage=16&sort=name&filter=sofa&categoryId=UUID
  async findAllPaginated(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number = 1,
    @Query('perPage', new DefaultValuePipe(16), ParseIntPipe) perPage: number = 16,
    @Query('sort') sort?: string,
    @Query('filter') filter?: string,
    @Query('categoryId') categoryId?: string, // Pega o categoryId da query string
  ) {
    // Você pode adicionar validação para 'sort' e 'filter' aqui
    return this.productsService.findAllPaginated(page, perPage, sort, filter, categoryId);
  }

  @Get(':id') // GET /products/:id
  async findOne(@Param('id') id: number): Promise<Product> { // Mude o tipo para 'string'
    try {
      return await this.productsService.findOne(id);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw new NotFoundException(error.message);
      }
      throw error;
    }
  }
}