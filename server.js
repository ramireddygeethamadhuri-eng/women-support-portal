


const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// Resource routes
const resourceRoutes = require('./routes/resourceRoutes');
app.use('/api/resources', resourceRoutes);

// Admin authentication routes
const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

// Home route
app.get('/', (req, res) => {
    res.send('Women Support Portal Backend is Running!');
});

// Database status route
app.get('/api/db-status', (req, res) => {
    res.json({
        database: mongoose.connection.name,
        readyState: mongoose.connection.readyState,
        connected: mongoose.connection.readyState === 1
    });
});

// Start server only after MongoDB connects
const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log('MongoDB Connected Successfully!');
        console.log('Database:', mongoose.connection.name);

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error('MongoDB Connection Error:', error.message);
    }
}

startServer();
