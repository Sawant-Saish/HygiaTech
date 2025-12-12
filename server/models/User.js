const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    binId: { type: String, required: true, unique: true }, // e.g. "BIN-GP-4078"
    name: { type: String, required: true },
    locality: { type: String, required: true },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    carbonPoints: { type: Number, default: 0 },
    walletId: { type: String, unique: true }, // Internal Wallet UUID
    createdAt: { type: Date, default: Date.now },
    lastLogin: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
