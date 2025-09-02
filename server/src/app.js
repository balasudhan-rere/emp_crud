import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB  from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import employeeRoutes from './routes/employeeRoutes.js';


dotenv.config();
connectDB();


const app = express();
const PORT = process.env.PORT || 5000;


app.use(express.json());
app.use(
cors({
origin: process.env.CLIENT_URL?.split(',') || 'http://localhost:5173',
credentials: false
})
);


app.get('/', (_req, res) => res.send('API running'));
app.use('/api/auth', authRoutes);
app.use('/api/employees', employeeRoutes);


app.use((err, _req, res, _next) => {
console.error('Unhandled error:', err);
res.status(500).json({ message: 'Internal Server Error' });
});


app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));