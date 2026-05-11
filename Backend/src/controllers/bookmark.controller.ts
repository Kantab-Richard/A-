import type { Response } from "express";
import { StatusCodes } from "http-status-codes";

import { listBookmarks } from "../services/bookmark.service.js";
import type { AuthenticatedRequest } from "../types/express.js";

export async function getBookmarks(req: AuthenticatedRequest, res: Response) {
  const data = await listBookmarks(req.user!.id);
  res.status(StatusCodes.OK).json({ success: true, data });
}
