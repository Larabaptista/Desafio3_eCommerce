import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from '../entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { PaginatedProductsDto } from './dto/paginated-products.dto';
// ...
@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
  ) {}
  

  async create(createProductDto: CreateProductDto): Promise<Product> {
    const product = this.productRepository.create(createProductDto);
    return this.productRepository.save(product);
  }

 async findAll(page: number = 1, perPage: number = 10, categoryId?: number): Promise<PaginatedProductsDto> {
  const skip = (page - 1) * perPage;
  const queryBuilder = this.productRepository.createQueryBuilder('product')
    .leftJoinAndSelect('product.category', 'category');

  if (categoryId) {
    queryBuilder.where('product.categoryId = :categoryId', { categoryId });
  }

  const [products, total] = await queryBuilder
    .take(perPage)
    .skip(skip)
    .getManyAndCount();

  const totalPages = Math.ceil(total / perPage);

  return {
    products, // Este é um array de Product, conforme esperado no DTO
    total,
    currentPage: page,
    perPage,
    totalPages,
  };
}

  async findOne(id: number): Promise<Product> { // Mude para 'number'
    const product = await this.productRepository.findOne({ where: { id }, relations: ['category'] }); // Carrega a categoria
    if (!product) {
      throw new NotFoundException(`Product with ID "${id}" not found`);
    }
    return product;
  }

  async update(id: number, updateProductDto: UpdateProductDto): Promise<Product> {
    const product = await this.findOne(id);
    Object.assign(product, updateProductDto);
    return this.productRepository.save(product);
  }

  async remove(id: number): Promise<void> {
    const result = await this.productRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Product with ID "${id}" not found`);
    }
  }
}