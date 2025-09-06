import mongoose from 'mongoose';
import { config } from './config.js';

export async function connectDB() {
  if (!config.mongoUri) throw new Error('MONGO_URI missing');
  mongoose.set('strictQuery', true);
  await mongoose.connect(config.mongoUri, { dbName: 'skillbridge' });
  console.log('✅ Mongo connected');
}
