import { Request, Response } from "express";
import { User } from "../user/use.model";
import { IAuth } from "./auth.interface";
import bcrypt from "bcryptjs";
import {
  createAccessToken,
  createShortAccessToken,
  verifyAccessToken,
} from "../../utils/accessToken";
import { generateOtp } from "../../utils/generateOtp";
import { JwtPayload } from "jsonwebtoken";
import { encryptPassword } from "../../utils/password";
import { sendEmail } from "../../utils/sendEmail";

const login = async (payload: IAuth, res: Response) => {
  const { email, password } = payload;

  const isUserExist = await User.findOne({ email });

  if (!isUserExist) {
    res.status(400).json({
      status: "error",
      message: "email  doesn't match",
    });
  }

  const isPasswordMatch = await bcrypt.compare(
    password,
    isUserExist?.password as string
  );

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

  const accessToken = createAccessToken(tokenPayload);
  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: false,
  });

  return {
    accessToken,
  };
};
const me = (req: Request, res: Response) => {
  const isAccessToken = req.cookies.accessToken;

  if (!isAccessToken) {
    res.status(401).json({
      status: "error",
      message: "user is not logged in",
    });
  }
  const ifVerified = verifyAccessToken(isAccessToken);
  return ifVerified;
};
const sentOtp = async (req: Request, res: Response) => {
  const user = await User.findOne({ email: req.body.email });

  const otp = generateOtp();
  if (!user) {
    res.status(401).json({
      status: "error",
      message: "user doesn't exist",
    });
  }

  //sent otp in this user

  const updateUser = await User.updateOne(
    { email: user?.email },
    { $set: { otp } }
  );
  const accessToken = createShortAccessToken({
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
    await sendEmail(emailInfo, templeData);
  } catch (error) {
    console.log(error);
  }

  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: false,
  });
};

const verifyOtp = async (req: Request, res: Response) => {
  const isAccessToken = req.cookies.accessToken;

  if (!isAccessToken) {
    res.status(401).json({
      status: "error",
      message: "Invalid user",
    });
  }
  const ifVerified = verifyAccessToken(isAccessToken);

  if (!ifVerified) {
    res.status(401).json({
      status: "error",
      message: "Unauthorize user",
    });
  }
  const user = await User.findOne({ email: (ifVerified as JwtPayload).email });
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
  const accessToken = createAccessToken(tokenPayload);

  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: false,
  });
};

const updatePassword = async (req: Request, res: Response) => {
  const isAccessToken = req.cookies.accessToken;

  if (!isAccessToken) {
    res.status(401).json({
      status: "error",
      message: "Invalid user",
    });
  }
  const ifVerified = verifyAccessToken(isAccessToken);

  if (!ifVerified) {
    res.status(401).json({
      status: "error",
      message: "Unauthorize user",
    });
  }
  const user = await User.findOne({ email: (ifVerified as JwtPayload).email });
  if (!user) {
    res.status(401).json({
      status: "error",
      message: "user doesn't exist",
    });
  }

  await User.findByIdAndUpdate(user?._id, {
    password: await encryptPassword(req.body.password),
    otp: null,
  });

  res.clearCookie("accessToken");
};
export const AuthServices = {
  login,
  me,
  sentOtp,
  verifyOtp,
  updatePassword,
};
