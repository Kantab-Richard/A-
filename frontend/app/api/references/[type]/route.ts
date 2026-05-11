import { NextResponse } from "next/server";

import { getReferences } from "@/lib/data";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ type: string }> },
) {
  const { type } = await params;
  return NextResponse.json(await getReferences(type));
}
