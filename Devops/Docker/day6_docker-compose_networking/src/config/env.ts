import "dotenv/config";

function requireEnv(key: string): string | never {
  if (process.env[key]) {
    return process.env[key];
  }

  throw new Error(`Environmental variable ${key} is required but not set.`);
}

interface Env {
  MONGO_URI: string;
  REDIS_URI: string;
}

const ENV: Readonly<Env> = {
  MONGO_URI: requireEnv("MONGO_URI"),
  REDIS_URI: requireEnv("REDIS_URI"),
};

export default ENV;
