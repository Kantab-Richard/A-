import { NextResponse } from "next/server";

import { getReferences } from "@/lib/data";

export async function GET() {
  const references = await getReferences();
  return NextResponse.json(references);
}
