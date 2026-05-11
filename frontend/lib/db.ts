import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;
const BACKEND_API_URL = process.env.BACKEND_API_URL || process.env.NEXT_PUBLIC_BACKEND_API_URL;

declare global {
  var mongooseCache:
    | {
        conn: typeof mongoose | null;
        promise: Promise<typeof mongoose> | null;
      }
    | undefined;
}

const cached = global.mongooseCache ?? { conn: null, promise: null };

global.mongooseCache = cached;

export const hasBackendApi = Boolean(BACKEND_API_URL);
export const hasDirectDatabase = Boolean(MONGODB_URI);
export const isDemoMode = !hasDirectDatabase && !hasBackendApi;

export async function connectToDatabase() {
  if (!MONGODB_URI) {
    return null;
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
      dbName: process.env.MONGODB_DB || "aplus-academy",
    });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}
