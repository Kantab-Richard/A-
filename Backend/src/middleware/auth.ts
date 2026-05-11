import type { NextFunction, Response } from "express";
import jwt from "jsonwebtoken";
import { StatusCodes } from "http-status-codes";

import { env } from "../config/env.js";
import type { AuthenticatedRequest, AuthUser } from "../types/express.js";

export function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.replace("Bearer ", "");

  if (!token) {
    return res.status(StatusCodes.UNAUTHORIZED).json({ success: false, message: "Authentication required" });
  }

  try {
    req.user = jwt.verify(token, env.JWT_SECRET) as AuthUser;
    return next();
  } catch {
    return res.status(StatusCodes.UNAUTHORIZED).json({ success: false, message: "Invalid token" });
  }
}

export function requireAdmin(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  if (!req.user || req.user.role !== "admin") {
    return res.status(StatusCodes.FORBIDDEN).json({ success: false, message: "Admin access required" });
  }

  return next();
}

export function requireStaff(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  if (!req.user || !["admin", "editor"].includes(req.user.role)) {
    return res.status(StatusCodes.FORBIDDEN).json({ success: false, message: "Admin or editor access required" });
  }

  return next();
}
