const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false }, // Can be null for System events
    localityId: { type: mongoose.Schema.Types.ObjectId, ref: 'Locality', required: false },
    type: { type: String, enum: ['EARN', 'REDEEM', 'COLLECTION', 'BONUS'], required: true },
    points: { type: Number, required: true },
    description: { type: String, required: true },
    timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Transaction', transactionSchema);
