import mongoose from "mongoose";
import ENV from "./env.js";
export async function connectDB() {
    try {
        await mongoose.connect(ENV.MONGO_URI);
        console.log("Mongodb connected successfully");
    }
    catch (error) {
        console.error("Error while connecting mongodb:", error);
        process.exit(1);
    }
}
