const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');

// connect to auth routes
const authRoutes = require('./routes/authRoutes');

const app = express();

connectDB();


app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
  res.send('backend is running');
});

const PORT = process.env.PORT || 5000;
const HOST = '0.0.0.0';

app.listen(PORT, HOST, () => {
  console.log(`Server is running on port ${PORT} and host ${HOST}`);
});