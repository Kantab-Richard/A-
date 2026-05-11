import type { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

import { createNews, getNewsById, getNewsBySlug, listNews, removeNews, updateNews } from "../services/news.service.js";

export async function getAllNews(req: Request, res: Response) {
  const data = await listNews(req.query as Record<string, string>);
  res.status(StatusCodes.OK).json({ success: true, data });
}

export async function getNews(req: Request, res: Response) {
  const item = await getNewsById(String(req.params.id));
  res.status(StatusCodes.OK).json({ success: true, data: item });
}

export async function getNewsBySlugController(req: Request, res: Response) {
  const item = await getNewsBySlug(String(req.params.slug));
  res.status(StatusCodes.OK).json({ success: true, data: item });
}

export async function postNews(req: Request, res: Response) {
  const item = await createNews(req.body);
  res.status(StatusCodes.CREATED).json({ success: true, data: item });
}

export async function putNews(req: Request, res: Response) {
  const item = await updateNews(String(req.params.id), req.body);
  res.status(StatusCodes.OK).json({ success: true, data: item });
}

export async function deleteNews(req: Request, res: Response) {
  const item = await removeNews(String(req.params.id));
  res.status(StatusCodes.OK).json({ success: true, data: item });
}
