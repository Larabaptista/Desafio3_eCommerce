
import axios from 'axios';
import { Product, Category, PaginatedProducts } from '../types';

// Pega a URL da API da variável de ambiente VITE_API_URL
const API_URL = (import.meta as any).env.VITE_API_URL || 'http://localhost:3000';

// Cria uma instância do Axios
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Função para buscar produtos com paginação
export const getProducts = async (page = 1, perPage = 10, categoryId?: number): Promise<PaginatedProducts> => {
  try {
    const params = new URLSearchParams({
      page: page.toString(),
      perPage: perPage.toString(),
    });
    
    if (categoryId) {
      params.append('categoryId', categoryId.toString());
    }
    
    const response = await api.get(`/products?${params.toString()}`);
    return response.data;
  } catch (error) {
    console.error('Erro ao buscar produtos:', error);
    throw error;
  }
};

// Função para buscar um produto específico por ID
export const getProductById = async (id: string): Promise<Product> => {
  try {
    const response = await api.get(`/products/${id}`);
    return response.data;
  } catch (error) {
    console.error('Erro ao buscar produto:', error);
    throw error;
  }
};

// Função para buscar categorias
export const getCategories = async (): Promise<Category[]> => {
  try {
    const response = await api.get('/categories');
    return response.data;
  } catch (error) {
    console.error('Erro ao buscar categorias:', error);
    throw error;
  }
};

export default api;