import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

import { authOptions } from "@/lib/auth";
import { deleteResource, upsertResource } from "@/lib/data";

async function ensureAdmin() {
  const session = await getServerSession(authOptions);
  return session?.user.role === "admin";
}

export async function POST(request: Request) {
  if (!(await ensureAdmin())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const payload = await request.json();
  return NextResponse.json(await upsertResource(payload), { status: 201 });
}

export async function DELETE(request: Request) {
  if (!(await ensureAdmin())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ error: "Missing id." }, { status: 400 });
  }

  await deleteResource(id);
  return NextResponse.json({ success: true });
}
