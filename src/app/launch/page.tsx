import type { Metadata } from "next";
import { LaunchCountdown } from "./LaunchCountdown";

// Only ever served in place of "/" by src/middleware.ts; /launch itself is a 404.
export const metadata: Metadata = {
  title: { absolute: "MST Blockchain — Launching Soon" },
  robots: { index: false, follow: false },
};

export default function LaunchPage() {
  return <LaunchCountdown />;
}
