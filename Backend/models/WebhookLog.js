const mongoose = require('mongoose');
const { Schema } = mongoose;

const WebhookLogSchema = new Schema({
  receivedAt: { type: Date, default: Date.now },
  rawPayload: Schema.Types.Mixed,
  processed: { type: Boolean, default: false },
  note: String
});

module.exports = mongoose.model('WebhookLog', WebhookLogSchema);
