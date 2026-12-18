"use client";

import React, { useEffect, useState } from "react";
import { LAUNCH_COOKIE } from "./cookie";
import "./launch.css";

/** Seconds counted down once the hidden button is pressed. */
const COUNT_FROM = 10;
/** How long "We are live" holds before the fade to the homepage. */
const LIVE_HOLD_MS = 3200;
/** Length of the final fade, matched by .launch-exit in launch.css. */
const EXIT_FADE_MS = 700;

type Phase = "standby" | "counting" | "live" | "exit";

export function LaunchCountdown() {
  const [phase, setPhase] = useState<Phase>("standby");
  const [count, setCount] = useState(COUNT_FROM);

  // Full-screen takeover: no scrolling the page underneath.
  useEffect(() => {
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = prev;
    };
  }, []);

  // One tick per second while counting; at zero, go live.
  useEffect(() => {
    if (phase !== "counting") return;
    const t = setTimeout(() => {
      if (count <= 1) setPhase("live");
      else setCount((c) => c - 1);
    }, 1000);
    return () => clearTimeout(t);
  }, [phase, count]);

  useEffect(() => {
    if (phase === "live") {
      const t = setTimeout(() => setPhase("exit"), LIVE_HOLD_MS);
      return () => clearTimeout(t);
    }
    if (phase === "exit") {
      const t = setTimeout(() => {
        // Mark this browser as launched, then load the real homepage. replace()
        // keeps the countdown out of history, so Back can't return to it.
        document.cookie = `${LAUNCH_COOKIE}=1; path=/; max-age=31536000; SameSite=Lax`;
        window.location.replace("/");
      }, EXIT_FADE_MS);
      return () => clearTimeout(t);
    }
  }, [phase]);

  const start = () => {
    if (phase === "standby") setPhase("counting");
  };

  // Ring drains as the count runs down.
  const R = 46;
  const C = 2 * Math.PI * R;
  const remaining = phase === "counting" ? (count - 1) / COUNT_FROM : 0;

  return (
    <div className="launch-root fixed inset-0 z-[1000] overflow-hidden bg-black text-white select-none">
      <div className="launch-grid absolute inset-0" aria-hidden />
      <div
        className={`launch-glow absolute inset-0 ${phase === "live" || phase === "exit" ? "launch-glow-live" : ""}`}
        aria-hidden
      />

      {phase === "standby" && (
        <div className="launch-fade-in relative h-full flex flex-col items-center justify-center gap-10 px-6 text-center">
          <img src="/images/assets/mst_logo.png" alt="MST Chain" className="h-12 sm:h-14 w-auto launch-breathe" />
          <div className="flex flex-col items-center gap-5">
            <p className="font-mono text-xs sm:text-sm tracking-[0.4em] text-[#E22B35] uppercase">
              <span className="launch-dot" aria-hidden /> Standby
            </p>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.05]">
              Something new is
              <br />
              <span className="text-[#E22B35]">about to go live.</span>
            </h1>
          </div>
        </div>
      )}

      {phase === "counting" && (
        <div className="relative h-full flex flex-col items-center justify-center gap-8 px-6">
          <p className="font-mono text-xs sm:text-sm tracking-[0.4em] text-[#9AA3A6] uppercase">Launching in</p>
          <div className="relative w-[min(70vw,420px)] aspect-square flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full -rotate-90" aria-hidden>
              <circle cx="50" cy="50" r={R} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1.2" />
              <circle
                cx="50"
                cy="50"
                r={R}
                fill="none"
                stroke="#E22B35"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeDasharray={C}
                strokeDashoffset={C * (1 - remaining)}
                className="launch-ring"
              />
            </svg>
            <span
              key={count}
              className="launch-tick font-black tabular-nums leading-none text-[clamp(7rem,30vw,15rem)]"
              aria-live="assertive"
            >
              {count}
            </span>
          </div>
        </div>
      )}

      {(phase === "live" || phase === "exit") && (
        <div className="relative h-full flex items-center justify-center px-6">
          <span className="launch-shock" aria-hidden />
          <span className="launch-shock launch-shock-2" aria-hidden />
          <div className="flex flex-col items-center gap-4 text-center" role="status">
            <p className="launch-rise font-mono text-sm sm:text-base tracking-[0.5em] text-white/80 uppercase">
              We are
            </p>
            <h1 className="launch-live font-black leading-none tracking-tight text-[clamp(5rem,22vw,16rem)] text-[#E22B35]">
              LIVE
            </h1>
            <img
              src="/images/assets/mst_logo.png"
              alt="MST Chain"
              className="launch-rise launch-rise-late h-10 sm:h-12 w-auto mt-4"
            />
          </div>
        </div>
      )}

      {phase === "live" && <div className="launch-flash absolute inset-0 pointer-events-none" aria-hidden />}
      {phase === "exit" && <div className="launch-exit absolute inset-0 bg-black" aria-hidden />}

      {/* The hidden trigger: an invisible square in the bottom-right corner. */}
      {phase === "standby" && (
        <button
          type="button"
          onClick={start}
          tabIndex={-1}
          aria-label="Start launch"
          className="absolute bottom-0 right-0 w-16 h-16 opacity-0 cursor-default"
        />
      )}
    </div>
  );
}
