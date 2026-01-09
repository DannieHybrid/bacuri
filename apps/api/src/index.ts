import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { simulateRouter } from './routes/simulate';
import { contractRouter } from './routes/contract';
import { scenarioRouter } from './routes/scenarios';
import { explainRouter } from './routes/explain';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API routes
app.use('/api/simulate', simulateRouter);
app.use('/api/contract', contractRouter);
app.use('/api/scenarios', scenarioRouter);
app.use('/api/explain', explainRouter);

app.listen(PORT, () => {
  console.log(`🚀 API server running on http://localhost:${PORT}`);
});
