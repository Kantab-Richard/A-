import type { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

import { getTutorialBySlug, listTutorials } from "../services/tutorial.service.js";

export async function getTutorials(req: Request, res: Response) {
  const data = await listTutorials();
  res.status(StatusCodes.OK).json({ success: true, data });
}

export async function getTutorial(req: Request, res: Response) {
  const data = await getTutorialBySlug(String(req.params.slug));
  res.status(StatusCodes.OK).json({ success: true, data });
}
