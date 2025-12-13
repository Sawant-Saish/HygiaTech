require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Locality = require('./models/Locality');
const User = require('./models/User');
const Transaction = require('./models/Transaction');
const SensitiveData = require('./models/SensitiveData');
const AdminLog = require('./models/AdminLog');



const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
console.log('⏳ Attempting to connect to MongoDB...', process.env.MONGO_URI.replace(/:([^:@]{1,})@/, ':****@')); // Hide password



// Connection Events
mongoose.connection.on('connected', () => console.log('✅ Mongoose connection established'));
mongoose.connection.on('error', (err) => console.error('❌ Mongoose connection error:', err));
mongoose.connection.on('disconnected', () => console.log('⚠️ Mongoose disconnected'));

mongoose.connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 5000, // Fail after 5s if cannot connect
    socketTimeoutMS: 45000,
})

    .then(async () => {
        console.log('✅ MongoDB Connected to Atlas');
        // Ensure Indexes
        try {
            await User.init();
            await Transaction.init();
            await Transaction.init();
            console.log('✅ Indexes Ensured');
            console.log('📍 Connected to DB:', mongoose.connection.name);
            console.log('📍 Host:', mongoose.connection.host);

            // Seed Localities if empty
            const locCount = await Locality.countDocuments();
            if (locCount === 0) {
                console.log('🌱 Seeding Localities...');
                await Locality.insertMany([
                    { name: "Green Park", totalPoints: 1250, currentFill: 45, activeBins: 3 },
                    { name: "Tech Hub", totalPoints: 3400, currentFill: 88, activeBins: 8 },
                    { name: "Urban Enclave", totalPoints: 890, currentFill: 12, activeBins: 2 },
                    { name: "Lakeside View", totalPoints: 2100, currentFill: 67, activeBins: 5 }
                ]);
                console.log('✅ Localities Seeded');
            }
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


// 1.5 GET ALL USERS (Admin Only)
app.get('/api/users', async (req, res) => {
    try {
        // In a real app, verify admin token here
        const users = await User.find().sort({ createdAt: -1 });
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 2. SMART LOGIN (Register or Login)
app.post('/api/login', async (req, res) => {
    try {
        console.log('Login Request Body:', req.body);
        const { name, locality, role, secretCode } = req.body;

        if (role !== 'admin' && (!name || !locality)) {
            return res.status(400).json({ message: "Name and Locality are required." });
        }

        // Admin Auth
        if (role === 'admin') {
            const isAdminValid = (secretCode === 'admin123');

            // Log Admin Attempt
            await AdminLog.create({
                adminName: "Administrator",
                action: isAdminValid ? "LOGIN_SUCCESS" : "LOGIN_FAILED",
                status: isAdminValid ? "SUCCESS" : "FAILURE",
                ipAddress: req.ip || req.connection.remoteAddress,
                details: isAdminValid ? "Admin logged in successfully" : "Invalid secret code provided"
            });

            if (!isAdminValid) return res.status(401).json({ message: "Invalid Admin Code" });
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
        console.log('Register Request Body:', req.body);
        const { name, locality } = req.body;

        if (!name || !locality) {
            return res.status(400).json({ message: "Name and Locality are required." });
        }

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
            hasSensitiveData: true
        });
        await user.save();

        // Save Sensitive Data
        await SensitiveData.create({
            userId: user._id,
            walletId: require('crypto').randomUUID()
        });

        // Welcome Bonus
        await Transaction.create({
            userId: user._id,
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


// 2.9 DISPOSE WASTE (User Action)
app.post('/api/dispose', async (req, res) => {
    try {
        const { userId } = req.body;
        const user = await User.findById(userId);

        if (!user) return res.status(404).json({ message: "User not found" });

        const pointsEarned = 5; // Base points per disposal

        // Update User
        user.carbonPoints += pointsEarned;
        await user.save();

        // Log Transaction
        await Transaction.create({
            userId: user._id,
            type: 'EARN',
            points: pointsEarned,
            description: 'Smart Bin Disposal Reward'
        });

        res.json({
            success: true,
            pointsAdded: pointsEarned,
            newTotal: user.carbonPoints,
            message: "Disposal Verified. Points Added."
        });
    } catch (err) {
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

// 5. DEBUG INFO
app.get('/api/debug', async (req, res) => {
    try {
        const usersCount = await User.countDocuments();
        const usersData = await User.find({}); // Fetch actual documents
        const sensitive = await SensitiveData.countDocuments();
        const localities = await Locality.countDocuments();
        const transactions = await Transaction.countDocuments();

        res.json({
            dbName: mongoose.connection.name,
            host: mongoose.connection.host,
            counts: {
                users: usersCount,
                sensitive,
                localities,
                transactions
            },
            dump: {
                users: usersData
            }
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
