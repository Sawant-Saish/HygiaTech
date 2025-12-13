require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Locality = require('./models/Locality');
const User = require('./models/User');
const Transaction = require('./models/Transaction');
require("dotenv").config();


const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
console.log('⏳ Attempting to connect to MongoDB...', process.env.MONGO_URI.replace(/:([^:@]{1,})@/, ':****@')); // Hide password

const mongoose = require("mongoose");

mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.error(err));

    .then(async () => {
        console.log('✅ MongoDB Connected to Atlas');
        // Ensure Indexes
        try {
            await User.init();
            await Transaction.init();
            console.log('✅ Indexes Ensured');
        } catch (idxErr) {
            console.error('⚠️ Index Error:', idxErr.message);
        }
    })
    .catch(err => {
        console.error('❌ MongoDB Connection Error Details:');
        console.error(`   Name: ${err.name}`);
        console.error(`   Message: ${err.message}`);
        console.error(`   Code: ${err.code}`);
        console.error('❌ PLEASE CHECK YOUR INTERNET CONNECTION AND IP ALLOWLIST (0.0.0.0/0)');
    });

// Routes

// 1. GET Localities
app.get('/api/localities', async (req, res) => {
    try {
        const localities = await Locality.find().sort({ totalPoints: -1 });
        res.json(localities);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 2. SMART LOGIN (Register or Login)
app.post('/api/login', async (req, res) => {
    try {
        const { name, locality, role, secretCode } = req.body;

        // Admin Auth
        if (role === 'admin') {
            if (secretCode !== 'admin123') return res.status(401).json({ message: "Invalid Admin Code" });
            return res.json({ role: 'admin', name: "Administrator" });
        }

        // Resident Auth
        let user = await User.findOne({ name, locality });

        if (!user) {
            return res.status(404).json({ message: "User not found. Please register first." });
        }

        user.lastLogin = new Date();
        await user.save();

        res.json(user);
    } catch (err) {
        console.error("Login Error", err);
        res.status(500).json({ message: err.message });
    }
});

// 2.5 REGISTER (New User)
app.post('/api/register', async (req, res) => {
    try {
        const { name, locality } = req.body;

        let user = await User.findOne({ name, locality });
        if (user) {
            return res.status(409).json({ message: "User already exists. Please login." });
        }

        // Generate format: BIN-[First2Letters]-[Random4Digits]
        const locPrefix = locality.substring(0, 2).toUpperCase();
        const rand = Math.floor(1000 + Math.random() * 9000);
        const generatedId = `BIN-${locPrefix}-${rand}`;

        user = new User({
            name,
            locality,
            binId: generatedId,
            role: 'user',
            walletId: require('crypto').randomUUID()
        });
        await user.save();

        // Welcome Bonus
        await Transaction.create({
            userId: user.binId,
            type: 'BONUS',
            points: 50,
            description: 'Welcome Bonus - HygiaTech Family'
        });
        user.carbonPoints = 50;
        await user.save();

        res.status(201).json(user);
    } catch (err) {
        console.error("Register Error", err);
        res.status(500).json({ message: err.message });
    }
});


// 3. COLLECTION (Admin Trigger -> Earn Points -> Create Audit Log)
app.post('/api/collect/:id', async (req, res) => {
    try {
        const locality = await Locality.findById(req.params.id);
        if (!locality) return res.status(404).json({ message: 'Locality not found' });

        if (locality.currentFill < 5) {
            return res.status(400).json({ message: 'Bin is too empty (below 5%) to collect!' });
        }

        // 10 Points per 1% of Fill
        const pointsEarned = Math.round(locality.currentFill * 10);

        // Update Locality
        locality.totalPoints += pointsEarned;
        const fill = locality.currentFill;
        locality.currentFill = 0;
        locality.lastCollected = new Date();
        await locality.save();

        // Create Audit Log (Transaction)
        await Transaction.create({
            localityId: locality._id,
            type: 'COLLECTION',
            points: pointsEarned,
            description: `Waste Collection at ${locality.name} (${Math.round(fill)}% fill)`
        });

        res.json({
            success: true,
            message: `Collected ${Math.round(fill)}% waste.`,
            pointsAdded: pointsEarned,
            newTotal: locality.totalPoints
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 4. SIMULATE FILL
app.post('/api/simulate-fill', async (req, res) => {
    const localities = await Locality.find();
    for (let loc of localities) {
        if (loc.currentFill < 100) {
            loc.currentFill = Math.min(100, loc.currentFill + Math.random() * 15);
            await loc.save();
        }
    }
    res.json({ success: true, message: "Fill levels updated" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
