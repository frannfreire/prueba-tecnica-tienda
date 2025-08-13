'use client';

import { useState } from 'react';
import ProductList from '@/components/ProductList';
import Cart from '@/components/Cart';
import BudgetOptimizer from '@/components/BudgetOptimizer';

export default function Home() {
  const [cartRefreshTrigger, setCartRefreshTrigger] = useState(0);

  const handleAddToCart = async (productId: number) => {
    try {
      const response = await fetch('/api/cart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ productId }),
      });

      if (!response.ok) {
        throw new Error('Error al agregar al carrito');
      }


      setCartRefreshTrigger(prev => prev + 1);
    } catch (error) {
      console.error('Error:', error);
      alert('Error al agregar el producto al carrito');
    }
  };

  const handleClearCart = async () => {
    try {
      const response = await fetch('/api/cart', {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Error al vaciar el carrito');
      }


      setCartRefreshTrigger(prev => prev + 1);
    } catch (error) {
      console.error('Error:', error);
      alert('Error al vaciar el carrito');
    }
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <header className="mb-12 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-blue-600 mb-4">
            Tienda Online
          </h1>
          <div className="w-24 h-1 bg-blue-600 mx-auto mt-6 rounded-full"></div>
        </header>
        
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
          <div className="xl:col-span-3">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Productos</h2>
            </div>
            <ProductList onAddToCart={handleAddToCart} />
          </div>
          
          <div className="xl:col-span-1 space-y-6">
            <div className="sticky top-8">
              <Cart 
                refreshTrigger={cartRefreshTrigger} 
                onClearCart={handleClearCart} 
              />
              
              <div className="mt-6">
                <BudgetOptimizer />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
