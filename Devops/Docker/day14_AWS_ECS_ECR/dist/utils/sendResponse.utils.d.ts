import type { Response } from "express";
export declare function sendResponse<T extends unknown>(res: Response, statusCode: number, message: string, data?: T): Response<any, Record<string, any>>;
//# sourceMappingURL=sendResponse.utils.d.ts.map