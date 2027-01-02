export function sendResponse(res, statusCode, message, data) {
    return res.send(statusCode).json({
        message,
        data,
    });
}
//# sourceMappingURL=sendResponse.utils.js.map