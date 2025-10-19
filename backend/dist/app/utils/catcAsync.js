"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.catsAsync = void 0;
const catsAsync = (fn) => {
    return async (req, res, next) => {
        try {
            await fn(req, res, next);
        }
        catch (err) {
            next(err);
        }
    };
};
exports.catsAsync = catsAsync;
//# sourceMappingURL=catcAsync.js.map