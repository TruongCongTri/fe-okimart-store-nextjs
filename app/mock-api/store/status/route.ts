import { NextResponse } from "next/server";
import { storeStatus } from "@/data/store";
export async function GET() {
  return NextResponse.json(storeStatus);
}
