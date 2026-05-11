import { NextResponse } from "next/server";

import { getTutorialBySlug } from "@/lib/data";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const tutorial = await getTutorialBySlug(slug);

  if (!tutorial) {
    return NextResponse.json({ error: "Tutorial not found." }, { status: 404 });
  }

  return NextResponse.json(tutorial);
}
