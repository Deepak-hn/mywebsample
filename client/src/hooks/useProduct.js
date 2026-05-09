import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../app/api';
import fallbackProducts from '../data/fallbackProducts';

export default function useProduct() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
      } catch {
        setProduct(fallbackProducts.find((item) => item._id === id) || fallbackProducts[0]);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  return { product, loading };
}