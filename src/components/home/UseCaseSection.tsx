"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTheme } from "@/components/theme/ThemeProvider";

const ITEMS = [
  {
    num: "01",
    headline: ["Fast, Built for", "Enterprise Scale"],
    description:
      "Three second blocks and fees around 0.001 MSTC mean your transactions confirm quickly, and your cost per transaction stays predictable as volume grows.",
    metrics: ["3s Blocks", "~0.001 MSTC", "4,000+ TPS"],
    image: "/images/assets/second_section_image/enterprise-scale.jpg",
    imageCaption: "High-Throughput Settlement",
    href: "/developer-hub",
    external: false,
  },
  {
    num: "02",
    headline: ["Integrates With", "What You Run"],
    description:
      "MST is fully EVM compatible, so your team can use Solidity, MetaMask, Remix, Hardhat, and Truffle as they are plus WASMify to anchor existing app logic.",
    metrics: ["Solidity & EVM", "Hardhat / Remix", "WASMify"],
    image: "/images/assets/second_section_image/integrate-evm.jpg",
    imageCaption: "Drop-In EVM + WASMify",
    href: "/developer-hub",
    external: false,
  },
  {
    num: "03",
    headline: ["Onboards Like", "Any Other App"],
    description:
      "With the SARAL Protocol SDK, users join with a mobile number or a social login. No seed phrases or wallet setup, so adoption never stalls.",
    metrics: ["SARAL SDK", "Mobile & Social", "Zero Seed Phrase"],
    image: "/images/assets/second_section_image/saral-onboard.jpg",
    imageCaption: "Frictionless Onboarding",
    href: "/#architecture",
    external: false,
  },
  {
    num: "04",
    headline: ["Trust You", "Can Verify"],
    description:
      "Proof of Staked Authority gives fast finality and validator secured consensus with low energy use. Every result is transparent and tamper proof.",
    metrics: ["PoSA Consensus", "Low Energy", "MST Scan Audit"],
    image: "/images/assets/second_section_image/trust-verify.jpg",
    imageCaption: "Publicly Auditable Consensus",
    href: "https://mstscan.com",
    external: true,
  },
];

const DIAL_ANGLES = [-36, -12, 12, 36];

