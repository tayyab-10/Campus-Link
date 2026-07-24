const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");
const fs = require("fs");

// Local: load Config/config.env if present. On Render, use dashboard env vars.
const envPath = path.join(__dirname, "Config", "config.env");
if (fs.existsSync(envPath)) {
  dotenv.config({ path: envPath });
} else {
  dotenv.config();
}

const connectToMongo = async () => {
  const uri = process.env.NEW_MONGO_URI || process.env.MONGO_URI;
  if (!uri) {
    throw new Error(
      "NEW_MONGO_URI (or MONGO_URI) is not set. Add it in Render Environment or Config/config.env locally."
    );
  }

  const safeUri = uri.replace(/\/\/([^:]+):([^@]+)@/, "//$1:***@");
  console.log("Connecting to MongoDB:", safeUri);

  await mongoose.connect(uri, { serverSelectionTimeoutMS: 15000 });
  console.log("Connected to the database");
};

module.exports = connectToMongo;
