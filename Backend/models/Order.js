const mongoose = require('mongoose');
const { Schema } = mongoose;

const StudentInfoSchema = new Schema({
  name: String,
  id: String,
  email: String
}, { _id: false });

const OrderSchema = new Schema({
  school_id: { type: Schema.Types.ObjectId, ref: 'School', index: true }, 
  trustee_id: { type: Schema.Types.ObjectId, index: true, sparse: true },
  student_info: StudentInfoSchema,
  gateway_name: String,
  custom_order_id: { type: String, index: true },
  createdAt: { type: Date, default: Date.now }
});


module.exports = mongoose.model('Order', OrderSchema);
