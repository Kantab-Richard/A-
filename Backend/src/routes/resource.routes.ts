import { Router } from "express";

import { getResource, getResources } from "../controllers/resource.controller.js";
import { asyncHandler } from "../utils/async-handler.js";

export const resourceRouter = Router();

resourceRouter.get("/", asyncHandler(getResources));
resourceRouter.get("/:id", asyncHandler(getResource));
