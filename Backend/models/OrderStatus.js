const mongoose = require('mongoose');
const { Schema } = mongoose;

const OrderStatusSchema = new Schema({
  collect_id: { type: Schema.Types.ObjectId, ref: 'Order', index: true }, 
  custom_order_id: { type: String, index: true }, 
  order_amount: Number,
  transaction_amount: Number,
  payment_mode: String,
  payment_details: String,
  bank_reference: String,
  payment_message: String,
  status: String, 
  error_message: String,
  payment_time: Date,
  gateway: String, // e.g., PhonePe
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('OrderStatus', OrderStatusSchema);
