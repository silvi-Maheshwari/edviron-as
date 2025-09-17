const express = require('express');
const router = express.Router();
const axios = require('axios');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const Order = require('../models/Order');
const OrderStatus = require('../models/OrderStatus');

router.post('/create-payment', [
  body('order_amount').isNumeric(),
  body('student_info').notEmpty()
], async (req, res, next) => {
  try {{
  "order_amount": 5000,
  "student_info": {
    "name": "Silvi Maheshwari",
    "email": "silvi@example.com"
  },
  "custom_order_id": "ORD20250917"
}

    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { order_amount, student_info, custom_order_id } = req.body;

    // Create Order locally
    const order = await Order.create({
      school_id: process.env.SCHOOL_ID,
      student_info,
      gateway_name: 'PhonePe',
      custom_order_id
    });

    // Prepare payload for payment API
    const paymentPayload = {
      pg_key: process.env.PAYMENT_PG_KEY,
      school_id: process.env.SCHOOL_ID,
      collect_amount: order_amount,
      merchant_order_id: custom_order_id || String(order._id),
      customer: {
        name: student_info.name,
        email: student_info.email
      },
      redirect_url: `https://your-frontend.example.com/payment-callback?orderId=${order._id}`
    };

    // Sign payload with JWT
    const signedPayload = jwt.sign(paymentPayload, process.env.PAYMENT_API_KEY, { algorithm: 'HS256' });

    // Call payment API - **send JWT inside a JSON object**
    const response = await axios.post(process.env.PAYMENT_API_URL, {
      token: signedPayload   // some APIs expect 'token', some 'jwt'; check docs
    }, {
      headers: {
        'Authorization': `Bearer ${process.env.PAYMENT_API_KEY}`,
        'Content-Type': 'application/json'
      },
      timeout: 15000
    });

    const providerData = response.data;

    // Save initial OrderStatus
    await OrderStatus.create({
      collect_id: order._id,
      custom_order_id: custom_order_id || String(order._id),
      order_amount,
      status: 'pending',
      gateway: 'PhonePe'
    });

    return res.json({ success: true, providerData });

  } catch (err) {
    console.error('Payment API Error:', err.response?.data || err.message);
    return res.status(500).json({ success: false, message: 'Payment API call failed', error: err.response?.data || err.message });
  }
});

module.exports = router;
