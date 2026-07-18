const dns = require('dns');
// Set DNS servers only in development to avoid issues with some ISPs/Local setups
// In Vercel/Production, we use the default environment DNS
if (process.env.NODE_ENV !== 'production' && !process.env.VERCEL) {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
}

const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const connectCloudinary = require('./config/cloudinary');
const { app,httpServer } = require('./config/socket');

dotenv.config();
connectDB();
connectCloudinary();


//Middleware 
const allowedOrigins = [
  "https://global-connect-networking-platform-doty.onrender.com",
  "https://global-connect-networking-platform-nu.vercel.app", // Added common Vercel frontend URL
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:3000"
];

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin || allowedOrigins.indexOf(origin) !== -1 || origin.endsWith('.vercel.app')) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: "10mb" }));

// Routes
app.get('/', (req, res) => {
  res.send('Global Connect API is running...');
});

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/posts', require('./routes/postRoutes'));
app.use('/api/messages', require('./routes/messageRoutes'));
app.use('/api/jobs', require('./routes/jobRoutes'));
app.use('/api/search', require('./routes/searchRoutes'));
app.use('/api/admin',require('./routes/adminRoutes'))



const PORT = process.env.PORT || 5003;

if (process.env.NODE_ENV !== 'production' || !process.env.VERCEL) {
  httpServer.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;



