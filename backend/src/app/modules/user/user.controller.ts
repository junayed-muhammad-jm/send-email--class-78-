import { NextFunction, Request, Response } from "express";

import httpStatus from "http-status-codes";
import { User } from "./use.model";
import { catsAsync } from "../../utils/catcAsync";
import { UserServices } from "./user.services";

const getUsers = catsAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const users = await User.find({});
    res.status(httpStatus.CREATED).json({
      status: "successfully",
      message: "all users successfully",
      data: users,
    });
  }
);

const createUser = catsAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const user = await UserServices.createUser(req, res);

    res.status(httpStatus.CREATED).json({
      status: "successfully",
      message: " user crated successfully",
      user: user,
    });
  }
);

export const userController = {
  getUsers,
  createUser,
};
