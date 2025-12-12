import React from 'react';
import CheckoutButton from './CheckoutButton';

export default function Cart({ items, clear }) {
  const total = items.reduce((s,i) => s + i.price_cents * (i.qty || 1), 0);
  return (
    <div style={{marginTop:20}}>
      <h2>Cart</h2>
      {items.length === 0 ? <p>Cart empty</p> :
        <>
          <ul>
            {items.map((it,idx) => <li key={idx}>{it.title} x {(it.qty||1)} - ₹{(it.price_cents/100).toFixed(2)}</li>)}
          </ul>
          <p>Total: ₹{(total/100).toFixed(2)}</p>
          <CheckoutButton cartItems={items} amount={total} onSuccess={() => { clear(); alert('Order placed (server webhook will confirm)'); }} />
        </>
      }
    </div>
  );
}