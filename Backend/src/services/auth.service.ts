import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { UserRole } from "@prisma/client";
import { StatusCodes } from "http-status-codes";

import { env } from "../config/env.js";
import { prisma } from "../lib/prisma.js";
import { ApiError } from "../utils/api-error.js";

export async function registerUser(input: { name: string; email: string; password: string }) {
  const normalizedEmail = input.email.trim().toLowerCase();
  const normalizedName = input.name.trim();
  const existing = await prisma.user.findUnique({ where: { email: normalizedEmail } });
  if (existing) {
    throw new ApiError(StatusCodes.CONFLICT, "User already exists");
  }

  const password = await bcrypt.hash(input.password, 10);
  const user = await prisma.user.create({
    data: {
      name: normalizedName,
      email: normalizedEmail,
      password,
      role: UserRole.student,
      status: "active",
    },
  });
  return sanitizeUser(user);
}

export async function loginUser(input: { email: string; password: string }) {
  const normalizedEmail = input.email.trim().toLowerCase();
  const user = await prisma.user.findUnique({ where: { email: normalizedEmail } });
  if (!user) {
    throw new ApiError(StatusCodes.UNAUTHORIZED, "Invalid credentials");
  }

  if (user.status === "suspended") {
    throw new ApiError(StatusCodes.FORBIDDEN, "Account suspended");
  }

  const valid = await bcrypt.compare(input.password, user.password);
  if (!valid) {
    throw new ApiError(StatusCodes.UNAUTHORIZED, "Invalid credentials");
  }

  const safeUser = sanitizeUser(user);
  const token = jwt.sign(
    { id: safeUser.id, email: safeUser.email, role: safeUser.role },
    env.JWT_SECRET,
    { expiresIn: env.JWT_EXPIRES_IN as any },
  );

  return { user: safeUser, token };
}

function sanitizeUser(document: any) {
  return {
    id: String(document.id),
    name: document.name,
    email: document.email,
    role: document.role,
    status: document.status,
    image: document.image,
  };
}
