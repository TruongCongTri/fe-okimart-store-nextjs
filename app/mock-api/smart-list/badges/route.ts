import { NextResponse } from "next/server";
import smartListBadges from "@/data/smartListBadges";
export async function GET() {
  return NextResponse.json(smartListBadges);
}
