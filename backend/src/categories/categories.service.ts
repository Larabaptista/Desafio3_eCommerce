import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm'; // Importar!
import { Repository } from 'typeorm'; // Importar!
import { Category } from '../entities/category.entity'; // Caminho CORRETO para a entidade na pasta 'src/entities'!

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category) // Injetar o repositório da entidade Category
    private categoryRepository: Repository<Category>, // Definir a propriedade
  ) {}

  async findAll(): Promise<Category[]> {
    return this.categoryRepository.find();
  }

  async findOne(id: number): Promise<Category | null> {
    // Agora 'categoryRepository' será um TypeORM Repository, e 'where: { id }' funcionará.
    return this.categoryRepository.findOne({ where: { id } });
  }
}