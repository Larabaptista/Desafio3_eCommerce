// src/products/products.controller.ts
import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { ProductsService } from './products.service';
import { PaginatedProductsDto } from './dto/paginated-products.dto';
import { Product } from '../entities/product.entity';

@Controller('products')
export class ProductsController {
  constructor(private readonly productService: ProductsService) {}

  @Get('/all')
  async findAllProducts(
    @Query('page') page: string,
    @Query('perPage') perPage: string,
    @Query('sort') sort: string,
    @Query('filter') filter: string,
  ): Promise<PaginatedProductsDto> {
    const perPageNum = parseInt(perPage) || 8;
    const pageNum = parseInt(page) || 1;
    return this.productService.findAllPaginated(
      pageNum,
      perPageNum,
      sort,
      filter,
    );
  }

  @Get('/category/:category')
  async findAllProductByCategory(
    @Param('category') cat: string,
    @Query('count') count: string,
    @Query('page') page: string,
  ): Promise<PaginatedProductsDto> {
    const countNum = parseInt(count) || 16;
    const pageNum = parseInt(page) || 1;
    return this.productService.findAllByCategory(cat, pageNum, countNum);
  }

  @Get(':id')
  async getById(@Param('id', ParseIntPipe) id: number): Promise<Product> {
    return this.productService.findOne(id);
  }
}
