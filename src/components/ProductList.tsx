'use client';

import { useState, useEffect } from 'react';
import { Product } from '@/types';

interface ProductListProps {
  onAddToCart: (productId: number) => void;
}

export default function ProductList({ onAddToCart }: ProductListProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('/api/products');
        if (!response.ok) {
          throw new Error('Error al cargar los productos');
        }
        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError('Error al cargar los productos. Por favor, intente nuevamente.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <div className="text-center py-4">Cargando productos...</div>;
  if (error) return <div className="text-red-500 text-center py-4">{error}</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <div key={product.id} className="bg-card-bg rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-accent/10 flex flex-col">
          <div className="h-40 bg-gradient-to-br from-accent/10 to-primary/5 rounded-lg mb-4 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-3xl">🛍️</span>
            </div>
          </div>
          <h3 className="text-xl font-semibold mb-1">{product.name}</h3>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-primary">${product.price}</span>
            <button
              onClick={() => onAddToCart(product.id)}
              className="bg-primary hover:bg-primary-hover text-white px-5 py-2 rounded-full transition-colors flex items-center gap-2 font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              <span>Agregar</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}