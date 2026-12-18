"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Building2,
  CheckCircle2,
  Cpu,
  Layers,
  Minus,
  Plus,
  Scale,
  ShieldCheck,
  Users,
  Waves,
  Zap,
} from "lucide-react";
import { BrandButton } from "@/components/ui/Button";
import { ReadyToBuildSection } from "@/components/home/ReadyToBuildSection";

const DISPLAY_FONT =
  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif';

const HERO_METRICS = [
  { label: "EVM", value: "4646", sub: "mainnet chain ID" },
  { label: "BLOCKS", value: "3.0s", sub: "block time" },
  { label: "CONSENSUS", value: "PoSA", sub: "Parlia-based" },
  { label: "UPGRADE", value: "Osaka", sub: "mainnet 25-10-2026" },
];

const PROTOCOLS = [
  {
    id: "posa",
    num: "01",
    name: "PoSA consensus",
    image: "/images/section-enterprise.jpg",
    alt: "Proof of Staked Authority consensus",
    description:
      "Validators stake MSTC and take turns sealing blocks about every 3 seconds. The validator set updates at every 200-block epoch.",
    ctaLabel: "Explore PoSA consensus",
    href: "https://docs.mstchain.com/",
  },
  {
    id: "saral",
    num: "02",
    name: "SARAL",
    image: "/images/section-developers.jpg",
    alt: "SARAL seamless onboarding",
    description:
      "People sign in with a mobile number or social login such as Google. No seed phrases, and keys stay non-custodial.",
    ctaLabel: "Explore SARAL",
    href: "https://docs.mstchain.com/",
  },
  {
    id: "wasmify",
    num: "03",
    name: "WASMify",
    image: "/images/section-architecture.jpg",
    alt: "WASMify hybrid Web2 and Web3 runtime",
    description:
      "Bridge Web2 and Web3 logic: keep your existing application logic and anchor its results on-chain for transparency and finality.",
    ctaLabel: "Explore WASMify",
    href: "https://docs.mstchain.com/",
  },
  {
    id: "fortunx",
    num: "04",
    name: "FortunX",
    image: "/images/section-validators.jpg",
    alt: "FortunX verifiable randomness",
    description:
      "Commit-reveal randomness that players and operators cannot predict or bias. Built for games, raffles and draws.",
    ctaLabel: "Explore FortunX",
    href: "https://docs.mstchain.com/",
  },
];

const UPGRADES = [
  {
    num: "01",
    phase: "PHASE 01 · TESTNET",
    title: "Osaka on testnet",
    description:
      "The Osaka-compatible EVM upgrade went live on testnet on 23-10-2026.",
    badge: "TESTNET · 23-10-2026",
    icon: Cpu,
  },
  {
    num: "02",
    phase: "PHASE 02 · CORAL",
    title: "Coral upgrade",
    description:
      "Coral launched ocean-species naming identity at coral.mstscan.com on 26-10-2026.",
    badge: "CORAL · 26-10-2026",
    icon: Waves,
  },
  {
    num: "03",
    phase: "PHASE 03 · MAINNET",
    title: "Osaka on mainnet",
    description: "Osaka went live on MSTChain mainnet on 25-10-2026.",
    badge: "MAINNET · 25-10-2026",
    icon: Layers,
  },
  {
    num: "04",
    phase: "PHASE 04 · VERIFIED",
    title: "Hard fork verified",
    description:
      "Every test transaction and contract address was published on 03-11-2026.",
    badge: "VERIFIED · 03-11-2026",
    icon: CheckCircle2,
  },
];

const COST_DRIVERS = [
  {
    num: "01",
    title: "Efficient Consensus",
    description:
      "Reduces computational overhead through an efficient consensus architecture designed for cost-effective transaction validation.",
    icon: Cpu,
  },
  {
    num: "02",
    title: "Optimised Transaction Execution",
    description:
      "Efficient transaction processing helps minimise resource consumption and execution costs.",
    icon: Zap,
  },
  {
    num: "03",
    title: "Scalability by Design",
    description:
      "Network architecture designed to accommodate increasing transaction volumes while minimising congestion.",
    icon: BarChart3,
  },
  {
    num: "04",
    title: "Predictable Transaction Economics",
    description:
      "Low network fees help businesses plan operational expenditure and scale blockchain adoption with greater confidence.",
    icon: Scale,
  },
];

