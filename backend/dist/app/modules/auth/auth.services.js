"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthServices = void 0;
const use_model_1 = require("../user/use.model");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const accessToken_1 = require("../../utils/accessToken");
const generateOtp_1 = require("../../utils/generateOtp");
const password_1 = require("../../utils/password");
const sendEmail_1 = require("../../utils/sendEmail");
const login = async (payload, res) => {
    const { email, password } = payload;
    const isUserExist = await use_model_1.User.findOne({ email });
    if (!isUserExist) {
        res.status(400).json({
            status: "error",
            message: "email  doesn't match",
        });
    }
    const isPasswordMatch = await bcryptjs_1.default.compare(password, isUserExist?.password);
    if (!isPasswordMatch) {
        res.status(400).json({
            status: "error",
            message: "password  doesn't match",
        });
    }
    const tokenPayload = {
        name: isUserExist?.name,
        email: isUserExist?.email,
        avatar: isUserExist?.avatar,
        isVerified: isUserExist?.isVerified,
        isPremium: isUserExist?.isPremium,
    };
    const accessToken = (0, accessToken_1.createAccessToken)(tokenPayload);
    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: false,
    });
    return {
        accessToken,
    };
};
const me = (req, res) => {
    const isAccessToken = req.cookies.accessToken;
    if (!isAccessToken) {
        res.status(401).json({
            status: "error",
            message: "user is not logged in",
        });
    }
    const ifVerified = (0, accessToken_1.verifyAccessToken)(isAccessToken);
    return ifVerified;
};
const sentOtp = async (req, res) => {
    const user = await use_model_1.User.findOne({ email: req.body.email });
    const otp = (0, generateOtp_1.generateOtp)();
    if (!user) {
        res.status(401).json({
            status: "error",
            message: "user doesn't exist",
        });
    }
    //sent otp in this user
    const updateUser = await use_model_1.User.updateOne({ email: user?.email }, { $set: { otp } });
    const accessToken = (0, accessToken_1.createShortAccessToken)({
        email: user?.email,
    });
    // Email sending with Temple
    try {
        const emailInfo = {
            fileName: "otpMail.ejs",
            from: " junayedmuhammad.jm@gmail.com",
            to: user?.email,
            subject: "reset password OTP",
        };
        const templeData = {
            appName: "Advance Blog",
            name: user?.name,
            otp: otp,
        };
        await (0, sendEmail_1.sendEmail)(emailInfo, templeData);
    }
    catch (error) {
        console.log(error);
    }
    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: false,
    });
};
const verifyOtp = async (req, res) => {
    const isAccessToken = req.cookies.accessToken;
    if (!isAccessToken) {
        res.status(401).json({
            status: "error",
            message: "Invalid user",
        });
    }
    const ifVerified = (0, accessToken_1.verifyAccessToken)(isAccessToken);
    if (!ifVerified) {
        res.status(401).json({
            status: "error",
            message: "Unauthorize user",
        });
    }
    const user = await use_model_1.User.findOne({ email: ifVerified.email });
    if (!user) {
        res.status(401).json({
            status: "error",
            message: "user doesn't exist",
        });
    }
    if (user?.otp != req.body.otp) {
        res.status(401).json({
            status: "error",
            message: "OTP dose not match",
        });
    }
    //sent otp in this user
    const tokenPayload = {
        name: user?.name,
        email: user?.email,
        avatar: user?.avatar,
        isVerified: user?.isVerified,
        isPremium: user?.isPremium,
        role: user?.role,
    };
    const accessToken = (0, accessToken_1.createAccessToken)(tokenPayload);
    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: false,
    });
};
const updatePassword = async (req, res) => {
    const isAccessToken = req.cookies.accessToken;
    if (!isAccessToken) {
        res.status(401).json({
            status: "error",
            message: "Invalid user",
        });
    }
    const ifVerified = (0, accessToken_1.verifyAccessToken)(isAccessToken);
    if (!ifVerified) {
        res.status(401).json({
            status: "error",
            message: "Unauthorize user",
        });
    }
    const user = await use_model_1.User.findOne({ email: ifVerified.email });
    if (!user) {
        res.status(401).json({
            status: "error",
            message: "user doesn't exist",
        });
    }
    await use_model_1.User.findByIdAndUpdate(user?._id, {
        password: await (0, password_1.encryptPassword)(req.body.password),
        otp: null,
    });
    res.clearCookie("accessToken");
};
exports.AuthServices = {
    login,
    me,
    sentOtp,
    verifyOtp,
    updatePassword,
};
//# sourceMappingURL=auth.services.js.map