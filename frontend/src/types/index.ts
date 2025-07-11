export interface Product {
  id: number; // Backend retorna number
  name: string;
  description: string;
  price: number;
  oldPrice?: number;
  images: string[];
  isNew: boolean;
  discountText?: string;
  categoryId: number;
  category?: Category;
}

export interface ProductForCard extends Omit<Product, 'id'> {
  id: string; // ProductCard precisa de string
}

export interface Category {
  id: number;
  name: string;
  imageUrl: string;
}

export interface PaginatedProducts {
  products: Product[];
  total: number;
  currentPage: number;
  perPage: number;
  totalPages: number;
}
