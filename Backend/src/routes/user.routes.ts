import { Router } from "express";

import { getUsers } from "../controllers/user.controller.js";
import { requireAdmin, requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../utils/async-handler.js";

export const userRouter = Router();

userRouter.get("/", requireAuth, requireAdmin, asyncHandler(getUsers));
