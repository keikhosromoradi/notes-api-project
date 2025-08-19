import express from 'express';
import dotenv from 'dotenv';
import { sequelize } from './config/db';
import noteRoutes from './routes/notes';
import authRoutes from './routes/auth';
import './models/associations';
import bookRoutes from './routes/book';








dotenv.config();

const app = express();
const PORT = process.env.PORT;


app.use(express.json());

app.use('/books', bookRoutes);



app.get('/', (_req, res) => {
  res.send("hello world");
});

app.use('/notes', noteRoutes);
app.use('/', authRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);

  sequelize.authenticate()
    .then(() => {
      console.log('✅ successfuly connect to database');
      return sequelize.sync();
    })
    .then(() => console.log(' tables are ready '))
    .catch(err => console.error('can not connect:', err));
});
