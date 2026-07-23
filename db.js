const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config({ path: path.join(__dirname, "Config", "config.env") });

const connectToMongo = async () => {
  const uri = process.env.NEW_MONGO_URI || process.env.MONGO_URI;
  if (!uri) {
    throw new Error("NEW_MONGO_URI (or MONGO_URI) is not set in Config/config.env");
  }

  // Redact credentials in logs
  const safeUri = uri.replace(/\/\/([^:]+):([^@]+)@/, "//$1:***@");
  console.log("Connecting to MongoDB:", safeUri);

  await mongoose.connect(uri, { serverSelectionTimeoutMS: 15000 });
  console.log("Connected to the database");
};

module.exports = connectToMongo;
