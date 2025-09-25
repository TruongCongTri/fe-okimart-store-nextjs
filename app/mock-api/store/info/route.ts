import { NextResponse } from "next/server";
import storeInfo from "@/data/store";
export async function GET() {
  return NextResponse.json(storeInfo);
}
