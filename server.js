import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import cors from 'cors';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// Security middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true
  }
}));

app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://yourdomain.com'] 
    : ['http://localhost:8080', 'http://localhost:8081'],
  credentials: true
}));

app.use(express.json({ limit: '10mb' }));

// Rate limiting
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 attempts per window
  message: {
    error: 'Too many login attempts, please try again later.',
    remainingTime: '15 minutes'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // 100 requests per window
  message: {
    error: 'Too many requests, please try again later.'
  }
});

// Admin credentials (in production, use environment variables)
const ADMIN_CREDENTIALS = {
  username: 'tieungucoder',
  passwordHash: bcrypt.hashSync('Trantran2904@@', 12),
  secondPasswordHash: bcrypt.hashSync('0x617a1abc0c8c8f470f1752879931d2f884a8454b', 12),
  salt: crypto.randomBytes(32).toString('hex')
};

// JWT secret (in production, use environment variable)
const JWT_SECRET = process.env.JWT_SECRET || crypto.randomBytes(64).toString('hex');

// Session storage (in production, use Redis)
const activeSessions = new Map();
const failedLoginAttempts = new Map();

// IP whitelist for admin access (optional)
const ADMIN_IP_WHITELIST = process.env.ADMIN_IP_WHITELIST ? 
  process.env.ADMIN_IP_WHITELIST.split(',') : 
  ['127.0.0.1', '::1', 'localhost'];

// Audit logging
const auditLog = (action, ip, user, details = {}) => {
  const logEntry = {
    timestamp: new Date().toISOString(),
    action,
    ip,
    user,
    userAgent: details.userAgent,
    success: details.success,
    details: details.details
  };
  
  console.log('AUDIT LOG:', JSON.stringify(logEntry));
  
  // In production, save to database
  // await saveAuditLog(logEntry);
};

// Middleware to check IP whitelist
const checkIPWhitelist = (req, res, next) => {
  const clientIP = req.ip || req.connection.remoteAddress;
  
  if (!ADMIN_IP_WHITELIST.includes(clientIP)) {
    auditLog('IP_BLOCKED', clientIP, 'unknown', {
      success: false,
      details: `IP ${clientIP} not in whitelist`
    });
    return res.status(403).json({ 
      error: 'Access denied from this IP address' 
    });
  }
  
  next();
};

// Middleware to verify JWT token
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    
    // Check if session is still active
    if (!activeSessions.has(decoded.sessionId)) {
      return res.status(401).json({ error: 'Session expired' });
    }
    
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};

