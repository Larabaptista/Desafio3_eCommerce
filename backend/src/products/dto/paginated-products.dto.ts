import { Product } from '../../entities/product.entity';

export class PaginatedProductsDto {
  products: Product[];
  total: number;
  totalPages: number;
  current: number;
}
