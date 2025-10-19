"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.globalErrorHandler = void 0;
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const globalErrorHandler = (err, req, res, next) => {
    const statusCode = http_status_codes_1.default.INTERNAL_SERVER_ERROR;
    const responseError = {
        status: "error",
        message: "",
        errors: err,
    };
    // Jod Error Check;
    if (err.name == "ZodError") {
        const updateErrors = JSON.parse(err.message).map((error) => {
            return {
                path: error.path[0],
                message: error.message,
            };
        });
        responseError.message = err.name;
        responseError.errors = updateErrors;
    }
    res.status(statusCode).json({ ...responseError });
};
exports.globalErrorHandler = globalErrorHandler;
//# sourceMappingURL=globalErrorHandler.js.map