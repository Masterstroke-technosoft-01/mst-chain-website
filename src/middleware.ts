import { NextResponse, type NextRequest } from "next/server";
import { gateOn, isLive } from "@/lib/launchState";

/**
 * Site-wide launch gate.
 *
 * While LAUNCH_GATE=on and the admin has not launched, every visitor to "/"
 * gets the standby screen (served from /launch; the address bar stays "/").
 * The admin opens "/?launch=<LAUNCH_SECRET>" and presses the hidden button:
 * every open standby screen then counts down together, and once it ends "/"
 * is the real homepage for everyone (see src/lib/launchState.ts).
 *
 * /launch is never reachable at its own URL: asked for directly it is a 404,
 * whether the gate is on or off. After the launch, LAUNCH_GATE can be removed.
 */
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname === "/launch" || pathname.startsWith("/launch/")) {
    // No such route: Next renders not-found.tsx with a 404 status.
    return NextResponse.rewrite(new URL("/__not-found", req.url));
  }

  if (pathname === "/" && gateOn() && !isLive()) {
    const res = NextResponse.rewrite(new URL("/launch", req.url));
    // Never cache the standby screen: it must disappear the moment we go live.
    res.headers.set("Cache-Control", "private, no-store");
    return res;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/launch", "/launch/:path*"],
  // Node runtime, so the gate can read the launch file on the server's disk.
  runtime: "nodejs",
};
