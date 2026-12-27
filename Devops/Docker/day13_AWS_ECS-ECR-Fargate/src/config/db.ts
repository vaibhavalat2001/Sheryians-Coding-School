import mongoose from "mongoose";
import ENV from "./env.js";

async function connectDB() {
  try {
    await mongoose.connect(ENV.MONGO_URI);
    console.log("Mongodb connected successfully");
  } catch (error) {
    console.error("Error while connecting mongodb", error);
    throw error;
  }
}

export default connectDB;
