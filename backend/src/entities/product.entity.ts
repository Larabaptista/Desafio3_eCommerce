import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Category } from './category.entity'; // Importe Category

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn() // Se você usa UUIDs, caso contrário PrimaryGeneratedColumn()
  id: number; // Se seu ID for UUID, mantenha string. Se for numérico, mude para number e use @PrimaryGeneratedColumn()

  @Column()
  name: string;

  @Column()
  description: string;

  @Column('decimal', { precision: 10, scale: 2 }) // Para valores monetários, use decimal
  price: number;

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  oldPrice?: number;

  @Column({ nullable: true })
  discountText?: string; // Para exibir o desconto como texto "-30%"

  @Column({ default: false })
  isNew?: boolean; // Para o badge "New"

  @Column('text', { 
    array: true, 
    nullable: true,
    transformer: {
      to: (value: string[]) => value,
      from: (value: string[]) => value || []
    }
  }) // Armazena URLs de imagens como um array de strings no PostgreSQL
  images: string[];

  // Relação com a categoria
  @ManyToOne(() => Category, category => category.products, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'categoryId' }) // Coluna que armazena o ID da categoria
  category: Category;

  @Column({ nullable: true }) // Opcional: para acessar o ID da categoria diretamente sem carregar o objeto completo
  categoryId: number; // Deve corresponder ao tipo do ID em Category
}