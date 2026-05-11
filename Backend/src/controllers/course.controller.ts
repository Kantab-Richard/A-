import type { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

import { listPublicCourses } from "../services/course.service.js";

export async function getCourses(_req: Request, res: Response) {
  const data = await listPublicCourses();
  res.status(StatusCodes.OK).json({ success: true, data });
}
