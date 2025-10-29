import dotenv from 'dotenv';
import app from './app.js';
import { connectToDatabase, sequelize } from './config/database.js';
import './models/index.js';

dotenv.config();

const port = process.env.PORT || 4000;

const startServer = async () => {
  try {
    await connectToDatabase();
    await sequelize.sync();
    app.listen(port, () => {
      console.log(`Server listening on port ${port}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