export function UseCaseSection() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [curtainOpacity, setCurtainOpacity] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const sy = window.scrollY || 0;
      setCurtainOpacity(Math.max(0, Math.min(1, (sy - 30) / 110)));

      const el = sectionRef.current;
      if (!el || window.innerWidth < 1024) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = el.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;

      const scrolled = Math.min(Math.max(-rect.top, 0), totalScrollable);
      const progress = scrolled / totalScrollable;
      const nextIndex = Math.min(
        ITEMS.length - 1,
        Math.floor(progress * ITEMS.length)
      );
      setActiveIndex(nextIndex);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const jumpTo = (idx: number) => {
    setActiveIndex(idx);
    const el = sectionRef.current;
    if (!el || window.innerWidth < 1024) return;
    const totalScrollable = el.offsetHeight - window.innerHeight;
    if (totalScrollable <= 0) return;
    const targetTop =
      el.offsetTop + (idx / ITEMS.length) * totalScrollable + 24;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  const emblemRotation = 90 + (DIAL_ANGLES[activeIndex] ?? 0);

  return (
    <section
      ref={sectionRef}
      aria-label="Built for Enterprise"
      className="relative z-20 w-full bg-[#F7F6F2] dark:bg-[#000000] lg:h-[320vh]"
    >
      {/* Feathered Top Curtain Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-x-0 -top-44 h-44 z-10 transition-opacity duration-150"
        style={{
          opacity: curtainOpacity,
          background: isLight
            ? "linear-gradient(180deg, rgba(247, 246, 242, 0) 0%, #F7F6F2 100%)"
            : "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000 100%)",
        }}
      />

      {/* Top Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px]"
        style={{
          background: isLight
            ? "radial-gradient(ellipse 820px 520px at 50% 0%, rgba(15, 23, 42, 0.06) 0%, transparent 75%)"
            : "radial-gradient(ellipse 820px 520px at 50% 0%, rgba(30, 41, 59, 0.24) 0%, rgba(15, 23, 42, 0.12) 45%, transparent 75%)",
        }}
      />

      {/* Sticky Full-Screen Stage */}
      <div className="lg:sticky lg:top-0 lg:h-screen w-full flex flex-col justify-center gap-6 lg:gap-8 overflow-hidden pt-24 pb-14 lg:pt-[108px] lg:pb-8">
        {/* Background Layer 1: Base Stage Gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: isLight
              ? "radial-gradient(ellipse 70% 65% at 50% 50%, rgba(15, 23, 42, 0.06) 0%, transparent 75%), linear-gradient(180deg, #F7F6F2 0%, #F5F2EC 50%, #F7F6F2 100%)"
              : "radial-gradient(ellipse 70% 65% at 50% 50%, rgba(30, 41, 59, 0.32) 0%, rgba(15, 23, 42, 0.16) 48%, transparent 80%), linear-gradient(180deg, #000000 0%, #06080D 48%, #050507 85%, #000000 100%)",
          }}
        />

        {/* Background Layer 2: Top-Right Corner Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 w-[460px] h-[380px] opacity-[0.55] transition-transform duration-700 ease-out"
          style={{
            transform: `translateY(${activeIndex * -8}px)`,
            backgroundImage:
              "linear-gradient(to right, rgba(226, 43, 53, 0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(226, 43, 53, 0.5) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            maskImage:
              "radial-gradient(ellipse 85% 85% at 100% 0%, black 15%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 85% at 100% 0%, black 15%, transparent 75%)",
          }}
        />

        {/* Background Layer 3: Bottom-Left Corner Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 bottom-0 w-[460px] h-[380px] opacity-[0.55] transition-transform duration-700 ease-out"
          style={{
            transform: `translateY(${activeIndex * 8}px)`,
            backgroundImage:
              "linear-gradient(to right, rgba(226, 43, 53, 0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(226, 43, 53, 0.5) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            maskImage:
              "radial-gradient(ellipse 85% 85% at 0% 100%, black 15%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 85% at 0% 100%, black 15%, transparent 75%)",
          }}
        />

        {/* Background Layer 4: Unified Film-Grain Texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay bg-film-grain"
        />

        {/* Background Layer 5: Mountain Texture Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <img
            src="/images/assets/hero_bg.jpg"
            alt=""
            className="w-full h-full object-cover object-center opacity-20 dark:opacity-45 brightness-[0.85]"
          />
          <div
            className="absolute inset-0"
            style={{
              background: isLight
                ? "radial-gradient(ellipse 760px 460px at 50% 50%, rgba(247, 246, 242, 0.85) 0%, rgba(247, 246, 242, 0.45) 65%, transparent 100%)"
                : "radial-gradient(ellipse 720px 420px at 50% 50%, rgba(0, 0, 0, 0.62) 0%, rgba(0, 0, 0, 0.18) 65%, transparent 100%), linear-gradient(180deg, rgba(0, 0, 0, 0.65) 0%, rgba(6, 8, 13, 0.15) 50%, rgba(0, 0, 0, 0.72) 100%)",
            }}
          />
        </div>

        {/* Section Eyebrow Heading */}
        <div className="relative z-10 editorial-container text-center">
          <h2 className="text-[24px] sm:text-[32px] lg:text-[38px] font-black uppercase leading-[1.12] tracking-[-0.025em] text-[#111318] dark:text-[#ffffff]">
            Built for the way enterprises
            <span className="block text-[#e22b35]">actually work</span>
          </h2>
        </div>

        {/* Top & Bottom Seamless Edge Fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-32 z-[1]"
          style={{
            background: isLight
              ? "linear-gradient(180deg, #F7F6F2 0%, rgba(247, 246, 242, 0) 100%)"
              : "linear-gradient(180deg, #000000 0%, rgba(0, 0, 0, 0) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 z-[1]"
          style={{
            background: isLight
              ? "linear-gradient(180deg, rgba(247, 246, 242, 0) 0%, #F7F6F2 100%)"
              : "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000 100%)",
          }}
        />

        {/* Interactive Stage: Left Dial + Centered Copy + Right Curved Portal */}
        <div className="relative z-10 w-full flex items-center justify-center">
          {/* Left: Precision Radial Dial + Rotating MST Triangle */}
          <div className="hidden lg:flex items-center lg:absolute lg:left-0 lg:top-1/2 lg:-translate-y-1/2 w-[310px] xl:w-[340px] h-[540px] z-30">
            <div className="absolute -left-[200px] xl:-left-[180px] top-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full border border-[#111318]/15 dark:border-white/15">
              {Array.from({ length: 24 }).map((_, i) => (
                <span
                  key={i}
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 origin-left pointer-events-none"
                  style={{
                    transform: `translateY(-50%) rotate(${15 * i}deg)`,
                    width: "240px",
                  }}
                >
                  <span
                    className={`block ml-auto rounded-full ${
                      i % 3 === 0
                        ? "w-2.5 h-[1.5px] bg-[#111318]/30 dark:bg-white/30"
                        : "w-1.5 h-[1px] bg-[#111318]/15 dark:bg-white/15"
                    }`}
                  />
                </span>
              ))}

              {/* Center Glowing MST Triangle Pointer */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center pl-[70px] xl:pl-[65px]">
                <div
                  aria-hidden="true"
                  className="absolute w-[260px] h-[260px] rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(226,43,53,0.32) 0%, rgba(226,43,53,0.10) 45%, transparent 72%)",
                  }}
                />
                <img
                  src="/images/assets/mst-triangle.png"
                  alt=""
                  aria-hidden="true"
                  className="relative w-[175px] h-[175px] xl:w-[195px] xl:h-[195px] object-contain opacity-95 drop-shadow-[0_0_28px_rgba(226,43,53,0.55)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ transform: `rotate(${emblemRotation}deg)` }}
                />
              </div>

              {ITEMS.map((item, idx) => {
                const angle = DIAL_ANGLES[idx] ?? 0;
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.num}
                    type="button"
                    onClick={() => jumpTo(idx)}
                    aria-label={`Select step ${item.num}`}
                    className="absolute left-1/2 top-1/2 -translate-y-1/2 origin-left cursor-pointer flex items-center"
                    style={{
                      transform: `translateY(-50%) rotate(${angle}deg)`,
                      width: "320px",
                    }}
                  >
                    <div
                      className="ml-[226px] flex items-center gap-3 transition-transform duration-500"
                      style={{ transform: `rotate(${-angle}deg)` }}
                    >
                      <span
                        className={`w-2 h-2 rounded-full transition-all duration-500 ${
                          isActive
                            ? "bg-[#e22b35] scale-100 opacity-100"
                            : "bg-[#374151] scale-75 opacity-0"
                        }`}
                      />
                      <span
                        className={`tracking-tight transition-all duration-500 ${
                          isActive
                            ? "text-[40px] xl:text-[46px] font-black text-[#111318] dark:text-[#ffffff] leading-none"
                            : "text-[18px] xl:text-[20px] font-light text-[#64748B] hover:text-[#111318] dark:hover:text-[#cbd5e1] leading-none"
                        }`}
                      >
                        {item.num}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center: Clean Crossfade Content + Metric Pills + Learn More Pill */}
          <div className="w-full px-6 sm:px-10 lg:px-4 max-w-[440px] xl:max-w-[520px] mx-auto text-center relative z-20">
            {/* Mobile Step Switcher */}
            <div className="flex lg:hidden items-center justify-center gap-3 mb-6">
              {ITEMS.map((item, idx) => (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => jumpTo(idx)}
                  className={`px-3 py-1 text-[12px] font-mono border rounded-full cursor-pointer transition-colors ${
                    idx === activeIndex
                      ? "border-[#e22b35] text-[#e22b35] dark:text-[#ffffff] bg-[#e22b35]/10 dark:bg-[#e22b35]/20"
                      : "border-[#D1D5DB] dark:border-[#374151] text-[#6B7280] dark:text-[#9AA3A6]"
                  }`}
                >
                  {item.num}
                </button>
              ))}
            </div>

            <div className="relative min-h-[340px] sm:min-h-[360px]">
              {ITEMS.map((item, idx) => {
                const isActive = idx === activeIndex;
                const isPast = idx < activeIndex;

                return (
                  <div
                    key={item.num}
                    aria-hidden={!isActive}
                    className={`inset-0 flex flex-col items-center justify-center gap-6 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      idx === 0 ? "relative" : "absolute"
                    } ${
                      isActive
                        ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
                        : isPast
                          ? "opacity-0 -translate-y-6 scale-[0.98] pointer-events-none"
                          : "opacity-0 translate-y-6 scale-[0.98] pointer-events-none"
                    }`}
                  >
                    <h3 className="text-[36px] sm:text-[46px] lg:text-[54px] font-black leading-[1.06] tracking-[-0.025em] text-[#111318] dark:text-[#ffffff]">
                      <span className="block">{item.headline[0]}</span>
                      <span className="block text-[#e22b35]">
                        {item.headline[1]}
                      </span>
                    </h3>

                    <p className="text-[15px] sm:text-[16px] leading-[1.6] text-[#3F4652] dark:text-[#c6cccd] max-w-[460px] mx-auto">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 pt-2 w-full max-w-[480px]">
                      {item.metrics.map((metric) => (
                        <span
                          key={metric}
                          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#111318]/[0.06] dark:bg-white/[0.06] border border-[#111318]/12 dark:border-white/12 text-[12.5px] sm:text-[13.5px] font-semibold tracking-tight text-[#111318] dark:text-[#ffffff] whitespace-nowrap"
                        >
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full bg-[#e22b35]"
                          />
                          {metric}
                        </span>
                      ))}
                    </div>

                    <div className="pt-1">
                      {item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111318]/[0.08] dark:bg-white/10 hover:bg-[#e22b35] border border-[#111318]/15 dark:border-white/20 hover:border-[#e22b35] text-[13.5px] font-medium text-[#111318] dark:text-[#ffffff] hover:text-[#ffffff] transition-all duration-300"
                        >
                          <span>Learn more</span>
                          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111318]/[0.08] dark:bg-white/10 hover:bg-[#e22b35] border border-[#111318]/15 dark:border-white/20 hover:border-[#e22b35] text-[13.5px] font-medium text-[#111318] dark:text-[#ffffff] hover:text-[#ffffff] transition-all duration-300"
                        >
                          <span>Learn more</span>
                          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Mobile & Tablet Preview Card */}
            <div className="lg:hidden relative mt-6 aspect-[4/5] w-full max-w-[340px] sm:max-w-[380px] mx-auto rounded-[16px] overflow-hidden border border-[#111318]/15 dark:border-white/10 bg-[#000000]">
              {ITEMS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={item.num}
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      isActive ? "opacity-100" : "opacity-0 pointer-events-none"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.imageCaption}
                      className="w-full h-full object-contain object-center"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Bottom-Anchored Enterprise Visual (Exact Edge-Free Framing) */}
        <div className="hidden lg:block lg:absolute lg:right-0 lg:bottom-0 w-[350px] xl:w-[415px] 2xl:w-[490px] h-[440px] xl:h-[520px] 2xl:h-[615px] z-[5] pointer-events-none">
          {ITEMS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={item.num}
                className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive
                    ? "opacity-100 translate-y-0 scale-100"
                    : "opacity-0 translate-y-3 scale-[0.98] pointer-events-none"
                } ${
                  isLight
                    ? "rounded-tl-[20px] overflow-hidden bg-[#000000] shadow-[0_18px_50px_rgba(15,23,42,0.16)]"
                    : ""
                }`}
                style={
                  isLight
                    ? undefined
                    : {
                        WebkitMaskImage:
                          "linear-gradient(to right, transparent 0%, black 10%, black 100%)",
                        maskImage:
                          "linear-gradient(to right, transparent 0%, black 10%, black 100%)",
                      }
                }
              >
                <img
                  src={item.image}
                  alt={item.imageCaption}
                  className="w-full h-full object-contain object-right-bottom dark:mix-blend-lighten"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
