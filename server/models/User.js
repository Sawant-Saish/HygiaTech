const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    binId: { type: String, required: true, unique: true }, // e.g. "BIN-GP-4078"
    name: { type: String, required: true },
    locality: { type: String, required: true }, // Ideally should be ObjectId ref 'Locality' but keeping String for now to minimize breakage
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    carbonPoints: { type: Number, default: 0 },
    hasSensitiveData: { type: Boolean, default: true }, // Flag to indicate if sensitive data exists
    createdAt: { type: Date, default: Date.now },
    lastLogin: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
