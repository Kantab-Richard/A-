import type { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

const levels = [
  { level: "BECE", subjects: ["Mathematics", "English", "Science"] },
  { level: "WAEC", subjects: ["Mathematics", "English", "Economics"] },
  { level: "NOVDEC", subjects: ["Mathematics", "Cost Accounting"] },
  { level: "TERTIARY", subjects: ["Programming", "Statistics", "Database Systems"] },
];

export function getExamLevels(_req: Request, res: Response) {
  res.status(StatusCodes.OK).json({ success: true, data: levels });
}
