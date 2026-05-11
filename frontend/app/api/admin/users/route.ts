import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

import { authOptions } from "@/lib/auth";
import { getUsers, updateUserRole } from "@/lib/data";

async function ensureAdmin() {
  const session = await getServerSession(authOptions);
  return session?.user.role === "admin";
}

export async function GET() {
  if (!(await ensureAdmin())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  return NextResponse.json(await getUsers());
}

export async function PATCH(request: Request) {
  if (!(await ensureAdmin())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { id, role } = await request.json();
  await updateUserRole(id, role);
  return NextResponse.json({ success: true });
}
