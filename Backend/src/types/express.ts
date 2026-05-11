import type { Request } from "express";

export type AuthUser = {
  id: string;
  email: string;
  role: "admin" | "editor" | "student" | "user";
};

export type AuthenticatedRequest = Request & {
  user?: AuthUser;
};
