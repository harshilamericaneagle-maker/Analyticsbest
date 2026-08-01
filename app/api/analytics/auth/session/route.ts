import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/analytics-auth";

export async function GET() {
  const session = await getServerSession();
  return NextResponse.json({
    authenticated: session.authenticated,
    username: session.username || null
  });
}
