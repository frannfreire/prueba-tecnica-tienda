'use client';

import { useState, useEffect } from 'react';
import { Product } from '@/types';
import { findBestCombination } from '@/utils/findBestCombination';

export default function BudgetOptimizer() {
  const [products, setProducts] = useState<Product[]>([]);
  const [budget, setBudget] = useState<number>(150);
  const [optimizedProducts, setOptimizedProducts] = useState<Product[]>([]);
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

  useEffect(() => {
    if (products.length > 0 && budget > 0) {
      const bestCombination = findBestCombination(products, budget);
      setOptimizedProducts(bestCombination);
    }
  }, [products, budget]);

  const calculateTotal = (items: Product[]) => {
    return items.reduce((total, item) => total + item.price, 0);
  };

  if (loading) return <div className="text-center py-4">Cargando productos...</div>;
  if (error) return <div className="text-red-500 text-center py-4">{error}</div>;

  return (
    <div className="bg-card-bg rounded-xl p-6 shadow-lg border-2 border-accent/10">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-primary">Optimizador de Presupuesto</h2>
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 1v22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
        </div>
      </div>
      
      <div className="bg-accent/5 rounded-lg p-5 mb-6 shadow-inner">
        <div className="flex items-center justify-between mb-3">
          <label htmlFor="budget" className="font-medium text-foreground/80 text-lg">
            Tu presupuesto
          </label>
          <span className="bg-primary text-white font-bold text-xl px-3 py-1 rounded-full shadow-md">${budget}</span>
        </div>
        <input
          type="range"
          id="budget"
          min="50"
          max="500"
          step="10"
          value={budget}
          onChange={(e) => setBudget(Number(e.target.value))}
          className="w-full h-4 bg-blue-300 rounded-lg appearance-none cursor-pointer accent-primary"
          style={{
            WebkitAppearance: 'none',
            appearance: 'none'
          }}
        />

        <div className="flex justify-between text-xs mt-2 font-medium">
          <span className="bg-secondary px-2 py-1 rounded-md text-foreground/80">$50</span>
          <span className="bg-secondary px-2 py-1 rounded-md text-foreground/80">$500</span>
        </div>
      </div>
      
      <div>
        <div className="flex items-center gap-2 mb-4">
          <h3 className="font-semibold text-lg">Mejor combinación</h3>
          <div className="px-3 py-1 bg-accent/20 text-accent rounded-full text-xs font-bold">Optimizado</div>
        </div>
        
        {optimizedProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-center bg-accent/5 rounded-lg shadow-inner">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-3 text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            </div>
            <p className="text-foreground/70 text-base">No se encontró ninguna combinación dentro del presupuesto</p>
          </div>
        ) : (
          <>
            <ul className="space-y-2 mb-4">
              {optimizedProducts.map((product) => (
                <li key={product.id} className="bg-accent/5 rounded-lg p-4 transition-all hover:bg-accent/10 shadow-sm">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-lg">{product.name}</span>
                    <span className="text-primary font-bold text-lg">${product.price}</span>
                  </div>
                </li>
              ))}
            </ul>
            
            <div className="bg-accent/10 rounded-lg p-5 shadow-md border border-accent/20">
              <div className="flex justify-between items-center mb-3">
                <span>Total:</span>
                <span className="bg-accent text-white font-bold px-3 py-1 rounded-full shadow-sm">
                  ${calculateTotal(optimizedProducts).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span>Presupuesto restante:</span>
                <span className="bg-primary text-white font-bold px-3 py-1 rounded-full shadow-sm">
                  ${(budget - calculateTotal(optimizedProducts)).toFixed(2)}
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}