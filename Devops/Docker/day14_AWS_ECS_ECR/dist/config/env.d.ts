import "dotenv/config";
export declare function requiredEnv(key: string): string;
interface Env {
    MONGO_URI: string;
    REDIS_URI: string;
}
declare const ENV: Readonly<Env>;
export default ENV;
//# sourceMappingURL=env.d.ts.map