const mongoose = require('mongoose');

const adminLogSchema = new mongoose.Schema({
    adminName: { type: String, required: true }, // e.g. "Administrator"
    action: { type: String, required: true }, // "LOGIN_ATTEMPT", "LOGIN_SUCCESS", "LOGIN_FAILED"
    ipAddress: { type: String },
    timestamp: { type: Date, default: Date.now },
    status: { type: String, enum: ['SUCCESS', 'FAILURE'], required: true },
    details: { type: String }
});

module.exports = mongoose.model('AdminLog', adminLogSchema);
