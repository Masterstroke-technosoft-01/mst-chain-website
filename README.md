# MST Blockchain website

## Launch countdown (one time only)

The homepage can be fronted by a launch countdown. It is off unless the
environment variable `LAUNCH_GATE=on` is set.

While it is on, `/` shows a "Standby" screen. Clicking the **invisible square in
the bottom-right corner** (64×64 px) starts a 10-second countdown, then
"We are live", then the real homepage loads. The browser that played it gets a
cookie (`mst_launched`) and sees the normal homepage from then on.

- `/launch` is a 404 at its own URL at all times; it is only served in place of `/`.
- To retire it for everyone after the launch, remove `LAUNCH_GATE` (or set it to
  anything but `on`) and redeploy.
- Code: `src/middleware.ts`, `src/app/launch/`. Timing constants are at the top of
  `src/app/launch/LaunchCountdown.tsx`.
