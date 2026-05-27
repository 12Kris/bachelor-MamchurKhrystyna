const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./db');
const authRoutes = require('./routes/auth');
const savedJobsRoutes = require('./routes/savedJobs');
const vacanciesRoutes = require('./routes/vacancies');
const resumeRoutes = require('./routes/resume');
const { warmupEmbeddingModel } = require('./services/embeddingService');

const app = express();
const PORT = process.env.PORT || 3001;

connectDB();
warmupEmbeddingModel();

const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:5173,http://127.0.0.1:5173')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);
app.use(cors({ origin: allowedOrigins }));

app.use(express.json());

app.use((req, res, next) => {
  if (req.path.includes('saved-jobs') || req.path.includes('/resume')) {
    console.log(`[req] ${req.method} ${req.originalUrl}  auth=${!!req.headers.authorization}`);
    res.on('finish', () => console.log(`[res] ${req.method} ${req.originalUrl} -> ${res.statusCode}`));
  }
  next();
});

app.use('/api/auth', authRoutes);
app.use('/api/saved-jobs', savedJobsRoutes);
app.use('/api/vacancies', vacanciesRoutes);
app.use('/api/resume', resumeRoutes);

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error('Unhandled route error:', err);
  if (res.headersSent) return;
  res.status(500).json({ message: 'Something went wrong' });
});

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled promise rejection:', reason);
});

const server = app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// Kill stuck sockets so one slow request can't tie up a connection forever.
server.requestTimeout = 120_000;
server.headersTimeout = 125_000;
