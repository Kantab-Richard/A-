import { NextResponse } from "next/server";

import { getTutorials } from "@/lib/data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search") ?? undefined;
  const tutorials = await getTutorials(search);
  return NextResponse.json(tutorials);
}
