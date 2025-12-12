const express = require('express');
const router = express.Router();
const crypto = require('crypto');
const { pool } = require('../db');
const fetch = require('node-fetch');

// Razorpay sends raw body — ensure server uses raw body for this route in use case; here we'll parse manually
router.post('/razorpay', express.raw({ type: '*/*' }), async (req, res) => {
  try {
    const secret = process.env.RP_WEBHOOK_SECRET;
    const signature = req.headers['x-razorpay-signature'];
    const payload = req.body;
    const expected = crypto.createHmac('sha256', secret).update(payload).digest('hex');

    if (expected !== signature) {
      console.warn('invalid signature');
      return res.status(400).send('invalid signature');
    }

    const event = JSON.parse(payload.toString());

    if (event.event === 'payment.captured' || event.event === 'order.paid') {
      const paymentId = event.payload.payment.entity.id;
      const gatewayOrderId = event.payload.payment.entity.order_id;
      const amount = event.payload.payment.entity.amount;

      await pool.query(
        `UPDATE payments SET gateway_payment_id=$1, status='captured', raw_payload=$2 WHERE gateway_order_id=$3`,
        [paymentId, event, gatewayOrderId]
      );

      const p = await pool.query(`SELECT order_id FROM payments WHERE gateway_order_id=$1`, [gatewayOrderId]);
      if (!p.rowCount) return res.status(404).send('order not found');
      const orderId = p.rows[0].order_id;

      await pool.query(`UPDATE orders SET status='paid' WHERE id=$1`, [orderId]);

      // call internal shipper to create shipment (stub)
      try {
        await fetch(`${process.env.SHIPPER_INTERNAL_URL || 'http://localhost:4000'}/shipper/create-shipment`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ orderId })
        });
      } catch(e) {
        console.warn('shipper call failed', e.message);
      }
    }

    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).send('error');
  }
});

module.exports = router;