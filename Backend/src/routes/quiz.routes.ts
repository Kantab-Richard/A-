import { Router } from "express";

import { getQuizzes } from "../controllers/quiz.controller.js";
import { asyncHandler } from "../utils/async-handler.js";

export const quizRouter = Router();

quizRouter.get("/:tutorialId", asyncHandler(getQuizzes));
