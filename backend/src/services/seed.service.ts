import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from '../entities/product.entity';
import { Category } from '../entities/category.entity';

@Injectable()
export class SeedService implements OnModuleInit {
  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
    @InjectRepository(Category)
    private categoryRepository: Repository<Category>,
  ) {}

  async onModuleInit() {
    await this.seedData();
  }

  private async seedData() {
    // Verificar se já tem dados
    const categoriesCount = await this.categoryRepository.count();
    if (categoriesCount > 0) {
      return; // Já tem dados, não precisa popular
    }

    // Criar categorias
    const categories = [
      { id: 1, name: 'Dining', imageUrl: 'https://picsum.photos/400/400?random=dining' },
      { id: 2, name: 'Living', imageUrl: 'https://picsum.photos/400/400?random=living' },
      { id: 3, name: 'Bedroom', imageUrl: 'https://picsum.photos/400/400?random=bedroom' },
    ];

    const savedCategories = await this.categoryRepository.save(categories);

    // Criar produtos - 5 por categoria
    const products = [
      // DINING (5 produtos)
      {
        name: 'Syltherine',
        description: 'Stylish cafe chair',
        price: 2500000,
        oldPrice: 3500000,
        discountText: '-30%',
        isNew: false,
        images: ['https://picsum.photos/400/400?random=chair1a', 'https://picsum.photos/400/400?random=chair1b', 'https://picsum.photos/400/400?random=chair1c'],
        categoryId: savedCategories[0].id,
      },
      {
        name: 'Leviosa',
        description: 'Stylish cafe chair',
        price: 2500000,
        isNew: true,
        images: ['https://picsum.photos/400/400?random=chair2a', 'https://picsum.photos/400/400?random=chair2b', 'https://picsum.photos/400/400?random=chair2c'],
        categoryId: savedCategories[0].id,
      },
      {
        name: 'Respira',
        description: 'Outdoor bar table and stool',
        price: 5000000,
        isNew: true,
        images: ['https://picsum.photos/400/400?random=table1a', 'https://picsum.photos/400/400?random=table1b', 'https://picsum.photos/400/400?random=table1c'],
        categoryId: savedCategories[0].id,
      },
      {
        name: 'Elegance Table',
        description: 'Modern dining table',
        price: 8500000,
        isNew: false,
        images: ['https://picsum.photos/400/400?random=table2a', 'https://picsum.photos/400/400?random=table2b', 'https://picsum.photos/400/400?random=table2c'],
        categoryId: savedCategories[0].id,
      },
      {
        name: 'Royal Chair',
        description: 'Luxury dining chair set',
        price: 3200000,
        oldPrice: 4000000,
        discountText: '-20%',
        isNew: false,
        images: ['https://picsum.photos/400/400?random=chair3a', 'https://picsum.photos/400/400?random=chair3b', 'https://picsum.photos/400/400?random=chair3c'],
        categoryId: savedCategories[0].id,
      },

      // LIVING (5 produtos)
      {
        name: 'Lolito',
        description: 'Luxury big sofa',
        price: 7000000,
        oldPrice: 14000000,
        discountText: '-50%',
        isNew: false,
        images: ['https://picsum.photos/400/400?random=sofa1a', 'https://picsum.photos/400/400?random=sofa1b', 'https://picsum.photos/400/400?random=sofa1c'],
        categoryId: savedCategories[1].id,
      },
      {
        name: 'Comfort Sofa',
        description: 'Modern 3-seater sofa',
        price: 12000000,
        isNew: true,
        images: ['https://picsum.photos/400/400?random=sofa2a', 'https://picsum.photos/400/400?random=sofa2b', 'https://picsum.photos/400/400?random=sofa2c'],
        categoryId: savedCategories[1].id,
      },
      {
        name: 'Coffee Table Pro',
        description: 'Glass top coffee table',
        price: 2800000,
        isNew: false,
        images: ['https://picsum.photos/400/400?random=coffee1a', 'https://picsum.photos/400/400?random=coffee1b', 'https://picsum.photos/400/400?random=coffee1c'],
        categoryId: savedCategories[1].id,
      },
      {
        name: 'TV Stand Elite',
        description: 'Modern TV entertainment unit',
        price: 4500000,
        oldPrice: 5500000,
        discountText: '-18%',
        isNew: false,
        images: ['https://picsum.photos/400/400?random=tv1a', 'https://picsum.photos/400/400?random=tv1b', 'https://picsum.photos/400/400?random=tv1c'],
        categoryId: savedCategories[1].id,
      },
      {
        name: 'Armchair Deluxe',
        description: 'Comfortable reading chair',
        price: 3800000,
        isNew: true,
        images: ['https://picsum.photos/400/400?random=armchair1a', 'https://picsum.photos/400/400?random=armchair1b', 'https://picsum.photos/400/400?random=armchair1c'],
        categoryId: savedCategories[1].id,
      },

      // BEDROOM (5 produtos)
      {
        name: 'Pingky',
        description: 'Cute bed set',
        price: 7000000,
        oldPrice: 14000000,
        discountText: '-50%',
        isNew: false,
        images: ['https://picsum.photos/400/400?random=bed1a', 'https://picsum.photos/400/400?random=bed1b', 'https://picsum.photos/400/400?random=bed1c'],
        categoryId: savedCategories[2].id,
      },
      {
        name: 'Dream Bed',
        description: 'King size luxury bed',
        price: 15000000,
        isNew: true,
        images: ['https://picsum.photos/400/400?random=bed2a', 'https://picsum.photos/400/400?random=bed2b', 'https://picsum.photos/400/400?random=bed2c'],
        categoryId: savedCategories[2].id,
      },
      {
        name: 'Night Lamp Pro',
        description: 'Modern bedside lamp',
        price: 850000,
        isNew: false,
        images: ['https://picsum.photos/400/400?random=lamp1a', 'https://picsum.photos/400/400?random=lamp1b', 'https://picsum.photos/400/400?random=lamp1c'],
        categoryId: savedCategories[2].id,
      },
      {
        name: 'Wardrobe Supreme',
        description: 'Large bedroom wardrobe',
        price: 8900000,
        oldPrice: 11000000,
        discountText: '-19%',
        isNew: false,
        images: ['https://picsum.photos/400/400?random=wardrobe1a', 'https://picsum.photos/400/400?random=wardrobe1b', 'https://picsum.photos/400/400?random=wardrobe1c'],
        categoryId: savedCategories[2].id,
      },
      {
        name: 'Dresser Elite',
        description: 'Elegant bedroom dresser',
        price: 4200000,
        isNew: true,
        images: ['https://picsum.photos/400/400?random=dresser1a', 'https://picsum.photos/400/400?random=dresser1b', 'https://picsum.photos/400/400?random=dresser1c'],
        categoryId: savedCategories[2].id,
      },
    ];

    await this.productRepository.save(products);
    console.log('✅ SQLite configurado! 15 produtos criados em 3 categorias.');
  }
}
