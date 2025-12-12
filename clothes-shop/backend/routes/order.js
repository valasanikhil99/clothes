const express = require('express');
const router = express.Router();
const Razorpay = require('razorpay');
const { pool } = require('../db');

const razorpay = new Razorpay({
  key_id: process.env.RP_KEY,
  key_secret: process.env.RP_SECRET
});

// create an order and a razorpay order
router.post('/create-order', async (req, res) => {
  try {
    const { userId = null, addressSnapshot, cartItems } = req.body;
    if (!cartItems || !cartItems.length) return res.status(400).json({ error: 'cart empty' });

    const totalCents = cartItems.reduce((s,it) => s + it.qty * it.price_cents, 0);

    const orderRes = await pool.query(
      `INSERT INTO orders (order_number, user_id, address_snapshot, total_amount_cents, status)
       VALUES ($1,$2,$3,$4,'created') RETURNING id, order_number`,
      [`ORD-${Date.now()}`, userId, addressSnapshot || null, totalCents]
    );
    const order = orderRes.rows[0];

    const itemsInsertPromises = cartItems.map(it =>
      pool.query(
        `INSERT INTO order_items (order_id, product_id, qty, price_cents) VALUES ($1,$2,$3,$4)`,
        [order.id, it.product_id, it.qty, it.price_cents]
      )
    );
    await Promise.all(itemsInsertPromises);

    const rpOrder = await razorpay.orders.create({
      amount: totalCents,
      currency: "INR",
      receipt: order.order_number,
      notes: { order_id: order.id.toString() }
    });

    await pool.query(
      `INSERT INTO payments (order_id, gateway, gateway_order_id, amount_cents, status, raw_payload)
       VALUES ($1,$2,$3,$4,$5,$6)`,
      [order.id, 'razorpay', rpOrder.id, totalCents, 'created', rpOrder]
    );

    res.json({ ok: true, orderId: order.id, orderNumber: order.order_number, gatewayOrderId: rpOrder.id, amount: totalCents });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'server error' });
  }
});

module.exports = router;