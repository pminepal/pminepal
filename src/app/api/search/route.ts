import { NextResponse } from "next/server";
import { searchWebsite } from "@/app/actions/search";

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("q") || "";
  return NextResponse.json(await searchWebsite(query));
}
