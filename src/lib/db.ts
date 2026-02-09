import mongoose from 'mongoose';
import { serverConfig } from '@/config/server';

const MONGODB_URI = serverConfig.db.uri;

if (!MONGODB_URI) {
  throw new Error('Por favor define la variable MONGODB_URI en tu archivo .env.local');
}

/**
 * Global es usado aquí para mantener una conexión cacheada a través de recargas en caliente
 * en desarrollo. Esto previene que se creen conexiones exponencialmente durante el desarrollo.
 */
interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  var mongoose: MongooseCache | undefined;
}

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function connectDB() {
  if (cached!.conn) {
    return cached!.conn;
  }

  if (!cached!.promise) {
    const opts = {
      bufferCommands: false
    };

    cached!.promise = mongoose.connect(MONGODB_URI!, opts).then(mongoose => mongoose);
  }

  try {
    cached!.conn = await cached!.promise;
  } catch (e) {
    cached!.promise = null;
    throw e;
  }

  return cached!.conn;
}

export default connectDB;
