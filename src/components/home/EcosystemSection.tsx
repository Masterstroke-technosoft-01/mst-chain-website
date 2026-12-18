"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  LayoutGrid,
  Minimize2,
} from "lucide-react";
import { BrandButton } from "@/components/ui/Button";

interface EcosystemProduct {
  num: string;
  name: string;
  tag: string;
  image: string;
  description: string;
  highlights: string[];
  href: string;
  external: boolean;
}

const ECOSYSTEM_PRODUCTS: EcosystemProduct[] = [
  {
    num: "1",
    name: "Masterstroke Academy",
    tag: "Education",
    image: "/images/ecosystem/mst_academy.jpeg",
    description:
      "Hands on Web3 training, real projects, and learning paths. Designed for developers, university cohorts, and enterprise engineering teams to master EVM smart contracts, WASMify integrations, and production dApp architecture through guided labs and verifiable certifications.",
    highlights: ["Hands On Labs", "EVM & WASMify", "Certified Paths"],
    href: "https://masterstroke.academy/",
    external: true,
  },
  {
    num: "02",
    name: "Avinyx",
    tag: "24/7 AI",
    image: "/images/ecosystem/avinyX.jpg",
    description:
      "Transform video, image and enterprise data into real-time insights, predictive intelligence and automated actions. Avinyx connects your operations to help reduce risks, improve efficiency and make smarter decisions.",
    highlights: ["VMS", "AI Analytics", "Predictive Intelligence"],
    href: "https://www.avinyx.ai/",
    external: true,
  },
  {
    num: "03",
    name: "Realx",
    tag: "Payments",
    image: "/images/ecosystem/realX.jpg",
    description:
      "Invest in institutional-grade commercial properties with full legal ownership — not a fund unit, not a share in a company. Your rights, enforceable under Indian law, recorded on blockchain.",
    highlights: ["Real Estate", "Legal Ownership", "Blockchain Records"],
    href: "https://www.realx.in/",
    external: true,
  },
  {
    num: "04",
    name: "ProofEasy",
    tag: "Credentials",
    image: "/images/ecosystem/proof_easy.jpeg",
    description:
      "Tamper proof, instantly verifiable documents and credentials. Issue university degrees, compliance certificates, and enterprise records anchored directly on MST Blockchain so any employer, auditor, or regulator can verify authenticity in under two seconds with a simple QR scan.",
    highlights: ["QR Verification", "Tamper Proof", "Zero Knowledge"],
    href: "https://proofeasy.io/",
    external: true,
  },
  {
    num: "05",
    name: "MST Buddy",
    tag: "24/7 AI",
    image: "/images/ecosystem/mst_buddy.jpeg",
    description:
      "An AI assistant that explains, guides, and supports you across the MST ecosystem, 24/7. From debugging Solidity smart contracts and estimating gas fees to walking new users through SARAL onboarding and validator staking, MST Buddy turns complex blockchain workflows into instant, conversational answers.",
    highlights: ["24/7 Copilot", "Contract Help", "Guided Flows"],
    href: "https://buddy.mstblockchain.com/",
    external: true,
  },
  {
    num: "06",
    name: "BridgeKey",
    tag: "Wallet",
    image: "/images/ecosystem/bridgekey.jpeg",
    description:
      "A secure multi chain wallet for transactions, cross chain transfers, and advanced security. Built with biometric passkey recovery, real time transaction simulation, and hardware grade key isolation so both everyday users and enterprise treasuries can move assets across MST and EVM networks with zero friction.",
    highlights: ["Multi Chain", "Passkey Recovery", "TX Simulation"],
    href: "https://bridgekey.io/",
    external: true,
  },
  {
    num: "07",
    name: "ChainPay",
    tag: "Payments",
    image: "/images/ecosystem/chain_pay.jpeg",
    description:
      "A crypto payment gateway with ultra low fees, easy integration, and developer support. Accept instant stablecoin and MSTC payments online or at point of sale with three second finality, predictable ~0.001 MSTC settlement costs, automated invoice reconciliation, and drop in checkout SDKs.",
    highlights: ["3s Settlement", "~0.001 MSTC", "Drop-In SDK"],
    href: "https://chainpay.biz/",
    external: true,
  },

  {
    num: "08",
    name: "RapidX",
    tag: "Exchange",
    image: "/images/ecosystem/rapidx.jpeg",
    description:
      "High speed token swaps, liquidity routing, and instant settlement across the MST network. Engineered for low slippage execution, deep multi pool routing, and transparent on chain order settlement so institutional desks and retail traders get predictable pricing at scale.",
    highlights: ["Instant Swaps", "Smart Routing", "Low Slippage"],
    href: "https://rapiddex.io/",
    external: true,
  },
];

