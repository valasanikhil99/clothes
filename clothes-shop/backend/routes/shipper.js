const express = require('express');
const router = express.Router();
const { pool } = require('../db');

/*
  This is a shipping-stub. In production you will replace this with real Shiprocket/Delhivery API calls.
  This endpoint will be called after payment success to create a shipment record and (optionally) request AWB.
*/
router.post('/create-shipment', async (req, res) => {
  try {
    const { orderId } = req.body;
    if (!orderId) return res.status(400).json({ error: 'orderId missing' });

    const orderRes = await pool.query(`SELECT id, order_number, address_snapshot, total_amount_cents FROM orders WHERE id=$1`, [orderId]);
    if (!orderRes.rowCount) return res.status(404).json({ error: 'order not found' });

    // create a fake AWB for demo
    const fakeAwb = `AWB${Date.now()}`;

    await pool.query(
      `INSERT INTO shipments (order_id, aggregator, shipment_id, awb, status, raw_payload)
       VALUES ($1,$2,$3,$4,$5,$6)`,
      [orderId, 'shipper-stub', `SHIP-${Date.now()}`, fakeAwb, 'created', { demo: true }]
    );

    // update order status
    await pool.query(`UPDATE orders SET status='shipped' WHERE id=$1`, [orderId]);

    res.json({ ok: true, awb: fakeAwb });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'server error' });
  }
});

module.exports = router;