require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');
const { connectDB, getModels } = require('./config/db');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Database Initialization
connectDB();

// API Routers
const createAuthRouter = require('./routes/auth');
const createCoursesRouter = require('./routes/courses');
const createBookingsRouter = require('./routes/bookings');
const createCertificatesRouter = require('./routes/certificates');
const createBlogsRouter = require('./routes/blogs');
const createContactsRouter = require('./routes/contacts');

// Mount Routes
app.use('/api/auth', createAuthRouter(getModels));
app.use('/api/courses', createCoursesRouter(getModels));
app.use('/api/bookings', createBookingsRouter(getModels));
app.use('/api/certificates', createCertificatesRouter(getModels));
app.use('/api/blogs', createBlogsRouter(getModels));
app.use('/api/contacts', createContactsRouter(getModels));

// Static files for client build (production prep)
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../frontend/dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, '../frontend', 'dist', 'index.html'));
  });
} else {
  app.get('/', (req, res) => {
    res.send('CNC Networking Academy API is running...');
  });
}

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Internal Server Error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
