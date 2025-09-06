import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import { connectDB } from './src/db.js';
import { config } from './src/config.js';

import authRoutes from './src/routes/auth.js';
import assessmentRoutes from './src/routes/assessment.js';
import insightRoutes from './src/routes/insights.js';

const app = express();
app.use(helmet());
app.use(cookieParser());
app.use(express.json({ limit: '1mb' }));
app.use(cors({ origin: config.corsOrigin, credentials: true }));
app.use(rateLimit({ windowMs: 60_000, limit: 120 }));

app.get('/api/health', (_, res) => res.json({ ok: true }));
app.use('/api/auth', authRoutes);
app.use('/api/assessment', assessmentRoutes);
app.use('/api/insights', insightRoutes);

connectDB().then(() => {
  app.listen(config.port, () => console.log(`✅ Server running on :${config.port}`));
}).catch(err => {
  console.error('Mongo connection error:', err.message);
  process.exit(1);
});
