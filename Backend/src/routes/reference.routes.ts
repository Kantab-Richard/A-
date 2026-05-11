import { Router } from "express";

import { getReferences } from "../controllers/reference.controller.js";

export const referenceRouter = Router();

referenceRouter.get("/", getReferences);
