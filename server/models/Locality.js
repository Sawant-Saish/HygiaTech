const mongoose = require('mongoose');

const localitySchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true }, // e.g., "Green Park"
    totalPoints: { type: Number, default: 0 },
    currentFill: { type: Number, default: 0 }, // 0-100%
    activeBins: { type: Number, default: 1 },
    lastCollected: { type: Date }
});

module.exports = mongoose.model('Locality', localitySchema);
