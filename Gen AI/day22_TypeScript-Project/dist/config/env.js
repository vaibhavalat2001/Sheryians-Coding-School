import "dotenv/config";
function requiredEvn(variableName) {
    if (!process.env[variableName]) {
        throw new Error(`Environmental ${variableName} is required`);
    }
    return process.env[variableName];
}
const ENV = {
    MONGO_URI: requiredEvn("MONGO_URI"),
};
export default ENV;
