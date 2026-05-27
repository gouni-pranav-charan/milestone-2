// config/db.js
// Handles MongoDB connection using Mongoose

const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/mongoose_crud_demo";
    await mongoose.connect(uri);
    console.log("MongoDB Connected: " + mongoose.connection.host);
  } catch (error) {
    console.error("MongoDB connection error: " + error.message);
    process.exit(1);
  }
};

const disconnectDB = async () => {
  await mongoose.disconnect();
  console.log("MongoDB Disconnected");
};

module.exports = { connectDB, disconnectDB };
