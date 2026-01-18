const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const employeeRoutes = require('./routers/employeeRouter');

const app = express();
const PORT = 3001;

// Morgan middleware for logging API calls
// 'dev' format: colored output with method, url, status, response time
// Custom format for more detailed error logging
morgan.token('error-message', (req, res) => {
  return res.locals.error ? res.locals.error.message : '';
});

app.use(morgan('dev')); // Use 'dev' format for development (colored, concise)
// Uncomment below for more detailed logging in production
// app.use(morgan(':method :url :status :response-time ms - :res[content-length] :error-message'));

// CORS Configuration - Allow requests from frontend
// More permissive for development
const corsOptions = {
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps, Postman, or same-origin)
    if (!origin) return callback(null, true);
    
    // Allow localhost and 127.0.0.1 on any port
    const allowedOrigins = [
      /^http:\/\/localhost(:\d+)?$/,
      /^http:\/\/127\.0\.0\.1(:\d+)?$/,
      'http://localhost:3000',
      'http://127.0.0.1:3000'
    ];
    
    const isAllowed = allowedOrigins.some(allowed => {
      if (typeof allowed === 'string') {
        return origin === allowed;
      }
      return allowed.test(origin);
    });
    
    if (isAllowed) {
      callback(null, true);
    } else {
      console.warn('⚠️ CORS blocked origin:', origin);
      callback(null, true); // Allow anyway for development
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  exposedHeaders: ['Content-Type'],
  credentials: true,
  optionsSuccessStatus: 200,
  preflightContinue: false
};

// Apply CORS before other middleware
app.use(cors(corsOptions));

// Log all incoming requests for debugging
app.use((req, res, next) => {
  console.log(`📥 ${req.method} ${req.url} - Origin: ${req.headers.origin || 'none'}`);
  if (req.method === 'OPTIONS') {
    console.log('🔍 CORS Preflight Request detected');
  }
  next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Handle preflight requests explicitly for all routes
app.options('*', cors(corsOptions));

// Routes
app.use('/api/employees', employeeRoutes);

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error Stack:', err.stack);
  console.error('Error Details:', {
    message: err.message,
    method: req.method,
    url: req.url,
    body: req.body,
    params: req.params,
    query: req.query
  });
  
  // Store error in response locals for morgan logging
  res.locals.error = err;
  
  res.status(500).json({ 
    success: false, 
    message: 'Something went wrong!', 
    error: err.message 
  });
});

// 404 handler
app.use((req, res) => {
  console.warn(`404 - Route not found: ${req.method} ${req.url}`);
  res.status(404).json({ 
    success: false, 
    message: 'Route not found' 
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
  console.log(`   Health check: http://localhost:${PORT}/api/health`);
  console.log(`   API base URL: http://localhost:${PORT}/api/employees`);
}).on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`❌ Port ${PORT} is already in use. Please stop the other server or change the PORT in .env`);
  } else {
    console.error('❌ Server error:', err.message);
  }
  process.exit(1);
});
