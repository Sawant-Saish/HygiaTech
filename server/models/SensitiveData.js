const mongoose = require('mongoose');

const sensitiveDataSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    walletId: { type: String, required: true }, // Private Wallet UUID
    email: { type: String, unique: true, sparse: true },
    phone: { type: String },
    address: { type: String },
    identificationNumber: { type: String }, // e.g., Aadhaar/SSN (encrypted in ideal scenario)
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('SensitiveData', sensitiveDataSchema);
