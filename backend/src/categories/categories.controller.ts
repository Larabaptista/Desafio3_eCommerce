import { Controller, Get } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { Category } from '../entities/category.entity'; 
@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Get() 
  async findAll(): Promise<Category[]> { // O retorno do controller também deve ser uma Promise
    return await this.categoriesService.findAll(); 
  }


}