"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRoute = void 0;
const express_1 = require("express");
const user_controller_1 = require("./user.controller");
const user_validation_1 = require("./user.validation");
const validaitonCheck_1 = require("../../middleware/validaitonCheck");
const authCheck_1 = require("../../middleware/authCheck");
const router = (0, express_1.Router)();
router.get("/all-users", authCheck_1.authCheck, user_controller_1.userController.getUsers);
router.post("/create-user", (0, validaitonCheck_1.validationCheck)(user_validation_1.createUserValidation), user_controller_1.userController.createUser);
exports.UserRoute = router;
//# sourceMappingURL=user.route.js.map