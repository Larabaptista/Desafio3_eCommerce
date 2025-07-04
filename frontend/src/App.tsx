// frontend/src/App.tsx
import React, { useEffect, useState } from 'react';
import api from './services/api'; // Importa a instância do axios configurada
import './App.css'; // Mantenha seus estilos

interface Product {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
}

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get('/products'); // Chamada ao seu backend
        setProducts(response.data);
      } catch (err) {
        setError('Erro ao buscar produtos. Verifique o console para mais detalhes.');
        console.error('Erro na requisição da API:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return <div>Carregando produtos...</div>;
  }

  if (error) {
    return <div>Erro: {error}</div>;
  }

  return (
    <div className="App">
      <h1>Nossos Produtos</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {products.map((product) => (
          <div key={product.id} style={{ border: '1px solid #ccc', padding: '10px', width: '200px' }}>
            <img src={product.imageUrl} alt={product.name} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
            <h2>{product.name}</h2>
            <p>R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;