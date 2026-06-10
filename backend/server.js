require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const mongoSanitize = require('./src/middlewares/mongoSanitize.middleware');

const connectDB = require('./src/config/db');
const cartService = require('./src/services/cart.service');
const cartRoutes = require('./src/routes/cart.routes');
const apiLimiter = require('./src/middlewares/rateLimiter.middleware');
const concurrencyLock = require('./src/middlewares/concurrencyLock.middleware');
const errorHandler = require('./src/middlewares/error.middleware');

const app = express();

// Connect to MongoDB
connectDB().then(() => {
  // Seed database if empty
  cartService.seedInitialData();
});

// 1. Security HTTP Headers
app.use(helmet());

// 2. CORS setup
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:3000'
];

const corsOptions = {
  origin: function (origin, callback) {
    // allow requests with no origin (like server-to-server or postman)
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) !== -1 || /^http:\/\/localhost:\d+$/.test(origin)) {
      return callback(null, true);
    }
    return callback(new Error('Not allowed by CORS'));
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
};
app.use(cors(corsOptions));

// 3. Body parser, reading data from body into req.body
app.use(express.json({ limit: '10kb' })); // limit size to prevent DOS

// 4. Data sanitization against NoSQL query injection
app.use(mongoSanitize);

// 5. Apply rate limiter and concurrency lock to cart API
app.use('/api/cart', apiLimiter, concurrencyLock);

// 6. Mount cart routes
app.use('/api/cart', cartRoutes);

// 7. Base/healthcheck route
app.get('/', (req, res) => {
  res.status(200).json({ status: 'success', message: 'ApexCart API is running smoothly' });
});

// 8. Handle 404 routes
app.use((req, res, next) => {
  const err = new Error(`Can't find ${req.originalUrl} on this server!`);
  res.status(404);
  next(err);
});

// 9. Global Error Handling Middleware
app.use(errorHandler);

// Listen to port
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
