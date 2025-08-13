'use client';

import { useState, useEffect } from 'react';
import { CartItem } from '@/types';

interface CartProps {
  refreshTrigger: number;
  onClearCart: () => void;
}

export default function Cart({ refreshTrigger, onClearCart }: CartProps) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCart = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/cart');
        if (!response.ok) {
          throw new Error('Error al cargar el carrito');
        }
        const data = await response.json();
        setCartItems(data);
      } catch (err) {
        setError('Error al cargar el carrito. Por favor, intente nuevamente.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, [refreshTrigger]);

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  if (loading) return <div className="text-center py-4">Cargando carrito...</div>;
  if (error) return <div className="text-red-500 text-center py-4">{error}</div>;

  return (
    <div className="bg-card-bg rounded-xl p-6 shadow-lg border-2 border-accent/10">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-primary">Carrito de Compras</h2>
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
        </div>
      </div>
      
      {cartItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-4 text-primary">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          </div>
          <p className="text-foreground/70 text-lg">Tu carrito está vacío</p>
        </div>
      ) : (
        <>
          <ul className="space-y-3 mb-6">
            {cartItems.map((item) => (
              <li key={item.id} className="bg-accent/5 rounded-lg p-4 transition-all hover:bg-accent/10 shadow-sm">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">×{item.quantity}</div>
                    <span className="font-medium text-lg">{item.name}</span>
                  </div>
                  <span className="text-primary font-bold text-lg">
                    ${item.quantity * item.price}
                  </span>
                </div>
              </li>
            ))}
          </ul>
          
          <div className="bg-accent/5 rounded-lg p-5 shadow-inner">
            <div className="flex justify-between font-bold text-xl mb-5">
              <span>Total:</span>
              <span className="text-primary">${calculateTotal()}</span>
            </div>
            
            <button
              onClick={onClearCart}
              className="bg-danger hover:bg-danger/90 text-white px-5 py-3 rounded-lg transition-all w-full font-medium flex items-center justify-center gap-2 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
              <span>Vaciar Carrito</span>
            </button>
          </div>
        </>
      )}
    </div>
  );
}