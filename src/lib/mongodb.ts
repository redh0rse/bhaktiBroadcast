import mongoose from "mongoose"

const MONGODB_URI = process.env.MONGODB_URI

if (!MONGODB_URI) {
  throw new Error("Please define MONGODB_URI in .env.local")
}

// Global cache (prevents multiple connections in dev mode)
let cached = (global as any).mongoose

if (!cached) {
  cached = (global as any).mongoose = {
    conn: null,
    promise: null,
  }
}

export async function connectDB() {
  try {
    // If already connected, return existing connection
    if (cached.conn) {
      console.log("Using existing MongoDB connection")
      return cached.conn
    }

    // If no promise yet, create new connection
    if (!cached.promise) {
      console.log("Creating new MongoDB connection...")

      cached.promise = mongoose.connect(MONGODB_URI as string, {
        bufferCommands: false,
      })
    }

    // Wait for connection
    cached.conn = await cached.promise

    console.log("MongoDB connected successfully")

    return cached.conn
  } catch (error: any) {
    console.error("MONGODB CONNECTION ERROR:", error)
    throw new Error(error.message)
  }
}