// Login endpoint with enhanced security
app.post('/api/auth/login', loginLimiter, checkIPWhitelist, async (req, res) => {
  const { username, password, secondPassword } = req.body;
  const clientIP = req.ip || req.connection.remoteAddress;
  const userAgent = req.headers['user-agent'];
  
  try {
    // Check if IP is blocked due to too many failed attempts
    const failedAttempts = failedLoginAttempts.get(clientIP) || 0;
    if (failedAttempts >= 10) {
      auditLog('LOGIN_BLOCKED', clientIP, username, {
        success: false,
        userAgent,
        details: 'Too many failed attempts'
      });
      return res.status(429).json({ 
        error: 'Account temporarily locked due to too many failed attempts',
        remainingTime: '1 hour'
      });
    }
    
    // Verify first password
    if (username !== ADMIN_CREDENTIALS.username || 
        !bcrypt.compareSync(password, ADMIN_CREDENTIALS.passwordHash)) {
      
      failedLoginAttempts.set(clientIP, failedAttempts + 1);
      
      auditLog('LOGIN_FAILED', clientIP, username, {
        success: false,
        userAgent,
        details: 'Invalid username or first password'
      });
      
      return res.json({ 
        success: false, 
        error: 'Invalid username or password',
        requiresSecondPassword: false
      });
    }
    
    // If no second password provided, require it
    if (!secondPassword) {
      auditLog('LOGIN_PARTIAL', clientIP, username, {
        success: false,
        userAgent,
        details: 'First password correct, waiting for second password'
      });
      
      return res.json({ 
        success: false, 
        requiresSecondPassword: true 
      });
    }
    
    // Verify second password
    if (!bcrypt.compareSync(secondPassword, ADMIN_CREDENTIALS.secondPasswordHash)) {
      failedLoginAttempts.set(clientIP, failedAttempts + 1);
      
      auditLog('LOGIN_FAILED', clientIP, username, {
        success: false,
        userAgent,
        details: 'Invalid second password'
      });
      
      return res.json({ 
        success: false, 
        error: 'Invalid second password',
        requiresSecondPassword: true
      });
    }
    
    // Login successful
    failedLoginAttempts.delete(clientIP);
    
    const sessionId = crypto.randomBytes(32).toString('hex');
    const token = jwt.sign(
      { 
        username, 
        sessionId,
        iat: Math.floor(Date.now() / 1000),
        exp: Math.floor(Date.now() / 1000) + (24 * 60 * 60) // 24 hours
      }, 
      JWT_SECRET
    );
    
    // Store active session
    activeSessions.set(sessionId, {
      username,
      ip: clientIP,
      userAgent,
      createdAt: new Date(),
      lastActivity: new Date()
    });
    
    auditLog('LOGIN_SUCCESS', clientIP, username, {
      success: true,
      userAgent,
      details: 'Login successful'
    });
    
    res.json({ 
      success: true, 
      token,
      user: username,
      expiresIn: 24 * 60 * 60
    });
    
  } catch (error) {
    console.error('Login error:', error);
    auditLog('LOGIN_ERROR', clientIP, username, {
      success: false,
      userAgent,
      details: error.message
    });
    
    res.status(500).json({ 
      success: false, 
      error: 'Internal server error' 
    });
  }
});

// Logout endpoint
app.post('/api/auth/logout', verifyToken, (req, res) => {
  const { sessionId } = req.user;
  const clientIP = req.ip || req.connection.remoteAddress;
  
  // Remove session
  activeSessions.delete(sessionId);
  
  auditLog('LOGOUT', clientIP, req.user.username, {
    success: true,
    userAgent: req.headers['user-agent'],
    details: 'Logout successful'
  });
  
  res.json({ success: true });
});

// Verify token endpoint
app.get('/api/auth/verify', verifyToken, (req, res) => {
  const sessionId = req.user.sessionId;
  const session = activeSessions.get(sessionId);
  
  if (session) {
    // Update last activity
    session.lastActivity = new Date();
    activeSessions.set(sessionId, session);
  }
  
  res.json({ 
    success: true, 
    user: req.user.username,
    sessionValid: true
  });
});

// Protected admin endpoints
app.get('/api/admin/dashboard', verifyToken, apiLimiter, (req, res) => {
  auditLog('DASHBOARD_ACCESS', req.ip, req.user.username, {
    success: true,
    userAgent: req.headers['user-agent'],
    details: 'Dashboard accessed'
  });
  
  res.json({ 
    success: true, 
    message: 'Dashboard data',
    user: req.user.username
  });
});

// Serve static files in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'dist')));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
}

// Cleanup expired sessions every hour
setInterval(() => {
  const now = new Date();
  for (const [sessionId, session] of activeSessions.entries()) {
    const timeDiff = now - session.lastActivity;
    if (timeDiff > 24 * 60 * 60 * 1000) { // 24 hours
      activeSessions.delete(sessionId);
      auditLog('SESSION_EXPIRED', session.ip, session.username, {
        success: true,
        details: 'Session expired and cleaned up'
      });
    }
  }
}, 60 * 60 * 1000); // Every hour

// Cleanup failed login attempts every hour
setInterval(() => {
  failedLoginAttempts.clear();
}, 60 * 60 * 1000); // Every hour

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🔒 Security features enabled:`);
  console.log(`   - Rate limiting`);
  console.log(`   - IP whitelist`);
  console.log(`   - JWT authentication`);
  console.log(`   - Audit logging`);
  console.log(`   - Session management`);
  console.log(`   - Helmet security headers`);
});

export default app;
