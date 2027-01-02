import winston from "winston";
export const logger = winston.createLogger({
    level: process.env.LOG_LEVEL || "http",
    format: winston.format.combine(winston.format.colorize(), winston.format.timestamp(), winston.format.printf(({ level, timestamp, message }) => {
        return `[${level}] ${timestamp} : ${message}`;
    })),
    transports: [new winston.transports.Console()],
});
// logger.error("logger initialized");
// logger.warn("logger initialized");
// logger.info("logger initialized");
// logger.http("logger initialized");
// logger.verbose("logger initialized");
// logger.debug("logger initialized");
// logger.silly("logger initialized");
/*
 * Levels
 * error: 0
 * warn: 1
 * info: 2
 * http: 3
 * verbose: 4
 * debug: 5
 * silly: 6
 */ 
//# sourceMappingURL=logger.js.map