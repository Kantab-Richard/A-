import { NextResponse } from "next/server";

import { getResources, upsertResource } from "@/lib/data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search") ?? undefined;
  const resources = await getResources(search);
  return NextResponse.json(resources);
}

export async function POST(request: Request) {
  const payload = await request.json();
  const resource = await upsertResource(payload);
  return NextResponse.json(resource, { status: 201 });
}
