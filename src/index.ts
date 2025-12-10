import express from 'express';
import cors from 'cors';
import moviesRouter from './routes/movies';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/movies', moviesRouter);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Disney Movies Service running on port ${PORT}`);
});

export default app;
