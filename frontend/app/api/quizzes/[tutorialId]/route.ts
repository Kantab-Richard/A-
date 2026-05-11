import { NextResponse } from "next/server";

import { getQuizzesByTutorialId } from "@/lib/data";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ tutorialId: string }> },
) {
  const { tutorialId } = await params;
  return NextResponse.json(await getQuizzesByTutorialId(tutorialId));
}
