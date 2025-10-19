import { NextFunction, Request, Response } from "express";
type fn = (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const catsAsync: (fn: fn) => (req: Request, res: Response, next: NextFunction) => Promise<void>;
export {};
//# sourceMappingURL=catcAsync.d.ts.map