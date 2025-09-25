import { NextResponse } from "next/server";
import { storeRating } from "@/data/store";
export async function GET() {
  return NextResponse.json(storeRating);
}