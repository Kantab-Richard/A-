import type { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

import { getResourceById, listResources } from "../services/resource.service.js";

export async function getResources(req: Request, res: Response) {
  const data = await listResources();
  res.status(StatusCodes.OK).json({ success: true, data });
}

export async function getResource(req: Request, res: Response) {
  const data = await getResourceById(String(req.params.id));
  res.status(StatusCodes.OK).json({ success: true, data });
}
