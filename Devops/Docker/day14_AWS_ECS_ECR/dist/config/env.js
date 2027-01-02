import "dotenv/config";
export function requiredEnv(key) {
    if (process.env[key]) {
        return process.env[key];
    }
    throw new Error(`Required Environmental variable ${key}`);
}
const ENV = {
    MONGO_URI: requiredEnv("MONGO_URI"),
    REDIS_URI: requiredEnv("REDIS_URI"),
};
export default ENV;
//# sourceMappingURL=env.js.map