export function EcosystemSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const flipRectsRef = useRef<(DOMRect | null)[] | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewAll, setViewAll] = useState(false);
  const [stageOpacity, setStageOpacity] = useState(1);
  const total = ECOSYSTEM_PRODUCTS.length;
  const activeIndexRef = useRef(0);
  activeIndexRef.current = activeIndex;

  useEffect(() => {
    if (viewAll) {
      setStageOpacity(1);
      return;
    }

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const el = sectionRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const totalScrollable = el.offsetHeight - window.innerHeight;
        if (totalScrollable <= 0) return;

        const scrolled = Math.min(Math.max(-rect.top, 0), totalScrollable);
        const nextIndex = Math.min(
          total - 1,
          Math.floor((scrolled / totalScrollable) * total)
        );
        if (nextIndex !== activeIndexRef.current) {
          setActiveIndex(nextIndex);
        }

        const exitOpacity = Math.max(
          0,
          Math.min(
            1,
            1 -
            Math.max(0, -rect.top - totalScrollable) /
            Math.max(1, 0.55 * window.innerHeight)
          )
        );
        setStageOpacity((prev) =>
          Math.abs(prev - exitOpacity) > 0.01 ? exitOpacity : prev
        );
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [total, viewAll]);

  const selectProduct = (idx: number) => {
    const next = ((idx % total) + total) % total;
    setActiveIndex(next);
    const el = sectionRef.current;
    if (!el) return;
    const totalScrollable = el.offsetHeight - window.innerHeight;
    if (totalScrollable <= 0) return;
    const sectionTop = el.getBoundingClientRect().top + window.scrollY;
    const targetTop = sectionTop + ((next + 0.15) / total) * totalScrollable;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  const toggleViewAll = (nextViewAll: boolean) => {
    const el = sectionRef.current;
    if (el) {
      window.scrollTo({ top: el.offsetTop, behavior: "instant" });
    }
    flipRectsRef.current = cardRefs.current.map((cardEl) =>
      cardEl ? cardEl.getBoundingClientRect() : null
    );
    setViewAll(nextViewAll);
  };

  useLayoutEffect(() => {
    const prevRects = flipRectsRef.current;
    if (!prevRects) return;
    flipRectsRef.current = null;

    cardRefs.current.forEach((cardEl, idx) => {
      const prevRect = prevRects[idx];
      if (!cardEl || !prevRect) return;
      const nextRect = cardEl.getBoundingClientRect();
      const dx = prevRect.left - nextRect.left;
      const dy = prevRect.top - nextRect.top;
      const sx = prevRect.width / (nextRect.width || 1);
      const sy = prevRect.height / (nextRect.height || 1);

      cardEl.style.transition = "none";
      cardEl.style.transformOrigin = "top left";
      cardEl.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`;
      cardEl.getBoundingClientRect();

      requestAnimationFrame(() => {
        cardEl.style.transition =
          "transform 720ms cubic-bezier(0.22, 1, 0.36, 1)";
        cardEl.style.transform = "translate3d(0, 0, 0) scale(1, 1)";
      });
    });
  }, [viewAll]);

  return (
    <section
      ref={sectionRef}
      aria-label="Ecosystem Products"
      className={`theme-keep-dark relative z-[25] w-full bg-[#050507] ${viewAll ? "h-auto" : "h-[360vh] lg:h-[420vh]"
        }`}
    >
      <div
        className={`w-full relative overflow-hidden flex flex-col justify-start pt-20 pb-6 sm:pt-24 sm:pb-10 lg:pt-[112px] lg:pb-12 will-change-[opacity,transform] ${viewAll ? "min-h-[760px]" : "sticky top-0 h-[100dvh] lg:h-screen"
          }`}
        style={
          viewAll
            ? undefined
            : {
              opacity: stageOpacity,
              transform: `scale(${0.97 + 0.03 * stageOpacity})`,
            }
        }
      >
        {/* Ambient Full-Bleed Backdrop Derived from Active Card */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 overflow-hidden bg-[#050507]"
        >
          {ECOSYSTEM_PRODUCTS.map((product, idx) => (
            <img
              key={product.name}
              src={product.image}
              alt=""
              className={`absolute inset-y-0 left-0 h-full w-[195%] max-w-none object-cover object-left transition-opacity duration-500 ease-out will-change-[opacity] ${idx === activeIndex
                ? "opacity-95"
                : "opacity-0 pointer-events-none"
                }`}
            />
          ))}
          <div
            className="absolute inset-0 transition-opacity duration-500"
            style={{
              background: viewAll
                ? "linear-gradient(135deg, rgba(5,5,7,0.76) 0%, rgba(5,5,7,0.48) 50%, rgba(5,5,7,0.78) 100%)"
                : "linear-gradient(95deg, rgba(5,5,7,0.62) 0%, rgba(5,5,7,0.18) 45%, rgba(5,5,7,0.35) 100%)",
            }}
          />
          <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#000000]/70 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#000000] via-[#000000]/65 to-transparent" />
        </div>

        {/* Section Header + View Less */}
        <div className="relative z-10 editorial-container w-full flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-[24px] sm:text-[32px] lg:text-[36px] font-black uppercase leading-[1.1] tracking-[-0.025em] text-[#ffffff] drop-shadow-[0_2px_16px_rgba(0,0,0,0.6)]">
              Ecosystem <span className="text-[#e22b35]">products</span>
            </h2>
            <p className="mt-1.5 text-[14px] sm:text-[15px] text-[#E5E7EB]/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
              Everything you need, already built
            </p>
          </div>

          {viewAll && (
            <button
              type="button"
              onClick={() => toggleViewAll(false)}
              className="self-start sm:self-auto inline-flex items-center gap-2 h-10 px-5 rounded-full border border-white/25 bg-black/40 backdrop-blur-md hover:bg-[#e22b35] hover:border-[#e22b35] text-[13px] font-semibold text-[#ffffff] transition-all duration-300 cursor-pointer"
            >
              <Minimize2 className="w-3.5 h-3.5" />
              <span>View Less</span>
            </button>
          )}
        </div>

        {/* Main Stage */}
        <div
          className={`relative z-10 editorial-container w-full mt-6 lg:mt-8 ${viewAll
            ? "mt-8"
            : "grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center"
            }`}
        >
          {/* Left: Vertical Step Indicator + Active Product Details */}
          <div
            aria-hidden={viewAll}
            className={`flex items-center gap-5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${viewAll
              ? "opacity-0 -translate-x-8 pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 max-w-[440px]"
              : "lg:col-span-5 opacity-100 translate-x-0 relative"
              }`}
          >
            <div
              aria-hidden="true"
              className="hidden sm:flex flex-col items-center gap-2"
            >
              {ECOSYSTEM_PRODUCTS.map((product, idx) => (
                <button
                  key={product.name}
                  type="button"
                  onClick={() => selectProduct(idx)}
                  aria-label={`Select ${product.name}`}
                  className={`w-[2px] rounded-full transition-all duration-400 cursor-pointer ${idx === activeIndex
                    ? "h-7 bg-[#e22b35]"
                    : "h-2 bg-white/30 hover:bg-white/70"
                    }`}
                />
              ))}
            </div>

            <div className="relative w-full min-h-[210px] sm:min-h-[280px] lg:min-h-[320px] flex flex-col justify-center">
              {ECOSYSTEM_PRODUCTS.map((product, idx) => {
                const isActive = idx === activeIndex;
                const isPast = idx < activeIndex;
                return (
                  <div
                    key={product.name}
                    aria-hidden={!isActive}
                    className={`flex flex-col gap-2.5 sm:gap-3.5 ${idx === 0 ? "relative" : "absolute inset-0 justify-center"
                      } ${isActive
                        ? "opacity-100 translate-y-0 transition-all duration-500 delay-150 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-auto"
                        : isPast
                          ? "opacity-0 -translate-y-4 transition-all duration-300 ease-out pointer-events-none"
                          : "opacity-0 translate-y-4 transition-all duration-300 ease-out pointer-events-none"
                      }`}
                  >
                    <h3 className="text-[26px] sm:text-[42px] lg:text-[52px] font-black leading-[1.02] tracking-[-0.03em] text-[#ffffff] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
                      {product.name}
                    </h3>

                    <p className="text-[13.5px] sm:text-[15px] leading-[1.55] sm:leading-[1.65] text-[#F3F4F6]/90 max-w-[450px] line-clamp-3 sm:line-clamp-none drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]">
                      {product.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 pt-0.5">
                      {product.highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/[0.07] border border-white/12 text-[12px] font-medium text-white/90"
                        >
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full bg-[#e22b35]"
                          />
                          {highlight}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <BrandButton
                        href={product.href}
                        external={product.external}
                        tone="light"
                        size="compact"
                      >
                        Explore
                      </BrandButton>
                      <BrandButton
                        href="https://product.mstchain.com/"
                        external
                        tone="dark"
                        size="compact"
                      >
                        View All
                      </BrandButton>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Controls + Square Product Carousel / View-All Grid */}
          <div
            className={
              viewAll
                ? "w-full"
                : "order-1 lg:order-2 lg:col-span-7 flex flex-col gap-5 overflow-hidden pt-2 lg:pt-8"
            }
          >
            {!viewAll && (
              <div className="flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => selectProduct(activeIndex - 1)}
                  aria-label="Previous product"
                  className="w-10 h-10 rounded-full border border-white/25 bg-black/35 backdrop-blur-md hover:bg-[#e22b35] hover:border-[#e22b35] text-[#ffffff] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => selectProduct(activeIndex + 1)}
                  aria-label="Next product"
                  className="w-10 h-10 rounded-full border border-white/25 bg-black/35 backdrop-blur-md hover:bg-[#e22b35] hover:border-[#e22b35] text-[#ffffff] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => toggleViewAll(true)}
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-full border border-white/25 bg-black/35 backdrop-blur-md hover:bg-[#e22b35] hover:border-[#e22b35] text-[12.5px] font-semibold text-[#ffffff] transition-colors cursor-pointer"
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>View All</span>
                </button>
              </div>
            )}

            <div className={viewAll ? "" : "overflow-hidden pt-2 pb-1"}>
              <div
                className={
                  viewAll
                    ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-[985px] mx-auto"
                    : "flex items-end gap-[16px] sm:gap-[20px] [--card-w:180px] sm:[--card-w:250px] lg:[--card-w:315px] [--step:calc(var(--card-w)+16px)] sm:[--step:calc(var(--card-w)+20px)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                }
                style={
                  viewAll
                    ? undefined
                    : {
                      transform: `translate3d(calc(-${activeIndex} * var(--step)), 0, 0)`,
                    }
                }
              >
                {ECOSYSTEM_PRODUCTS.map((product, idx) => {
                  const isActive = idx === activeIndex;
                  const cardVisuals = (
                    <>
                      <img
                        src={product.image}
                        alt={product.name}
                        className="absolute inset-0 w-full h-full object-cover object-right opacity-95 transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(135deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.02) 40%, transparent 65%)",
                        }}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507]/90 via-[#050507]/20 to-transparent"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/85 to-[#050507]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                      />
                      <div className="relative z-10 p-6 flex flex-col justify-end">
                        <h3 className="text-[22px] sm:text-[24px] font-bold leading-tight tracking-[-0.02em] text-[#ffffff]">
                          {product.name}
                        </h3>
                        <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]">
                          <div className="overflow-hidden">
                            <div className="pt-2.5 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400 delay-75 flex flex-col gap-3.5">
                              <p className="text-[13px] leading-[1.55] text-[#D1D5DB] line-clamp-3">
                                {product.description}
                              </p>
                              <div className="flex justify-end">
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.12] group-hover:bg-[#e22b35] border border-white/15 group-hover:border-[#e22b35] px-4 py-1.5 text-[12px] font-medium text-[#ffffff] transition-colors duration-300">
                                  <span>Explore</span>
                                  <ArrowUpRight className="w-3.5 h-3.5" />
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </>
                  );

                  const gridCardClass =
                    "group relative w-full h-full rounded-[20px] overflow-hidden border border-white/25 hover:border-[#e22b35]/60 bg-[#08090C] shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] flex flex-col justify-end transition-colors duration-300";

                  return (
                    <div
                      key={product.name}
                      ref={(el) => {
                        cardRefs.current[idx] = el;
                      }}
                      className={
                        viewAll
                          ? "w-full aspect-square"
                          : "shrink-0 w-[var(--card-w)] aspect-square"
                      }
                    >
                      {viewAll ? (
                        product.external ? (
                          <a
                            href={product.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={gridCardClass}
                          >
                            {cardVisuals}
                          </a>
                        ) : (
                          <Link href={product.href} className={gridCardClass}>
                            {cardVisuals}
                          </Link>
                        )
                      ) : (
                        <button
                          type="button"
                          onClick={() => selectProduct(idx)}
                          aria-label={product.name}
                          className={`group relative w-full h-full rounded-[20px] overflow-hidden border bg-[#08090C] origin-bottom transition-[transform,opacity,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[transform,opacity] cursor-pointer focus:outline-none ${isActive
                            ? "scale-100 opacity-100 border-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.24)]"
                            : "scale-[0.94] opacity-35 hover:opacity-75 border-white/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                            }`}
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover object-right opacity-95 transition-transform duration-500 ease-out group-hover:scale-105"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 rounded-[20px]"
                            style={{
                              background:
                                "linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.03) 38%, transparent 65%)",
                            }}
                          />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
