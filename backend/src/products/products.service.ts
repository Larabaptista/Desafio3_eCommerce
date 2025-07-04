// backend/src/products/products.service.ts
import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductsService {
  private products = [
    {
      id: 1,
      name: "Syltherine", // Nome do produto para o primeiro item
      description: "Stylish cafe chair",
      price: 2500000,
      originalPrice: 3500000,
      image: "https://cdn.builder.io/api/v1/image/assets/TEMP/6577306b6a93671a2d13f4c6ed10df586c9914c7?width=570",
      badge: { type: "discount", text: "-30%" },
    },
    {
      id: 2,
      name: "Leviosa",
      description: "Stylish cafe chair",
      price: 2500000,
      image: "https://cdn.builder.io/api/v1/image/assets/TEMP/d585a8df29699f42785e8b807450865250542080?width=570",
      showOverlay: true,
    },
    {
      id: 3,
      name: "Lolito",
      description: "Luxury big sofa",
      price: 7000000,
      originalPrice: 14000000,
      image: "https://cdn.builder.io/api/v1/image/assets/TEMP/a15a2980b151dfffec332d9e2f7b92bc98953b46?width=570",
      badge: { type: "discount", text: "-50%" },
    },
    {
      id: 4,
      name: "Respira",
      description: "Outdoor bar table and stool",
      price: 500000,
      image: "https://cdn.builder.io/api/v1/image/assets/TEMP/c1934fe5b67c888003ab130db6bc63887531b656?width=570",
      badge: { type: "new", text: "New" },
    },
    {
      id: 5,
      name: "Grifo",
      description: "Night lamp",
      price: 1500000,
      image: "https://cdn.builder.io/api/v1/image/assets/TEMP/dc7c55cd052d2754bce2990fa09e240f5518e64d?width=570",
    },
    {
      id: 6,
      name: "Muggo",
      description: "Small mug",
      price: 150000,
      image: "https://cdn.builder.io/api/v1/image/assets/TEMP/43588a5db119fdd377b579e05910a97c25604580?width=570",
      badge: { type: "new", text: "New" },
    },
    {
      id: 7,
      name: "Pingky",
      description: "Cute bed set",
      price: 7000000,
      originalPrice: 14000000,
      image: "https://cdn.builder.io/api/v1/image/assets/TEMP/f92f1250623661fe6afb442a384c85a6eca19123?width=570",
      badge: { type: "discount", text: "-50%" },
    },
    {
      id: 8,
      name: "Potty",
      description: "Minimalist flower pot",
      price: 500000,
      image: "https://cdn.builder.io/api/v1/image/assets/TEMP/1ac81f134c7607ea13ddd387f718b8e1897c0550?width=570",
      badge: { type: "new", text: "New" },
    },
  ];

  findAll(): any[] {
    return this.products;
  }

  findOne(id: number): any {
    return this.products.find(product => product.id === id);
  }
}