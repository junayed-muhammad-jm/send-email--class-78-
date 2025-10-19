import { Request, Response } from "express";
import { IAuth } from "./auth.interface";
import { JwtPayload } from "jsonwebtoken";
export declare const AuthServices: {
    login: (payload: IAuth, res: Response) => Promise<{
        accessToken: string;
    }>;
    me: (req: Request, res: Response) => string | JwtPayload;
    sentOtp: (req: Request, res: Response) => Promise<void>;
    verifyOtp: (req: Request, res: Response) => Promise<void>;
    updatePassword: (req: Request, res: Response) => Promise<void>;
};
//# sourceMappingURL=auth.services.d.ts.map