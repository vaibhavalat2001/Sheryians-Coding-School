export default function sendResponse(res, statusCode, message, data) {
    res.status(statusCode).json({
        message,
        data,
    });
}
//# sourceMappingURL=respose.utils.js.map