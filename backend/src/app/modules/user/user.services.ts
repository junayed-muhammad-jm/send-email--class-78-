import { Request, Response } from "express";
import { User } from "./use.model.js";

import httpStatus from "http-status-codes";
import { encryptPassword } from "../../utils/password";

const createUser = async (req: Request, res: Response) => {


  const createUser = await User.insertOne({
    ...req.body,
    password: await encryptPassword(req.body.password),
  });
  return createUser;
};
export const UserServices = {
  createUser,
};