const FEE_SUMMARY = [
  {
    eyebrow: "FEE",
    value: "~0.001 MSTC",
    caption: "Indicative transaction fee",
  },
  {
    eyebrow: "OVERHEAD",
    value: "Low Overhead",
    caption: "Sustainable operations",
  },
  {
    eyebrow: "VOLUME",
    value: "High Volume",
    caption: "Designed for mass adoption",
  },
];

const SCALE_AUDIENCES = [
  {
    title: "Individuals",
    caption: "Everyday digital transactions",
    icon: Users,
  },
  {
    title: "Businesses",
    caption: "Enterprise operations",
    icon: Building2,
  },
  {
    title: "High-frequency apps",
    caption: "High-frequency applications",
    icon: Activity,
  },
];

const FAQS = [
  {
    question: "What is Proof of Staked Authority (PoSA)?",
    answer:
      "PoSA combines Proof of Authority and delegated Proof of Stake. Known validators stake MSTC and take turns producing blocks, giving 3-second blocks with accountability.",
  },
  {
    question: "Is MSTChain EVM compatible?",
    answer:
      "Yes. MSTChain is fully EVM compatible (chain ID 4646), so Solidity, MetaMask, Hardhat and Remix work as they are.",
  },
  {
    question: "How does MSTChain keep its technology current?",
    answer:
      "Through public, staged upgrades: Osaka ran on testnet from 23-10-2026, went live on mainnet on 25-10-2026, and the hard fork was verified on 03-11-2026.",
  },
];

