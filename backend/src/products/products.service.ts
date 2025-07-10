// backend/src/products/products.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from '../entities/product.entity'; // Certifique-se de que o caminho está correto
import { Category } from '../entities/category.entity'; // Pode precisar importar se Product tem relação ManyToOne com Category

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly repo: Repository<Product>,
    // @InjectRepository(Category) // Injete Category aqui SE for usar categoryRepository neste service
    // private readonly categoryRepo: Repository<Category>,
  ) {}

  // ... (seus métodos findAllPaginated aqui) ...

  async findAllPaginated(
    page: number,
    perPage: number,
    sort?: string,
    filter?: string,
    categoryId?: string, // Adicione categoryId para filtrar na paginação geral
  ) {
    const skip = (page - 1) * perPage;

    let qb = this.repo.createQueryBuilder('product')
      .leftJoinAndSelect('product.category', 'category'); // Inclui a relação de categoria

    // Filtro opcional por nome
    if (filter) {
      qb = qb.where('LOWER(product.name) LIKE :filter', {
        filter: `%${filter.toLowerCase()}%`,
      });
    }

    // Filtro opcional por categoria (se um categoryId for fornecido)
    if (categoryId) {
      // Se já houver um 'where' (por filtro), use 'andWhere'. Senão, use 'where'.
      qb = filter ? qb.andWhere('product.categoryId = :categoryId', { categoryId }) : qb.where('product.categoryId = :categoryId', { categoryId });
    }

    // Ordenação opcional
    if (sort) {
      qb = qb.orderBy(`product.${sort}`, 'ASC'); // Você pode querer 'DESC' também dependendo do 'sort'
    } else {
      qb = qb.orderBy('product.id', 'ASC'); // Ordem padrão
    }

    qb = qb.skip(skip).take(perPage);

    const [products, total] = await qb.getManyAndCount();

    return {
      products,
      total,
      totalPages: Math.ceil(total / perPage),
      current: page,
    };
  }

  // Removendo findAllByCategory temporariamente para focar na findAllPaginated com filtro de categoria
  // Pois o findAllPaginated pode cobrir esse caso, simplificando os endpoints.
  // async findAllByCategory(cat: string, page: number, count: number) {
  //   const skip = (page - 1) * count;

  //   const qb = this.repo
  //     .createQueryBuilder('product')
  //     .where(
  //       'LOWER(:cat) = ANY(SELECT LOWER(c) FROM unnest(product.category) AS c)',
  //       { cat: cat.toLowerCase() },
  //     )
  //     .skip(skip)
  //     .take(count)
  //     .orderBy('RANDOM()'); // Cuidado com RANDOM() em produção para performance e ordem esperada

  //   const [products, total] = await qb.getManyAndCount();

  //   return {
  //     products,
  //     total,
  //     totalPages: Math.ceil(total / count),
  //     current: page,
  //   };
  // }


  async findOne(id: number): Promise<Product> { // <--- Mude 'number' para 'string'
    const product = await this.repo.findOne({
      where: { id },
      relations: ['category'], // <--- Adicione isto para carregar os dados da categoria junto
    });
    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    return product;
  }
}