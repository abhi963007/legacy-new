import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import apartmentsRouter from './routes/apartments.js';
import inquiriesRouter from './routes/inquiries.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API routes
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'the-legacey-api' });
});
app.use('/api/apartments', apartmentsRouter);
app.use('/api/inquiries', inquiriesRouter);

// Production static React build serving
const distDir = path.join(__dirname, '..', 'client', 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) return next();
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`The Legacey Node server running on http://localhost:${PORT}`);
});
