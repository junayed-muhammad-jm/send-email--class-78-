"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserServices = void 0;
const use_model_js_1 = require("./use.model.js");
const password_1 = require("../../utils/password");
const createUser = async (req, res) => {
    const createUser = await use_model_js_1.User.insertOne({
        ...req.body,
        password: await (0, password_1.encryptPassword)(req.body.password),
    });
    return createUser;
};
exports.UserServices = {
    createUser,
};
//# sourceMappingURL=user.services.js.map