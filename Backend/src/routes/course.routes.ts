import { Router } from "express";

import { getCourses } from "../controllers/course.controller.js";
import { asyncHandler } from "../utils/async-handler.js";

export const courseRouter = Router();

courseRouter.get("/", asyncHandler(getCourses));
