
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from '../entities/product.entity';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly repo: Repository<Product>,
  ) {}

  async findAllPaginated(
    page: number,
    perPage: number,
    sort?: string,
    filter?: string,
  ) {
    const skip = (page - 1) * perPage;

    let qb = this.repo.createQueryBuilder('product');

    // Filtro opcional (exemplo básico por nome)
    if (filter) {
      qb = qb.where('LOWER(product.name) LIKE :filter', {
        filter: `%${filter.toLowerCase()}%`,
      });
    }

    // Ordenação opcional
    if (sort) {
      qb = qb.orderBy(`product.${sort}`, 'ASC');
    } else {
      qb = qb.orderBy('product.id', 'ASC');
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

  async findAllByCategory(cat: string, page: number, count: number) {
    const skip = (page - 1) * count;

    const qb = this.repo
      .createQueryBuilder('product')
      .where(
        'LOWER(:cat) = ANY(SELECT LOWER(c) FROM unnest(product.category) AS c)',
        { cat: cat.toLowerCase() },
      )
      .skip(skip)
      .take(count)
      .orderBy('RANDOM()');

    const [products, total] = await qb.getManyAndCount();

    return {
      products,
      total,
      totalPages: Math.ceil(total / count),
      current: page,
    };
  }

  async findOne(id: number): Promise<Product> {
    const product = await this.repo.findOneBy({ id });
    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    return product;
  }
}
