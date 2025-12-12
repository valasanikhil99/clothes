import React from 'react';

const SAMPLE_PRODUCTS = [
  { product_id: 1, title: 'T-Shirt', price_cents: 39900 },
  { product_id: 2, title: 'Hoodie', price_cents: 79900 },
  { product_id: 3, title: 'Jeans', price_cents: 129900 }
];

export default function ProductList({ addToCart }) {
  return (
    <div>
      <h2>Products</h2>
      <div style={{display:'flex', gap:12}}>
        {SAMPLE_PRODUCTS.map(p => (
          <div key={p.product_id} style={{border:'1px solid #ddd', padding:12}}>
            <h3>{p.title}</h3>
            <p>Price: ₹{(p.price_cents/100).toFixed(2)}</p>
            <button onClick={() => addToCart({...p, qty:1})}>Add to cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}