export default function TechnologyPage() {
  const protocolsRef = useRef<HTMLElement>(null);
  const [activeProtocol, setActiveProtocol] = useState(0);
  const [activeUpgrade, setActiveUpgrade] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.replace("#", "");
      const idx = PROTOCOLS.findIndex((p) => p.id === hash);
      if (idx !== -1) setActiveProtocol(idx);
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  useEffect(() => {
    let raf = 0;

    const updateOnScroll = () => {
      raf = 0;
      const el = protocolsRef.current;
      if (!el || window.innerWidth < 1024) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = el.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;

      const scrolled = Math.min(Math.max(-rect.top, 0), totalScrollable);
      const progress = scrolled / totalScrollable;
      const idx = Math.min(
        PROTOCOLS.length - 1,
        Math.floor(progress * PROTOCOLS.length)
      );
      setActiveProtocol(idx);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateOnScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    updateOnScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const handleSelectProtocol = (idx: number) => {
    setActiveProtocol(idx);
    const el = protocolsRef.current;
    if (!el || window.innerWidth < 1024) return;
    const totalScrollable = el.offsetHeight - window.innerHeight;
    if (totalScrollable <= 0) return;
    const targetProgress = (idx + 0.15) / PROTOCOLS.length;
    window.scrollTo({
      top: el.offsetTop + targetProgress * totalScrollable,
      behavior: "smooth",
    });
  };

  const currentProtocol = PROTOCOLS[activeProtocol];
  const progressPct = ((activeProtocol + 1) / PROTOCOLS.length) * 100;

  return (
    <main
      id="main"
      className="flex-1 bg-[#FFFFFF] dark:bg-[#000000] text-[#131314] dark:text-[#F5F5F5] overflow-x-clip"
    >
      {/* ============================================================
          SECTION 1: HERO + METRIC BAR
          ============================================================ */}
      <section className="relative pt-28 pb-10 lg:pt-36 lg:pb-12">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <h1
                className="text-[36px] sm:text-[52px] lg:text-[64px] font-black uppercase leading-[0.96] tracking-[-0.03em]"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                <span className="block">
                  <span className="text-[#131314] dark:text-[#FFFFFF]">
                    PROOF OF{" "}
                  </span>
                  <span className="text-[#9CA3AF] dark:text-[#6B7280]">
                    STAKED
                  </span>
                </span>
                <span className="block text-[#E22B35]">AUTHORITY.</span>
              </h1>
            </div>

            <div className="lg:col-span-5 lg:pb-1">
              <p className="w-full max-w-[460px] text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#4B5563] dark:text-[#C6CCCD]">
                PoSA secures the chain. SARAL, WASMify and FortunX make it
                usable. All of it keeps upgrading.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <BrandButton
                  href="https://docs.mstchain.com/"
                  external
                  tone="light"
                  size="default"
                >
                  Read the docs
                </BrandButton>
                <BrandButton href="/contact" tone="dark" size="default">
                  Talk to our team
                </BrandButton>
              </div>
            </div>
          </div>

          {/* 4-Column Metric Bar */}
          <div className="mt-10 sm:mt-14 border-y border-black/10 dark:border-white/10">
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-black/10 dark:divide-white/10">
              {HERO_METRICS.map((m, idx) => (
                <div
                  key={m.label}
                  className={`py-5 sm:py-6 px-4 sm:px-6 ${
                    idx % 2 === 1
                      ? "border-l border-black/10 dark:border-white/10 lg:border-l"
                      : ""
                  }`}
                >
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B7280] dark:text-[#9AA3A6]">
                    {m.label}
                  </div>
                  <div className="mt-1.5 sm:mt-2 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <span
                      className="text-[22px] sm:text-[30px] font-bold tracking-[-0.02em] text-[#131314] dark:text-[#FFFFFF]"
                      style={{ fontFamily: DISPLAY_FONT }}
                    >
                      {m.value}
                    </span>
                    <span className="text-[11.5px] sm:text-[12.5px] text-[#6B7280] dark:text-[#9AA3A6]">
                      {m.sub}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 2: FOUR PROTOCOLS. ONE CHAIN.
          ============================================================ */}
      <section
        ref={protocolsRef}
        id="protocols"
        className="relative lg:min-h-[260vh] scroll-mt-20"
      >
        {/* Hash anchors */}
        <span id="posa" className="block relative -top-24" />
        <span id="saral" className="block relative -top-24" />
        <span id="wasmify" className="block relative -top-24" />
        <span id="fortunx" className="block relative -top-24" />

        <div className="editorial-container py-14 sm:py-20 lg:py-16 lg:sticky lg:top-16">
          <div className="relative flex items-end justify-between gap-4 border-b border-black/10 dark:border-white/10 pb-5">
            <h2
              className="text-[26px] sm:text-[42px] lg:text-[52px] font-black uppercase leading-[1.04] tracking-[-0.025em]"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              <span className="text-[#131314] dark:text-[#FFFFFF]">
                FOUR PROTOCOLS.{" "}
              </span>
              <span className="text-[#E22B35]">ONE CHAIN.</span>
            </h2>
            <span className="shrink-0 font-mono text-[22px] sm:text-[36px] lg:text-[44px] font-bold text-[#131314] dark:text-[#FFFFFF]">
              ({currentProtocol.num})
            </span>
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-[2px] bg-[#E22B35] transition-all duration-300 ease-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left: Interactive Protocol Selector */}
            <div className="lg:col-span-5 space-y-2">
              {PROTOCOLS.map((proto, idx) => {
                const isActive = idx === activeProtocol;
                return (
                  <button
                    key={proto.id}
                    type="button"
                    onClick={() => handleSelectProtocol(idx)}
                    className={`w-full flex items-center lg:items-baseline gap-4 sm:gap-6 py-3 text-left transition-colors cursor-pointer ${
                      isActive
                        ? "text-[#131314] dark:text-[#FFFFFF]"
                        : "text-[#9CA3AF] hover:text-[#4B5563] dark:text-[#6B7280] dark:hover:text-[#C6CCCD]"
                    }`}
                  >
                    <span
                      className={`font-mono w-8 sm:w-10 shrink-0 transition-all duration-200 ${
                        isActive
                          ? "text-[20px] sm:text-[26px] font-bold text-[#E22B35]"
                          : "text-[14px] sm:text-[16px] font-normal"
                      }`}
                    >
                      {proto.num}
                    </span>
                    <span
                      className={`tracking-[-0.02em] transition-all duration-200 ${
                        isActive
                          ? "text-[24px] sm:text-[34px] lg:text-[38px] font-bold"
                          : "text-[19px] sm:text-[24px] font-medium"
                      }`}
                      style={{ fontFamily: DISPLAY_FONT }}
                    >
                      {proto.name}
                    </span>
                    <ArrowRight
                      className={`ml-auto h-4 w-4 shrink-0 transition-transform duration-200 ${
                        isActive
                          ? "text-[#E22B35] translate-x-0.5"
                          : "opacity-40"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right: Active Protocol Card */}
            <div className="lg:col-span-7 flex lg:justify-end">
              <div
                key={currentProtocol.id}
                className="w-full max-w-[640px] animate-[fade-emerge_0.32s_ease-out]"
              >
                <div className="overflow-hidden rounded-[16px] border border-black/10 dark:border-white/10 bg-[#F3F4F6] dark:bg-[#0A0A0C]">
                  <img
                    src={currentProtocol.image}
                    alt={currentProtocol.alt}
                    className="h-[250px] sm:h-[300px] lg:h-[340px] w-full object-cover"
                  />
                </div>
                <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6]">
                  {currentProtocol.description}
                </p>
                <div className="mt-5">
                  <BrandButton
                    href={currentProtocol.href}
                    external
                    tone="light"
                    size="default"
                  >
                    {currentProtocol.ctaLabel}
                  </BrandButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 3: ALWAYS UPGRADING.
          ============================================================ */}
      <section
        id="upgrades"
        className="relative border-t border-black/10 dark:border-white/10 py-14 sm:py-20 lg:py-24 scroll-mt-20"
      >
        <div className="editorial-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
            <h2
              className="text-[28px] sm:text-[38px] lg:text-[44px] font-black uppercase leading-[1.04] tracking-[-0.025em]"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              <span className="text-[#131314] dark:text-[#FFFFFF]">
                ALWAYS{" "}
              </span>
              <span className="text-[#E22B35]">UPGRADING.</span>
            </h2>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E22B35]">
              {UPGRADES[activeUpgrade].phase}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {UPGRADES.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === activeUpgrade;
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => setActiveUpgrade(idx)}
                  className={`group text-left flex flex-col justify-between rounded-[14px] border p-6 transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#E22B35] bg-[#E22B35]/[0.06] dark:bg-[#E22B35]/[0.08]"
                      : "border-black/10 dark:border-white/10 bg-[#F8F8F7] dark:bg-[#07080c] hover:border-[#E22B35]/50"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#E22B35]">
                        {item.num}
                      </span>
                      <ShieldCheck
                        className={`w-4 h-4 transition-opacity ${
                          isSelected
                            ? "text-[#E22B35] opacity-100"
                            : "text-[#6B7280] opacity-40 group-hover:opacity-80"
                        }`}
                      />
                    </div>
                    <h3
                      className="text-[19px] font-bold tracking-[-0.015em] text-[#131314] dark:text-[#FFFFFF]"
                      style={{ fontFamily: DISPLAY_FONT }}
                    >
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[9px] border transition-colors ${
                        isSelected
                          ? "border-[#E22B35]/55 bg-[#E22B35]/15 text-[#E22B35]"
                          : "border-black/10 dark:border-white/10 bg-white dark:bg-white/5 text-[#4B5563] dark:text-[#C6CCCD]"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#6B7280] dark:text-[#9AA3A6] text-right">
                      {item.badge}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 3.5: AFFORDABLE AT ANY VOLUME
          ============================================================ */}
      <section
        id="affordability"
        className="relative border-t border-black/10 dark:border-white/10 py-14 sm:py-20 lg:py-24 scroll-mt-20"
      >
        <div className="editorial-container space-y-10 sm:space-y-12">
          {/* Top Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6">
              <h2
                className="text-[32px] sm:text-[42px] lg:text-[48px] font-black uppercase leading-[1.02] tracking-[-0.03em]"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                <span className="block text-[#131314] dark:text-[#FFFFFF]">
                  AFFORDABLE
                </span>
                <span className="block text-[#E22B35]">AT ANY VOLUME.</span>
              </h2>
            </div>

            <div className="lg:col-span-6 lg:max-w-[540px] lg:ml-auto">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#6B7280] dark:text-[#9AA3A6]">
                04 · AFFORDABILITY
              </p>
              <h3
                className="mt-2.5 text-[18px] sm:text-[20px] font-bold tracking-[-0.015em] text-[#131314] dark:text-[#FFFFFF]"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                Built for Scale. Engineered for Affordability.
              </h3>
              <p className="mt-2.5 text-[13.5px] sm:text-[14.5px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6]">
                MST Blockchain combines efficient consensus, optimised
                transaction execution and scalable network architecture to keep
                blockchain operations economically accessible. From individual
                transactions to enterprise-scale workloads, affordability is
                built into the infrastructure.
              </p>
            </div>
          </div>

          {/* Row 1: Four Cost Drivers */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <h3
                className="text-[18px] sm:text-[22px] font-black uppercase tracking-[-0.02em]"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                <span className="text-[#131314] dark:text-[#FFFFFF]">
                  HOW MST KEEPS{" "}
                </span>
                <span className="text-[#E22B35]">COSTS LOW</span>
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B7280] dark:text-[#9AA3A6]">
                FOUR COST DRIVERS
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {COST_DRIVERS.map((driver) => {
                const Icon = driver.icon;
                return (
                  <div
                    key={driver.num}
                    className="rounded-[12px] border border-black/10 dark:border-white/10 bg-[#F8F8F7] dark:bg-[#07080c] p-5 sm:p-6 flex flex-col justify-between transition-colors hover:border-[#E22B35]/45"
                  >
                    <div className="flex items-center justify-between gap-2 mb-6">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-[7px] border border-black/10 dark:border-white/10 bg-white dark:bg-white/[0.04] text-[#6B7280] dark:text-[#C6CCCD]">
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="font-mono text-[10.5px] text-[#6B7280] dark:text-[#9AA3A6]">
                        {driver.num}
                      </span>
                    </div>
                    <div>
                      <h4
                        className="text-[15px] sm:text-[16px] font-bold tracking-[-0.01em] text-[#131314] dark:text-[#FFFFFF]"
                        style={{ fontFamily: DISPLAY_FONT }}
                      >
                        {driver.title}
                      </h4>
                      <p className="mt-2 text-[12.5px] sm:text-[13px] leading-[1.55] text-[#4B5563] dark:text-[#9AA3A6]">
                        {driver.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Row 2: Small Fees. Significant Impact. */}
          <div className="rounded-[16px] border border-black/10 dark:border-white/10 bg-[#F8F8F7] dark:bg-[#07080c] p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <h3
                className="text-[18px] sm:text-[22px] font-black uppercase tracking-[-0.02em]"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                <span className="text-[#131314] dark:text-[#FFFFFF]">
                  SMALL FEES.{" "}
                </span>
                <span className="text-[#E22B35]">SIGNIFICANT IMPACT.</span>
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B7280] dark:text-[#9AA3A6]">
                HOW IT ADDS UP
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              {/* Left 2x2 Pills */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {COST_DRIVERS.map((driver) => (
                  <div
                    key={driver.num}
                    className="flex items-center gap-3 rounded-[10px] border border-black/10 dark:border-white/10 bg-white dark:bg-[#0B0D12] px-4 py-3.5"
                  >
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[5px] bg-[#E22B35] font-mono text-[10px] font-bold text-white">
                      {driver.num}
                    </span>
                    <span className="text-[13.5px] font-semibold text-[#131314] dark:text-[#FFFFFF]">
                      {driver.title}
                    </span>
                  </div>
                ))}
              </div>

              {/* Dashed Arrow Connector */}
              <div
                aria-hidden="true"
                className="hidden lg:flex lg:col-span-1 items-center justify-center"
              >
                <div className="flex items-center w-full">
                  <span className="h-[1px] flex-1 border-b border-dashed border-[#E22B35]/60" />
                  <ArrowRight className="w-4 h-4 text-[#E22B35] -ml-1 shrink-0" />
                </div>
              </div>

              {/* Right Indicative Transaction Fee Card */}
              <div
                className="lg:col-span-4 rounded-[12px] border border-[#E22B35]/50 p-5"
                style={{
                  background:
                    "linear-gradient(145deg, rgba(226,43,53,0.18) 0%, rgba(226,43,53,0.06) 55%, rgba(0,0,0,0) 100%)",
                }}
              >
                <div className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#6B7280] dark:text-[#C6CCCD]">
                  INDICATIVE TRANSACTION FEE
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span
                    className="text-[32px] sm:text-[38px] font-black leading-none tracking-[-0.03em] text-[#131314] dark:text-[#FFFFFF]"
                    style={{ fontFamily: DISPLAY_FONT }}
                  >
                    ~0.001
                  </span>
                  <span className="font-mono text-[12px] font-bold uppercase text-[#E22B35]">
                    MSTC
                  </span>
                </div>

                {/* Segmented Red Bar */}
                <div
                  aria-hidden="true"
                  className="mt-4 grid grid-cols-11 gap-1.5"
                >
                  {Array.from({ length: 11 }).map((_, idx) => (
                    <span
                      key={idx}
                      className="h-5 rounded-[3px] bg-[#E22B35]"
                      style={{ opacity: Math.max(0.45, 1 - idx * 0.045) }}
                    />
                  ))}
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-[#6B7280] dark:text-[#9AA3A6]">
                  <span>INDIVIDUAL TRANSACTIONS</span>
                  <span className="text-right">ENTERPRISE-SCALE WORKLOADS</span>
                </div>
              </div>
            </div>

            {/* Bottom 3 Summary Cards */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {FEE_SUMMARY.map((item) => (
                <div
                  key={item.eyebrow}
                  className="rounded-[10px] border border-black/10 dark:border-white/10 bg-white dark:bg-[#0B0D12] p-5"
                >
                  <div className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#6B7280] dark:text-[#9AA3A6]">
                    {item.eyebrow}
                  </div>
                  <div
                    className="mt-2 text-[20px] sm:text-[22px] font-bold tracking-[-0.02em] text-[#131314] dark:text-[#FFFFFF]"
                    style={{ fontFamily: DISPLAY_FONT }}
                  >
                    {item.value}
                  </div>
                  <div className="mt-1 text-[12px] text-[#4B5563] dark:text-[#9AA3A6]">
                    {item.caption}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Row 3: Scale Your Ambitions, Not Your Expenses */}
          <div>
            <div className="rounded-[16px] border border-black/10 dark:border-white/10 bg-[#F8F8F7] dark:bg-[#07080c] p-6 sm:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-5">
                  <h3
                    className="text-[20px] sm:text-[24px] font-black uppercase leading-[1.12] tracking-[-0.02em]"
                    style={{ fontFamily: DISPLAY_FONT }}
                  >
                    <span className="text-[#131314] dark:text-[#FFFFFF]">
                      SCALE YOUR AMBITIONS,{" "}
                    </span>
                    <span className="text-[#E22B35]">
                      NOT YOUR EXPENSES.
                    </span>
                  </h3>
                  <p className="mt-3 text-[13px] sm:text-[13.5px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6]">
                    By reducing the economic barriers to blockchain adoption,
                    MST Blockchain makes high-frequency applications, enterprise
                    operations and everyday digital transactions more
                    commercially viable.
                  </p>
                  <p className="mt-4 text-[12.5px] font-semibold text-[#131314] dark:text-[#FFFFFF]">
                    Affordable for individuals. Sustainable for businesses.
                    Built for global adoption.
                  </p>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {SCALE_AUDIENCES.map((aud) => {
                    const Icon = aud.icon;
                    return (
                      <div
                        key={aud.title}
                        className="flex items-start gap-3.5 rounded-[10px] border border-black/10 dark:border-white/10 bg-white dark:bg-[#0B0D12] p-4 sm:p-5"
                      >
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[7px] border border-black/10 dark:border-white/10 bg-[#F8F8F7] dark:bg-white/[0.04] text-[#6B7280] dark:text-[#C6CCCD]">
                          <Icon className="w-4 h-4" />
                        </span>
                        <div>
                          <div className="text-[13.5px] font-bold text-[#131314] dark:text-[#FFFFFF]">
                            {aud.title}
                          </div>
                          <div className="mt-1 text-[11.5px] leading-[1.45] text-[#4B5563] dark:text-[#9AA3A6]">
                            {aud.caption}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            <p className="mt-3 text-[11px] text-[#6B7280] dark:text-[#9AA3A6]">
              Actual transaction fees may vary depending on transaction
              complexity and network conditions.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 4: TECHNOLOGY QUESTIONS (FAQ)
          ============================================================ */}
      <section
        id="faq"
        className="py-14 lg:py-20 border-t border-black/10 dark:border-white/10"
      >
        <div className="editorial-container">
          <h2
            className="text-[32px] sm:text-[44px] lg:text-[52px] font-black leading-[1.04] tracking-[-0.025em]"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            <span className="block text-[#131314] dark:text-[#FFFFFF]">
              Technology
            </span>
            <span className="block text-[#E22B35]">questions.</span>
          </h2>

          <div className="mt-8 divide-y divide-black/10 dark:divide-white/10 border-y border-black/10 dark:border-white/10">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="py-5 sm:py-6">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-[16px] sm:text-[18px] font-semibold text-[#131314] dark:text-[#FFFFFF]">
                      {faq.question}
                    </span>
                    <span className="shrink-0 text-[#E22B35]">
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 max-w-[760px] text-[13.5px] sm:text-[14.5px] leading-[1.65] text-[#4B5563] dark:text-[#9AA3A6]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 5: CLOSING CTA BANNER
          ============================================================ */}
      <ReadyToBuildSection
        headingTop="Ready to build"
        headingBottom="what’s next?"
        description="Tell us what you want to run on MST. We'll show you how it works in production."
        primaryCta={{
          label: "Start Building",
          href: "https://docs.mstchain.com/",
        }}
        secondaryCta={{
          label: "Talk to Our Team",
          href: "/contact",
        }}
      />
    </main>
  );
}
