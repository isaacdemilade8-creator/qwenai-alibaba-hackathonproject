const mongoose = require("mongoose");

mongoose.set("bufferCommands", false);

// Connect to MongoDB once when the server starts.
const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is not set in .env file");
    }

    console.log("🔗 Attempting to connect to MongoDB...");
    
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 30000,  // Increased from 10000 to 30 seconds
      socketTimeoutMS: 45000,
      connectTimeoutMS: 30000,
    });

    console.log("✓ MongoDB connected successfully");
  } catch (error) {
    console.error("\n❌ MongoDB Connection Error:");
    console.error(error.message);
    
    if (error.message.includes("ECONNREFUSED")) {
      console.error("\n→ Possible fixes:");
      console.error("  1. Add your IP to MongoDB Atlas Network Access");
      console.error("  2. Check if your MongoDB cluster is running/active");
      console.error("  3. Verify network connectivity to MongoDB");
    }
    
    if (error.message.includes("ETIMEDOUT") || error.message.includes("EHOSTUNREACH")) {
      console.error("\n→ Network connectivity issue — check:");
      console.error("  1. Your firewall/antivirus blocking port 27017");
      console.error("  2. Your ISP or network blocking MongoDB connections");
      console.error("  3. VPN settings if you're using a VPN");
    }
    
    // Don't exit immediately — allow the server to start but warn about DB issues
    console.warn("\n⚠️  Server starting without MongoDB. API calls will fail until DB is connected.\n");
  }
};

module.exports = connectDB;
