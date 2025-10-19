"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userController = void 0;
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const use_model_1 = require("./use.model");
const catcAsync_1 = require("../../utils/catcAsync");
const user_services_1 = require("./user.services");
const getUsers = (0, catcAsync_1.catsAsync)(async (req, res, next) => {
    const users = await use_model_1.User.find({});
    res.status(http_status_codes_1.default.CREATED).json({
        status: "successfully",
        message: "all users successfully",
        data: users,
    });
});
const createUser = (0, catcAsync_1.catsAsync)(async (req, res, next) => {
    const user = await user_services_1.UserServices.createUser(req, res);
    res.status(http_status_codes_1.default.CREATED).json({
        status: "successfully",
        message: " user crated successfully",
        user: user,
    });
});
exports.userController = {
    getUsers,
    createUser,
};
//# sourceMappingURL=user.controller.js.map