"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validationCheck = void 0;
const validationCheck = (scheme) => {
    return async (req, res, next) => {
        req.body = await scheme.parseAsync(req.body);
        next();
    };
};
exports.validationCheck = validationCheck;
//# sourceMappingURL=validaitonCheck.js.map