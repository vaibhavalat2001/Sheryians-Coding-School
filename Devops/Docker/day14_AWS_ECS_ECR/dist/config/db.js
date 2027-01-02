import mongoose from "mongoose";
import ENV from "./env.js";
async function connectDB() {
    try {
        await mongoose.connect(ENV.MONGO_URI);
    }
    catch (error) { }
}
export default connectDB;
//# sourceMappingURL=db.js.map