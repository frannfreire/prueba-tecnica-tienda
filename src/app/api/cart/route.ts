import { NextResponse } from 'next/server';
let cart: Array<{ id: number, name: string, price: number, quantity: number }> = [];

export async function GET() {
  return NextResponse.json(cart);
}

export async function POST(request: Request) {
  try {
    const { productId } = await request.json();
    
    const products = [
      { id: 1, name: "Producto 1", price: 100 },
      { id: 2, name: "Producto 2", price: 200 },
      { id: 3, name: "Producto 3", price: 120 },
      { id: 4, name: "Producto 4", price: 70 }
    ];
    
    const product = products.find(p => p.id === productId);
    
    if (!product) {
      return NextResponse.json({ error: 'Producto no encontrado' }, { status: 404 });
    }
    
    const existingProductIndex = cart.findIndex(item => item.id === productId);
    
    if (existingProductIndex >= 0) {

      cart[existingProductIndex].quantity += 1;
    } else {

      cart.push({ ...product, quantity: 1 });
    }
    
    return NextResponse.json(cart);
  } catch (error) {
    return NextResponse.json({ error: 'Error al procesar la solicitud' }, { status: 400 });
  }
}

export async function DELETE() {
  cart = [];
  return NextResponse.json({ message: 'Carrito vaciado correctamente' });
}