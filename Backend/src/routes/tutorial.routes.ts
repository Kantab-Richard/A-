import { Router } from "express";

import { getTutorial, getTutorials } from "../controllers/tutorial.controller.js";
import { asyncHandler } from "../utils/async-handler.js";

export const tutorialRouter = Router();

tutorialRouter.get("/", asyncHandler(getTutorials));
tutorialRouter.get("/:slug", asyncHandler(getTutorial));
