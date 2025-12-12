import React from 'react';
import API from '../api';

export default function CheckoutButton({ cartItems, amount, onSuccess }) {
  const startCheckout = async () => {
    // minimal address snapshot for demo
    const addressSnapshot = { name: 'Demo User', phone: '9999999999', line1: 'Demo street', city: 'City', state: 'State', postal_code: '000000' };
    const resp = await API.post('/create-order', { userId: null, addressSnapshot, cartItems });
    const { gatewayOrderId, amount: amt } = resp.data;

    const options = {
      key: process.env.REACT_APP_RP_KEY,
      amount: amt,
      currency: "INR",
      name: "Clothes Shop (Demo)",
      order_id: gatewayOrderId,
      handler: function (response) {
        // client-side success - server webhook will confirm payment. We inform the user.
        onSuccess && onSuccess();
      }
    };
    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return <button onClick={startCheckout}>Pay ₹{(amount/100).toFixed(2)}</button>;
}