import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

const connectDB = async () => {
  mongoose.set("strictQuery", false);

  try {
    const uri = process.env.DB_URI as string;
    if (!uri) throw new Error("DB_URI is not set");

    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });

    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection error:", error);

    if (process.env.NODE_ENV !== "production") {
      console.log("Starting in-memory MongoDB for development fallback...");
      try {
        const mongod = await MongoMemoryServer.create();
        const memUri = mongod.getUri();
        await mongoose.connect(memUri);
        console.log("Connected to in-memory MongoDB (development)");
      } catch (memErr) {
        console.error("Failed to start in-memory MongoDB:", memErr);
        process.exit(1);
      }
    } else {
      process.exit(1);
    }
  }
};

export default connectDB;
