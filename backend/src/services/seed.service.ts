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
        images: [
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[0].id,
      },
      {
        name: 'Leviosa',
        description: 'Stylish cafe chair',
        price: 2500000,
        isNew: true,
        images: [
          'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[0].id,
      },
      {
        name: 'Respira',
        description: 'Outdoor bar table and stool',
        price: 5000000,
        isNew: true,
        images: [
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[0].id,
      },
      {
        name: 'Elegance Table',
        description: 'Modern dining table',
        price: 8500000,
        isNew: false,
        images: [
          'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[0].id,
      },
      {
        name: 'Royal Chair',
        description: 'Luxury dining chair set',
        price: 3200000,
        oldPrice: 4000000,
        discountText: '-20%',
        isNew: false,
        images: [
          'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center'
        ],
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
        images: [
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[1].id,
      },
      {
        name: 'Comfort Sofa',
        description: 'Modern 3-seater sofa',
        price: 12000000,
        isNew: true,
        images: [
          'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[1].id,
      },
      {
        name: 'Coffee Table Pro',
        description: 'Glass top coffee table',
        price: 2800000,
        isNew: false,
        images: [
          'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[1].id,
      },
      {
        name: 'TV Stand Elite',
        description: 'Modern TV entertainment unit',
        price: 4500000,
        oldPrice: 5500000,
        discountText: '-18%',
        isNew: false,
        images: [
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[1].id,
      },
      {
        name: 'Armchair Deluxe',
        description: 'Comfortable reading chair',
        price: 3800000,
        isNew: true,
        images: [
          'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center'
        ],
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
        images: [
          'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[2].id,
      },
      {
        name: 'Dream Bed',
        description: 'King size luxury bed',
        price: 15000000,
        isNew: true,
        images: [
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[2].id,
      },
      {
        name: 'Night Lamp Pro',
        description: 'Modern bedside lamp',
        price: 850000,
        isNew: false,
        images: [
          'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[2].id,
      },
      {
        name: 'Wardrobe Supreme',
        description: 'Large bedroom wardrobe',
        price: 8900000,
        oldPrice: 11000000,
        discountText: '-19%',
        isNew: false,
        images: [
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[2].id,
      },
      {
        name: 'Dresser Elite',
        description: 'Elegant bedroom dresser',
        price: 4200000,
        isNew: true,
        images: [
          'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[2].id,
      },
      
      // PRODUTOS ADICIONAIS PARA PAGINAÇÃO
      // DINING (11 produtos adicionais = 16 total)
      {
        name: 'Classic Dining Chair',
        description: 'Traditional wooden chair',
        price: 1800000,
        isNew: false,
        images: [
          'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[0].id,
      },
      {
        name: 'Modern Dining Set',
        description: 'Contemporary dining furniture',
        price: 12000000,
        oldPrice: 15000000,
        discountText: '-20%',
        isNew: false,
        images: [
          'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[0].id,
      },
      {
        name: 'Vintage Table',
        description: 'Antique style dining table',
        price: 9500000,
        isNew: true,
        images: [
          'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[0].id,
      },
      {
        name: 'Bar Stool Set',
        description: 'Modern bar stools',
        price: 3200000,
        isNew: false,
        images: [
          'https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[0].id,
      },
      {
        name: 'Dining Bench',
        description: 'Comfortable dining bench',
        price: 2800000,
        oldPrice: 3500000,
        discountText: '-20%',
        isNew: false,
        images: [
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[0].id,
      },
      {
        name: 'Counter Height Table',
        description: 'High dining table',
        price: 7200000,
        isNew: true,
        images: [
          'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[0].id,
      },
      {
        name: 'Dining Cabinet',
        description: 'Storage cabinet for dining room',
        price: 5400000,
        isNew: false,
        images: [
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[0].id,
      },
      {
        name: 'Rustic Dining Chair',
        description: 'Country style chair',
        price: 2100000,
        oldPrice: 2800000,
        discountText: '-25%',
        isNew: false,
        images: [
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[0].id,
      },
      {
        name: 'Glass Dining Table',
        description: 'Modern glass top table',
        price: 8900000,
        isNew: true,
        images: [
          'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[0].id,
      },
      {
        name: 'Dining Room Sideboard',
        description: 'Elegant sideboard',
        price: 6700000,
        isNew: false,
        images: [
          'https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[0].id,
      },
      {
        name: 'Folding Dining Chair',
        description: 'Space-saving chair',
        price: 1600000,
        oldPrice: 2000000,
        discountText: '-20%',
        isNew: false,
        images: [
          'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[0].id,
      },

      // LIVING (11 produtos adicionais = 16 total)
      {
        name: 'Sectional Sofa',
        description: 'Large sectional sofa',
        price: 18000000,
        isNew: true,
        images: [
          'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[1].id,
      },
      {
        name: 'Recliner Chair',
        description: 'Comfortable reclining chair',
        price: 4800000,
        oldPrice: 6000000,
        discountText: '-20%',
        isNew: false,
        images: [
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[1].id,
      },
      {
        name: 'Side Table',
        description: 'Modern side table',
        price: 1800000,
        isNew: false,
        images: [
          'https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[1].id,
      },
      {
        name: 'Ottoman',
        description: 'Storage ottoman',
        price: 2200000,
        isNew: true,
        images: [
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[1].id,
      },
      {
        name: 'Console Table',
        description: 'Entry console table',
        price: 3600000,
        oldPrice: 4500000,
        discountText: '-20%',
        isNew: false,
        images: [
          'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[1].id,
      },
      {
        name: 'Bookshelf',
        description: 'Tall wooden bookshelf',
        price: 5200000,
        isNew: false,
        images: [
          'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[1].id,
      },
      {
        name: 'Floor Lamp',
        description: 'Modern floor lamp',
        price: 1400000,
        isNew: true,
        images: [
          'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[1].id,
      },
      {
        name: 'Accent Chair',
        description: 'Stylish accent chair',
        price: 3400000,
        oldPrice: 4200000,
        discountText: '-19%',
        isNew: false,
        images: [
          'https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[1].id,
      },
      {
        name: 'Magazine Rack',
        description: 'Wooden magazine holder',
        price: 800000,
        isNew: false,
        images: [
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[1].id,
      },
      {
        name: 'Entertainment Center',
        description: 'Large entertainment unit',
        price: 8200000,
        isNew: true,
        images: [
          'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[1].id,
      },
      {
        name: 'Throw Pillow Set',
        description: 'Decorative pillows',
        price: 600000,
        oldPrice: 800000,
        discountText: '-25%',
        isNew: false,
        images: [
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[1].id,
      },

      // BEDROOM (11 produtos adicionais = 16 total)
      {
        name: 'Platform Bed',
        description: 'Modern platform bed frame',
        price: 9800000,
        isNew: true,
        images: [
          'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[2].id,
      },
      {
        name: 'Chest of Drawers',
        description: 'Tall chest with drawers',
        price: 4600000,
        oldPrice: 5500000,
        discountText: '-16%',
        isNew: false,
        images: [
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[2].id,
      },
      {
        name: 'Vanity Table',
        description: 'Bedroom vanity with mirror',
        price: 5800000,
        isNew: false,
        images: [
          'https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[2].id,
      },
      {
        name: 'Bedroom Bench',
        description: 'Upholstered bedroom bench',
        price: 2600000,
        isNew: true,
        images: [
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[2].id,
      },
      {
        name: 'Full Length Mirror',
        description: 'Standing bedroom mirror',
        price: 1800000,
        oldPrice: 2200000,
        discountText: '-18%',
        isNew: false,
        images: [
          'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[2].id,
      },
      {
        name: 'Bedroom Armoire',
        description: 'Large bedroom storage',
        price: 12000000,
        isNew: false,
        images: [
          'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[2].id,
      },
      {
        name: 'Table Lamp',
        description: 'Bedside table lamp',
        price: 980000,
        isNew: true,
        images: [
          'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[2].id,
      },
      {
        name: 'Jewelry Box',
        description: 'Wooden jewelry organizer',
        price: 780000,
        oldPrice: 950000,
        discountText: '-18%',
        isNew: false,
        images: [
          'https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[2].id,
      },
      {
        name: 'Bedroom Chair',
        description: 'Comfortable reading chair',
        price: 3200000,
        isNew: false,
        images: [
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[2].id,
      },
      {
        name: 'Storage Trunk',
        description: 'Bedroom storage trunk',
        price: 2400000,
        isNew: true,
        images: [
          'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1549497538-303791108f95?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[2].id,
      },
      {
        name: 'Ceiling Fan',
        description: 'Bedroom ceiling fan with light',
        price: 1600000,
        oldPrice: 2000000,
        discountText: '-20%',
        isNew: false,
        images: [
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=400&fit=crop&crop=center',
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center'
        ],
        categoryId: savedCategories[2].id,
      },
    ];

    await this.productRepository.save(products);
    console.log('✅ SQLite configurado! 48 produtos criados em 3 categorias (16 por categoria).');
  }
}
