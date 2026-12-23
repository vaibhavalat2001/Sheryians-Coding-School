import "dotenv/config";
interface Env {
    MONGO_URI: string;
    REDIS_URI: string;
}
declare const ENV: Readonly<Env>;
export default ENV;
//# sourceMappingURL=env.d.ts.map