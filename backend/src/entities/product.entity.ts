// backend/src/entities/product.entity.ts
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity() // Marca esta classe como uma entidade do banco de dados
export class Product {
  @PrimaryGeneratedColumn() // Coluna de ID autoincremental
  id: number;

  @Column() // Coluna para o nome do produto
  name: string;

  @Column('decimal', { precision: 10, scale: 2 }) // Coluna para o preço (decimal com 2 casas)
  price: number;

  @Column({ nullable: true }) // Coluna para URL da imagem (opcional)
  imageUrl: string;

  @Column({ type: 'text', nullable: true }) // Coluna para descrição longa (opcional)
  description: string;

  @Column({ nullable: true }) // Coluna para descrição curta (opcional)
  shortDescription: string;
  
  @Column('text', { array: true, nullable: true })
  category: string[];

}