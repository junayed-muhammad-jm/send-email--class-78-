import { NextFunction, Request, Response } from "express";
import { catsAsync } from "../../utils/catcAsync";
import httpStatus from "http-status-codes";
import { AuthServices } from "./auth.services";
const login = catsAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const data = await AuthServices.login(req.body, res);

    res.status(httpStatus.OK).json({
      status: "success",
      message: " users logged successfully",
      data,
    });
  }
);
const me = catsAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const data = await AuthServices.me(req, res);

    res.status(httpStatus.OK).json({
      status: "success",
      message: " users is logged in",
      data,
    });
  }
);

const logout = catsAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    res.clearCookie("accessToken");

    res.status(httpStatus.OK).json({
      status: "success",
      message: " users  logged out secessfully",
    });
  }
);

const sendOtp = catsAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const otpSend = await AuthServices.sentOtp(req, res);
    res.status(httpStatus.OK).json({
      status: "success",
      message: " OTP sent secessfully",
    });
  }
);
const verifyOtp = catsAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const otpSend = await AuthServices.verifyOtp(req, res);
    res.status(httpStatus.OK).json({
      status: "success",
      message: " OTP verified secessfully",
    });
  }
);

const updatePassword = catsAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const otpSend = await AuthServices.updatePassword(req, res);
    res.status(httpStatus.OK).json({
      status: "success",
      message: " password updated secessfully",
    });
  }
);

export const AuthController = {
  login,
  me,
  logout,
  sendOtp,
  verifyOtp,
  updatePassword,
};
