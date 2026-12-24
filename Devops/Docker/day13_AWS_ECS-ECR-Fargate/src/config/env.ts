function requiredEnv(key: string): string | never {
  if (process.env[key]) {
    return process.env[key];
  }

  throw new Error(`required environmental variable ${key}`);
}

interface Env {
  MONGO_URI: string;
  REDIS_URI: string;
}

const ENV: Readonly<Env> = {
  MONGO_URI: requiredEnv("MONGO_URI"),
  REDIS_URI: requiredEnv("REDIS_URI"),
};

export default ENV;
