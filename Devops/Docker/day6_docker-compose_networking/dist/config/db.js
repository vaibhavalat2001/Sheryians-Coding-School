import mongoose from "mongoose";
import ENV from "./env.js";
async function connectDB() {
    try {
        await mongoose.connect(ENV.MONGO_URI);
        console.log("Mongodb connected successfully");
    }
    catch (error) {
        console.log("Error while connecting mongodb:", error);
        console.log("Shutting the server");
        process.exit(1);
    }
}
export default connectDB;
//# sourceMappingURL=db.js.map