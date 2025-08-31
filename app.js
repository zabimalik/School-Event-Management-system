const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const studentRoutes = require('./routes/Route');
const EventRoutes = require('./routes/eventroute');
const path = require('path');
const fs = require('fs');
const cors = require('cors');
const app = express();
const PORT = 5000;

// Middleware
app.use(bodyParser.json());
app.use(cors());

// Database Connection
mongoose.connect('mongodb+srv://zabimalik745:MS1GHZGcijgXFvG7@cluster0.mhu2t.mongodb.net/event-app').then(() => {
  console.log('Connected to MongoDB');
}).catch((err) => {
  console.error('MongoDB connection error:', err.message);
});

// Routes
app.use('/', studentRoutes);
app.use('/api/events', EventRoutes);
app.use('/image', express.static('image'));
// Server Start

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
