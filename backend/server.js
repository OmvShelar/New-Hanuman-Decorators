require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
const cookieParser = require('cookie-parser');

const connectDB = require('./config/db');
const { configureCloudinary } = require('./config/cloudinary');
const { apiLimiter } = require('./middleware/rateLimiters');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');

const publicRoutes = require('./routes/publicRoutes');
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const publicController = require('./controllers/publicController');

const app = express();

// Trust reverse proxy (Render, Railway, Vercel) for secure cookies & rate limiting
app.set('trust proxy', 1);

// Security & compression middleware
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);
app.use(compression());

const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
  })
);

app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true, limit: '5mb' }));
app.use(cookieParser());
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));

// Serve uploaded & seeded media cleanly
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    status: 'ok',
    service: 'New Hanuman Decorators API',
    timestamp: new Date().toISOString(),
  });
});

// Dynamic SEO files
app.get('/sitemap.xml', publicController.getSitemap);
app.get('/robots.txt', publicController.getRobots);

// API Routes
app.use('/api', apiLimiter);
app.use('/api/public', publicRoutes);
app.use('/api/admin/auth', authRoutes);
app.use('/api/admin', adminRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

const { ensureInitialContentSeeded } = require('./scripts/seedContent');
const Admin = require('./models/Admin');

const PORT = Number(process.env.PORT || 5000);

async function ensureInitialAdminFromEnv() {
  const email = process.env.INITIAL_ADMIN_EMAIL?.trim();
  const password = process.env.INITIAL_ADMIN_PASSWORD;
  if (!email || !password || password.length < 8) return;

  const count = await Admin.countDocuments();
  if (count === 0) {
    await Admin.create({
      name: process.env.INITIAL_ADMIN_NAME?.trim() || 'Owner',
      email: email.toLowerCase(),
      password,
      role: 'owner',
      isActive: true,
    });
    console.log(`[Auth] Initial owner administrator bootstrapped from environment for ${email.toLowerCase()}`);
  }
}

async function startServer() {
  if (!process.env.JWT_SECRET) {
    console.warn('[Auth] WARNING: JWT_SECRET is not set in environment. Please set JWT_SECRET before deploying.');
    process.env.JWT_SECRET = 'dev-only-replace-jwt-secret-before-production';
  }
  await connectDB();
  configureCloudinary();
  await ensureInitialContentSeeded();
  await ensureInitialAdminFromEnv();

  app.listen(PORT, () => {
    console.log(`[Server] New Hanuman Decorators API running on port ${PORT}`);
  });
}

if (require.main === module) {
  startServer();
}

module.exports = app;
