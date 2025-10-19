import { Router } from "express";
import { userController } from "./user.controller";
import { createUserValidation } from "./user.validation";
import { validationCheck } from "../../middleware/validaitonCheck";
import { authCheck } from "../../middleware/authCheck";

const router = Router();

router.get("/all-users", authCheck, userController.getUsers);
router.post(
  "/create-user",
  validationCheck(createUserValidation),
  userController.createUser
);

export const UserRoute = router;
