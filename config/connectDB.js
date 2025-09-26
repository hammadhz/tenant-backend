import mongoose from "mongoose";

const mongoURL = "mongodb://127.0.0.1:27017/myDB";

const connectDB = async () => {
  try {
    await mongoose.connect(mongoURL, {
      connectTimeoutMS: 5000, // Connection timeout after 5 seconds
      socketTimeoutMS: 45000, // Socket timeout after 45 seconds
      serverSelectionTimeoutMS: 5000, // Server selection timeout
      maxPoolSize: 10, // Maximum number of connections in the pool
      family: 4, // Use IPv4, skip trying IPv6
    });
    console.log("Successfully connected to MongoDB");
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    throw new Error(`Failed connecting DB: ${error.message}`);
  }
};

export default connectDB;
