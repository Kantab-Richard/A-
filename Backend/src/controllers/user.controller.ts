import type { Response } from "express";
import { StatusCodes } from "http-status-codes";

import type { AuthenticatedRequest } from "../types/express.js";
import { listUsers } from "../services/user.service.js";

export async function getUsers(_req: AuthenticatedRequest, res: Response) {
  const data = await listUsers();
  res.status(StatusCodes.OK).json({ success: true, data });
}
