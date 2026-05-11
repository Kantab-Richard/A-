import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      error: "Direct server uploads are not enabled in this starter. Use the Firebase client upload flow from the admin dashboard.",
    },
    { status: 501 },
  );
}
