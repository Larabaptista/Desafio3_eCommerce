// backend/src/categories/categories.service.ts
import { Injectable } from '@nestjs/common';

@Injectable()
export class CategoriesService { // <--- A palavra 'export' é essencial aqui!
  private categories = [
    {
      id: 1,
      image: "https://cdn.builder.io/api/v1/image/assets/TEMP/d97552b4b1272852060df88e7f6d26d54493cb2e?width=762",
      title: "Dining",
    },
    {
      id: 2,
      image: "https://cdn.builder.io/api/v1/image/assets/TEMP/7e33619638dd8daf4ab322dd555f323483aed6c5?width=762",
      title: "Living",
    },
    {
      id: 3,
      image: "https://cdn.builder.io/api/v1/image/assets/TEMP/cf862e680096185e63792714d5d5c292c4d18a46?width=762",
      title: "Bedroom",
    },
  ];

  findAll(): any[] {
    return this.categories;
  }
}