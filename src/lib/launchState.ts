import fs from "node:fs";
import path from "node:path";
import { timingSafeEqual } from "node:crypto";
import { COUNTDOWN_MS } from "@/app/launch/config";

/**
 * Site-wide launch switch, shared by every visitor.
 *
 * It is one small JSON file on the server's disk: { "launchedAt": <ms> }. It
 * is written once, when the admin presses launch. To reset the launch (for a
 * rehearsal), delete the file; nothing needs restarting.
 *
 * The file lives outside the build, so redeploys keep it. Set LAUNCH_STATE_FILE
 * to move it; by default it sits in the folder the server is started from.
 * This works for one server (pm2 cluster mode included). Several servers
 * behind a load balancer would each have their own file.
 */
const stateFile = () =>
  process.env.LAUNCH_STATE_FILE || path.join(process.cwd(), ".launch-state.json");

export const gateOn = () => process.env.LAUNCH_GATE === "on";

/** When the admin pressed launch, or null if not yet. */
export function readLaunchedAt(): number | null {
  try {
    const { launchedAt } = JSON.parse(fs.readFileSync(stateFile(), "utf8"));
    return typeof launchedAt === "number" ? launchedAt : null;
  } catch {
    return null; // No file yet (or unreadable): not launched.
  }
}

/** Milliseconds until the countdown ends; null if not launched; <= 0 once live. */
export function msUntilLive(): number | null {
  const at = readLaunchedAt();
  return at === null ? null : at + COUNTDOWN_MS - Date.now();
}

/** True once the countdown has finished: "/" is then the real homepage for everyone. */
export function isLive(): boolean {
  const left = msUntilLive();
  return left !== null && left <= 0;
}

/** Records the launch. A second press keeps the first time, so it can't restart. */
export function launchNow(): void {
  if (readLaunchedAt() !== null) return;
  const file = stateFile();
  const tmp = `${file}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify({ launchedAt: Date.now() }));
  fs.renameSync(tmp, file);
}

/** Constant-time check of the admin key. No LAUNCH_SECRET set means no one can launch. */
export function isAdminKey(key: unknown): boolean {
  const secret = process.env.LAUNCH_SECRET;
  if (!secret || typeof key !== "string") return false;
  const a = Buffer.from(key);
  const b = Buffer.from(secret);
  return a.length === b.length && timingSafeEqual(a, b);
}
