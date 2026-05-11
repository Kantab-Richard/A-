import bcrypt from "bcryptjs";
import { UserRole, UserStatus } from "@prisma/client";

import { env } from "../config/env.js";
import { prisma } from "../lib/prisma.js";

export async function ensureBootstrapAdmin() {
  const adminCount = await prisma.user.count({ where: { role: UserRole.admin } });
  if (adminCount > 0) {
    return;
  }

  const email = env.ADMIN_EMAIL || (env.NODE_ENV !== "production" ? "admin@aplus.dev" : undefined);
  const password = env.ADMIN_PASSWORD || (env.NODE_ENV !== "production" ? "admin123" : undefined);
  const name = env.ADMIN_NAME || "A+ Admin";

  if (!email || !password) {
    return;
  }

  const normalizedEmail = email.trim().toLowerCase();
  const existing = await prisma.user.findUnique({ where: { email: normalizedEmail } });
  if (existing) {
    await prisma.user.update({
      where: { email: normalizedEmail },
      data: {
        role: UserRole.admin,
        status: UserStatus.active,
      },
    });
    return;
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  await prisma.user.create({
    data: {
      name,
      email: normalizedEmail,
      password: hashedPassword,
      role: UserRole.admin,
      status: UserStatus.active,
    },
  });
}
