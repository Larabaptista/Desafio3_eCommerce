
import axios from 'axios';

// Pega a URL da API da variável de ambiente VITE_API_URL
const API_URL = import.meta.env.VITE_API_URL;

// Cria uma instância do Axios
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;