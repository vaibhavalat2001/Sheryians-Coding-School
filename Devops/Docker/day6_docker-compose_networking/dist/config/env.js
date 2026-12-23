import "dotenv/config";
function requireEnv(key) {
    if (process.env[key]) {
        return process.env[key];
    }
    throw new Error(`Environmental variable ${key} is required but not set.`);
}
const ENV = {
    MONGO_URI: requireEnv("MONGO_URI"),
    REDIS_URI: requireEnv("REDIS_URI"),
};
export default ENV;
//# sourceMappingURL=env.js.map