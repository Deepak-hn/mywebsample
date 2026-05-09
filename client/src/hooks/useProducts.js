import { useEffect, useState } from 'react';
import api from '../app/api';
import fallbackProducts from '../data/fallbackProducts';

export default function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await api.get('/products');
        setProducts(data?.length ? data : fallbackProducts);
      } catch {
        setProducts(fallbackProducts);
        setError('Using local fallback products. Start the server for live data.');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return { products, loading, error };
}