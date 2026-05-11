import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

import { authOptions } from "@/lib/auth";
import { getNewsArticles, upsertNewsArticle } from "@/lib/data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const result = await getNewsArticles({
    search: searchParams.get("search") ?? undefined,
    category: searchParams.get("category") ?? undefined,
    tag: searchParams.get("tag") ?? undefined,
    page: Number(searchParams.get("page") ?? "1"),
    publishedOnly: searchParams.get("all") === "true" ? false : true,
  });
  return NextResponse.json(result);
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (session?.user.role !== "admin") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const payload = await request.json();
  const article = await upsertNewsArticle(payload, session.accessToken);
  return NextResponse.json(article, { status: 201 });
}
