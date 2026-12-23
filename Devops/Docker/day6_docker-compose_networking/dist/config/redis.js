import { Redis } from "ioredis";
import ENV from "./env.js";
const redis = new Redis(ENV.REDIS_URI);
redis.once("connect", () => {
    console.log("Connect to Redis successfully");
});
redis.on("connecting", () => {
    console.log("Connecting to Redis...");
});
redis.on("error", (err) => {
    console.log("Redis error:", err);
});
export default redis;
//# sourceMappingURL=redis.js.map