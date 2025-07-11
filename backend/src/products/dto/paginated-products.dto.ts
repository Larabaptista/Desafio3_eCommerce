import { Product } from '../../entities/product.entity'; 

export class PaginatedProductsDto {
  products: Product[];
  total: number;
  currentPage: number;
  perPage: number;
  totalPages: number;
}