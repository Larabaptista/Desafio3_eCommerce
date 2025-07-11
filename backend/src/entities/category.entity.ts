import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Product } from './product.entity'; // Importe Product

@Entity('categories')
export class Category {
  @PrimaryGeneratedColumn() // Gerará IDs numéricos auto-incrementáveis
  id: number; // Defina como number

  @Column({ unique: true })
  name: string;

  @Column({ nullable: true }) // Adicione esta coluna para a imagem da categoria
  imageUrl: string;

  @OneToMany(() => Product, product => product.category)
  products: Product[];
}