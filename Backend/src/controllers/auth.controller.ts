import type { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

import { loginUser, registerUser } from "../services/auth.service.js";

export async function register(req: Request, res: Response) {
  const user = await registerUser(req.body);
  res.status(StatusCodes.CREATED).json({ success: true, data: user });
}

export async function login(req: Request, res: Response) {
  const result = await loginUser(req.body);
  res.status(StatusCodes.OK).json({ success: true, data: result });
}
