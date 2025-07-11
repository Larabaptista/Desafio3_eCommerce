
import { IsString, IsNotEmpty, IsOptional, IsUrl } from 'class-validator';
export class CreateCategoryDto {
  name: string;
  description: string;
  price: number;
  oldPrice?: number;
  discountText?: string;
  isNew?: boolean;
  images?: string[]; // Array de URLs
  categoryId?: number; // Para associar a uma categoria
}