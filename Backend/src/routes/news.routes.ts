import { Router } from "express";

import { deleteNews, getAllNews, getNews, getNewsBySlugController, postNews, putNews } from "../controllers/news.controller.js";
import { requireAdmin, requireAuth } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { asyncHandler } from "../utils/async-handler.js";
import { newsSchema } from "../validators/news.validator.js";

export const newsRouter = Router();

newsRouter.get("/", asyncHandler(getAllNews));
newsRouter.get("/slug/:slug", asyncHandler(getNewsBySlugController));
newsRouter.get("/:id", asyncHandler(getNews));
newsRouter.post("/", requireAuth, requireAdmin, validate(newsSchema), asyncHandler(postNews));
newsRouter.put("/:id", requireAuth, requireAdmin, validate(newsSchema), asyncHandler(putNews));
newsRouter.delete("/:id", requireAuth, requireAdmin, asyncHandler(deleteNews));
