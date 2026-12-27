import { Redis } from "ioredis";
import ENV from "./env.js";
const redis = new Redis(ENV.REDIS_URI);
redis.once("connect", () => {
    console.log("Connect to Redis successful");
});
redis.on("connecting", () => {
    console.log("Redis connecting...");
});
redis.on("error", (err) => {
    console.log("Redis error:", err);
});
export default redis;
//# sourceMappingURL=redis.js.map