import mongoose from "mongoose";
import ENV from "./env.js";

async function connectDB() {
  try {
    await mongoose.connect(ENV.MONGO_URI);
  } catch (error) {
    console.log("Error while connecting mongodb", error);
  }
  process.exit(1);
}

export default connectDB;
