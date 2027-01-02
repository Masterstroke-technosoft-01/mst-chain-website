"use client";

import React, { useCallback, useEffect, useState } from "react";
import { ADMIN_PARAM, COUNT_FROM } from "./config";
import "./launch.css";

/** How often an open standby screen asks the server whether the admin has launched. */
const POLL_MS = 2000;
/** How long "We are live" holds before the fade to the homepage. */
const LIVE_HOLD_MS = 3200;
/** Length of the final fade, matched by .launch-exit in launch.css. */
const EXIT_FADE_MS = 700;

type Phase = "standby" | "counting" | "live" | "exit";

export function LaunchCountdown() {
  const [phase, setPhase] = useState<Phase>("standby");
  const [count, setCount] = useState(COUNT_FROM);
  /** Local clock time at which the countdown hits zero, from the server's msUntilLive. */
  const [deadline, setDeadline] = useState<number | null>(null);
  /** The admin key from "/?launch=<key>"; only the admin's screen has one. */
  const [adminKey, setAdminKey] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Admin link: keep the key in memory and take it out of the address bar.
  useEffect(() => {
    const url = new URL(window.location.href);
    const key = url.searchParams.get(ADMIN_PARAM);
    if (key) {
      setAdminKey(key);
      url.searchParams.delete(ADMIN_PARAM);
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    }
  }, []);

  /** Starts (or joins) the shared countdown from the server's answer. */
  const follow = useCallback((msUntilLive: number | null) => {
    if (msUntilLive === null) return;
    if (msUntilLive <= 0) {
      setPhase("live");
    } else {
      setDeadline(Date.now() + msUntilLive);
      setPhase("counting");
    }
  }, []);

  // Every standby screen watches for the admin's launch.
  useEffect(() => {
    if (phase !== "standby") return;
    let stop = false;
    const check = async () => {
      try {
        const res = await fetch("/api/launch", { cache: "no-store" });
        const data = await res.json();
        if (!stop) follow(data.msUntilLive);
      } catch {
        // Network blip: try again on the next poll.
      }
    };
    check();
    const id = setInterval(check, POLL_MS);
    return () => {
      stop = true;
      clearInterval(id);
    };
  }, [phase, follow]);

  // Full-screen takeover: no scrolling the page underneath.
  useEffect(() => {
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = prev;
    };
  }, []);

  // Count down to the shared deadline, so every screen shows the same number.
  useEffect(() => {
    if (phase !== "counting" || deadline === null) return;
    const tick = () => {
      const left = deadline - Date.now();
      if (left <= 0) setPhase("live");
      else setCount(Math.min(COUNT_FROM, Math.ceil(left / 1000)));
    };
    tick();
    const id = setInterval(tick, 200);
    return () => clearInterval(id);
  }, [phase, deadline]);

  useEffect(() => {
    if (phase === "live") {
      const t = setTimeout(() => setPhase("exit"), LIVE_HOLD_MS);
      return () => clearTimeout(t);
    }
    if (phase === "exit") {
      const t = setTimeout(() => {
        // The server now serves the real homepage to everyone. replace() keeps
        // the countdown out of history, so Back can't return to it.
        window.location.replace("/");
      }, EXIT_FADE_MS);
      return () => clearTimeout(t);
    }
  }, [phase]);

  /** The admin's press: records the launch for everyone, then counts down. */
  const start = async () => {
    if (phase !== "standby" || !adminKey) return;
    setError(null);
    try {
      const res = await fetch("/api/launch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: adminKey }),
      });
      const data = await res.json();
      if (!res.ok) setError(data.error ?? "Launch failed");
      else follow(data.msUntilLive);
    } catch {
      setError("Launch failed: no connection to the server");
    }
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

      {error && (
        <p className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-xs text-[#E22B35]" role="alert">
          {error}
        </p>
      )}

      {/* The hidden trigger: an invisible square in the bottom-right corner, on the admin's screen only. */}
      {phase === "standby" && adminKey && (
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
