import type { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

import { listQuizzesByTutorial } from "../services/quiz.service.js";

export async function getQuizzes(req: Request, res: Response) {
  const data = await listQuizzesByTutorial(String(req.params.tutorialId));
  res.status(StatusCodes.OK).json({ success: true, data });
}
