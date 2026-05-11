import { NextResponse } from "next/server";

import { createUser } from "@/lib/data";

export async function POST(request: Request) {
  const payload = await request.json();

  if (!payload.email || !payload.password || !payload.name) {
    return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
  }

  const user = await createUser(payload);
  return NextResponse.json(user, { status: 201 });
}
