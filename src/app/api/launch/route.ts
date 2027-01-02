import { NextResponse } from "next/server";
import { isAdminKey, launchNow, msUntilLive } from "@/lib/launchState";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const status = () =>
  NextResponse.json({ msUntilLive: msUntilLive() }, { headers: { "Cache-Control": "no-store" } });

/** Standby screens poll this to learn when the admin has pressed launch. */
export function GET() {
  return status();
}

/** The admin's launch button. Body: { "key": "<LAUNCH_SECRET>" }. */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!isAdminKey(body?.key)) {
    return NextResponse.json({ error: "Wrong launch key" }, { status: 403 });
  }
  launchNow();
  return status();
}
