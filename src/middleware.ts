import { NextResponse, type NextRequest } from "next/server";
import { LAUNCH_COOKIE } from "@/app/launch/cookie";

/**
 * One-time launch gate.
 *
 * While LAUNCH_GATE=on, a visitor to "/" who has not yet seen the launch gets
 * the countdown (served from /launch, but the address bar stays "/"). When the
 * countdown finishes it sets LAUNCH_COOKIE, and from then on "/" is the real
 * homepage for that browser.
 *
 * /launch is never reachable at its own URL: asked for directly it is a 404,
 * whether the gate is on or off. After the launch, remove LAUNCH_GATE (or set
 * it to anything but "on") and redeploy: the countdown is then gone for everyone.
 */
const gateOn = () => process.env.LAUNCH_GATE === "on";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname === "/launch" || pathname.startsWith("/launch/")) {
    // No such route: Next renders not-found.tsx with a 404 status.
    return NextResponse.rewrite(new URL("/__not-found", req.url));
  }

  if (pathname === "/" && gateOn() && !req.cookies.has(LAUNCH_COOKIE)) {
    const res = NextResponse.rewrite(new URL("/launch", req.url));
    // Keep shared caches from serving the gate to visitors who already launched.
    res.headers.set("Cache-Control", "private, no-store");
    return res;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/launch", "/launch/:path*"],
};
