import { Redis } from "ioredis";
import ENV from "./env.js";
const redis = new Redis(ENV.REDIS_URI);
redis.once("connect", () => {
    console.log("Connect to redis successfully");
});
redis.on("connecting", () => {
    console.log("Redis connecting...");
});
redis.on("error", (error) => {
    console.log("Redis error", error);
});
export default redis;
//# sourceMappingURL=redis.js.map