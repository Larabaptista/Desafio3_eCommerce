// backend/src/products/dto/update-product.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateProductDto } from './create-product.dto';

// PartialType torna todas as propriedades de CreateProductDto opcionais
export class UpdateProductDto extends PartialType(CreateProductDto) {}