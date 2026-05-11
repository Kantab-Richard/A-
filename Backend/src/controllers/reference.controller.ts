import type { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

const references = {
  html: ["a", "form", "section"],
  css: ["display", "grid-template-columns", "justify-content"],
  javascript: ["map()", "fetch()", "querySelector()"],
};

export function getReferences(req: Request, res: Response) {
  res.status(StatusCodes.OK).json({ success: true, data: references });
}
