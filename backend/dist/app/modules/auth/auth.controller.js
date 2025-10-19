"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const catcAsync_1 = require("../../utils/catcAsync");
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const auth_services_1 = require("./auth.services");
const login = (0, catcAsync_1.catsAsync)(async (req, res, next) => {
    const data = await auth_services_1.AuthServices.login(req.body, res);
    res.status(http_status_codes_1.default.OK).json({
        status: "success",
        message: " users logged successfully",
        data,
    });
});
const me = (0, catcAsync_1.catsAsync)(async (req, res, next) => {
    const data = await auth_services_1.AuthServices.me(req, res);
    res.status(http_status_codes_1.default.OK).json({
        status: "success",
        message: " users is logged in",
        data,
    });
});
const logout = (0, catcAsync_1.catsAsync)(async (req, res, next) => {
    res.clearCookie("accessToken");
    res.status(http_status_codes_1.default.OK).json({
        status: "success",
        message: " users  logged out secessfully",
    });
});
const sendOtp = (0, catcAsync_1.catsAsync)(async (req, res, next) => {
    const otpSend = await auth_services_1.AuthServices.sentOtp(req, res);
    res.status(http_status_codes_1.default.OK).json({
        status: "success",
        message: " OTP sent secessfully",
    });
});
const verifyOtp = (0, catcAsync_1.catsAsync)(async (req, res, next) => {
    const otpSend = await auth_services_1.AuthServices.verifyOtp(req, res);
    res.status(http_status_codes_1.default.OK).json({
        status: "success",
        message: " OTP verified secessfully",
    });
});
const updatePassword = (0, catcAsync_1.catsAsync)(async (req, res, next) => {
    const otpSend = await auth_services_1.AuthServices.updatePassword(req, res);
    res.status(http_status_codes_1.default.OK).json({
        status: "success",
        message: " password updated secessfully",
    });
});
exports.AuthController = {
    login,
    me,
    logout,
    sendOtp,
    verifyOtp,
    updatePassword,
};
//# sourceMappingURL=auth.controller.js.map