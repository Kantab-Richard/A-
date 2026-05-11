import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

import { authOptions } from "@/lib/auth";
import { deleteTutorial, upsertTutorial } from "@/lib/data";

async function ensureAdmin() {
  const session = await getServerSession(authOptions);
  return session?.user.role === "admin";
}

export async function POST(request: Request) {
  if (!(await ensureAdmin())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const payload = await request.json();
  return NextResponse.json(await upsertTutorial(payload), { status: 201 });
}

export async function DELETE(request: Request) {
  if (!(await ensureAdmin())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");

  if (!slug) {
    return NextResponse.json({ error: "Missing slug." }, { status: 400 });
  }

  await deleteTutorial(slug);
  return NextResponse.json({ success: true });
}
