import { Router } from "express";

import { getBookmarks } from "../controllers/bookmark.controller.js";
import { requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../utils/async-handler.js";

export const bookmarkRouter = Router();

bookmarkRouter.get("/", requireAuth, asyncHandler(getBookmarks));
