import { Router } from "express";

import { getExamLevels } from "../controllers/exam.controller.js";

export const examRouter = Router();

examRouter.get("/", getExamLevels);
