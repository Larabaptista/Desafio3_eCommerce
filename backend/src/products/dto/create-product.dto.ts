// backend/src/products/dto/create-product.dto.ts
import { IsString, IsNumber, IsOptional, IsBoolean, IsArray, IsUrl, IsNotEmpty, IsDecimal } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateProductDto {
  @IsNotEmpty({ message: 'O nome do produto não pode ser vazio.' })
  @IsString({ message: 'O nome do produto deve ser uma string.' })
  name: string;

  @IsNotEmpty({ message: 'A descrição do produto não pode ser vazia.' })
  @IsString({ message: 'A descrição do produto deve ser uma string.' })
  description: string;

  @IsNotEmpty({ message: 'O preço do produto não pode ser vazio.' })
  @IsNumber({}, { message: 'O preço do produto deve ser um número.' })
  @Type(() => Number) // Garante que o valor é transformado para Number
  price: number;

  @IsOptional()
  @IsNumber({}, { message: 'O preço antigo do produto deve ser um número, se fornecido.' })
  @Type(() => Number)
  oldPrice?: number;

  @IsOptional()
  @IsString({ message: 'O texto de desconto deve ser uma string, se fornecido.' })
  discountText?: string;

  @IsOptional()
  @IsBoolean({ message: 'O campo "isNew" deve ser um booleano, se fornecido.' })
  isNew?: boolean;

  @IsOptional()
  @IsArray({ message: 'As imagens devem ser um array.' })
  @IsString({ each: true, message: 'Cada URL de imagem deve ser uma string.' })
  @IsUrl({}, { each: true, message: 'Cada URL de imagem deve ser uma URL válida.' })
  images?: string[]; // Array de URLs de imagens

  @IsOptional()
  @IsNumber({}, { message: 'O ID da categoria deve ser um número, se fornecido.' })
  @Type(() => Number)
  categoryId?: number; // Para associar a uma categoria existente
}