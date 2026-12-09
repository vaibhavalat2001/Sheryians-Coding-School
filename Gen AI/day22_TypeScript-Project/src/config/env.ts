import "dotenv/config";

function requiredEvn(variableName: string): string | never {
  if (!process.env[variableName]) {
    throw new Error(`Environmental ${variableName} is required`);
  }
  return process.env[variableName];
}

interface Env {
  readonly MONGO_URI: string;
}

const ENV: Env = {
  MONGO_URI: requiredEvn("MONGO_URI"),
};

export default ENV;
