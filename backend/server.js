const dns = require('dns');
dns.setServers(['8.8.8.8']);


require('dotenv').config();
console.log('URI:', process.env.MONGO_URI);






const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const itemRoutes = require('./routes/itemRoutes');
const { errorHandler, notFound } = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL ? process.env.CLIENT_URL.split(',') : '*',
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Campus Lost & Found API is running',
    dbConnected: mongoose.connection.readyState === 1,
  });
});

// Routes
app.use('/api/items', itemRoutes);

// 404 + error handling (must be last)
app.use('/api', notFound);
app.use(errorHandler);

// Connect to MongoDB, then start the server
async function start() {
  if (!MONGO_URI) {
    console.error(
      '\n❌ MONGO_URI is not set. Please create a .env file (see .env.example) with your MongoDB Atlas connection string.\n'
    );
    process.exit(1);
  }

  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB Atlas');

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('❌ Failed to connect to MongoDB:', err.message);
    process.exit(1);
  }
}

start();

// Handle unexpected DB disconnects gracefully instead of crashing
mongoose.connection.on('error', (err) => {
  console.error('MongoDB connection error:', err.message);
});

module.exports = app;
