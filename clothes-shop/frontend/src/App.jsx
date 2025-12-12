import React, { useState } from 'react';
import ProductList from './components/ProductList';
import Cart from './components/Cart';

export default function App() {
  const [cart, setCart] = useState([]);
  return (
    <div className="app">
      <h1>Clothes Shop (Demo)</h1>
      <ProductList addToCart={(p) => setCart([...cart, p])} />
      <Cart items={cart} clear={() => setCart([])} />
    </div>
  );
}