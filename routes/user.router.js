import { Router } from "express";
import { getUsers } from "../controllers/user.controller.js";
import Protect from "../middlewares/protect.js";
import restrictTo from "../middlewares/restrictTo.js";

const userRouter = Router();

userRouter.route("/").get(Protect, restrictTo("admin"), getUsers);


export default userRouter;
