"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Check,
  Code2,
  Coins,
  Database,
  Globe,
  GraduationCap,
  Landmark,
  Layers,
  Lock,
  Network,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { BrandButton } from "@/components/ui/Button";
import { ReadyToBuildSection } from "@/components/home/ReadyToBuildSection";

const DISPLAY_FONT =
  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif';

const HERO_PILLARS = [
  { label: "PUBLIC", text: "Transparency · Accessibility · Trust" },
  { label: "PRIVATE", text: "Privacy · Permissions · Governance" },
  { label: "HYBRID", text: "Flexibility · Verification · Compliance" },
];

const ENVIRONMENTS = [
  {
    num: "01",
    kind: "public",
    title: "Public Blockchain",
    description:
      "Open, transparent and decentralised infrastructure for applications, digital assets and publicly verifiable transactions.",
    tags: ["Transparency", "Accessibility", "Trust"],
    featured: false,
  },
  {
    num: "02",
    kind: "private",
    title: "Private Blockchain",
    description:
      "Controlled blockchain environments designed for enterprises, institutions and government organisations.",
    tags: ["Privacy", "Permissions", "Governance"],
    featured: false,
  },
  {
    num: "03",
    kind: "hybrid",
    title: "Hybrid Blockchain",
    description:
      "Combine private operations with public verification, keeping sensitive information protected while enabling independent trust.",
    tags: ["Flexibility", "Verification", "Compliance"],
    featured: true,
  },
];

function EnvironmentDiagram({ kind }) {
  if (kind === "public") {
    const pts = [
      [56, 30],
      [96, 18],
      [142, 34],
      [158, 56],
      [120, 62],
      [82, 80],
      [48, 66],
    ];
    const edges = [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 0],
      [0, 4],
      [1, 4],
      [2, 4],
      [0, 5],
      [3, 5],
    ];
    return (
      <svg
        viewBox="0 0 210 100"
        aria-hidden="true"
        className="w-full max-w-[220px] h-[108px] text-[#131314] dark:text-white"
      >
        {edges.map(([a, b], i) => (
          <line
            key={i}
            x1={pts[a][0]}
            y1={pts[a][1]}
            x2={pts[b][0]}
            y2={pts[b][1]}
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
        ))}
        {pts.map(([cx, cy], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={i === 1 || i === 4 ? 3.5 : 3}
            fill="#E22B35"
          />
        ))}
      </svg>
    );
  }

  if (kind === "private") {
    const pts = [
      [105, 22],
      [134, 38],
      [124, 66],
      [86, 66],
      [76, 38],
    ];
    const edges = [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 0],
      [0, 2],
      [0, 3],
      [1, 3],
    ];
    return (
      <svg
        viewBox="0 0 210 104"
        aria-hidden="true"
        className="w-full max-w-[220px] h-[108px] text-[#131314] dark:text-white"
      >
        <rect
          x="32"
          y="6"
          width="146"
          height="84"
          rx="10"
          fill="currentColor"
          fillOpacity="0.03"
          stroke="currentColor"
          strokeOpacity="0.18"
          strokeDasharray="4 4"
        />
        {edges.map(([a, b], i) => (
          <line
            key={i}
            x1={pts[a][0]}
            y1={pts[a][1]}
            x2={pts[b][0]}
            y2={pts[b][1]}
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
        ))}
        {pts.map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r={3.5} fill="#E22B35" />
        ))}
        {/* Padlock badge at bottom-right of dashed box */}
        <g transform="translate(154 68)">
          <path
            d="M6 8V6a4 4 0 0 1 8 0v2"
            fill="none"
            stroke="#E22B35"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <rect x="2" y="8" width="16" height="13" rx="3" fill="#E22B35" />
          <circle cx="10" cy="14.5" r="1.6" fill="#FFFFFF" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 230 108"
      aria-hidden="true"
      className="w-full max-w-[230px] h-[108px] text-[#131314] dark:text-white"
    >
      {/* Left: Private dashed box */}
      <rect
        x="18"
        y="10"
        width="74"
        height="64"
        rx="10"
        fill="currentColor"
        fillOpacity="0.025"
        stroke="currentColor"
        strokeOpacity="0.18"
        strokeDasharray="4 4"
      />
      <line x1="40" y1="30" x2="70" y2="30" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.2" />
      <line x1="40" y1="30" x2="55" y2="54" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.2" />
      <line x1="70" y1="30" x2="55" y2="54" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.2" />
      <circle cx="40" cy="30" r="3" fill="#E22B35" />
      <circle cx="70" cy="30" r="3" fill="#E22B35" />
      <circle cx="55" cy="54" r="4" fill="#E22B35" />
      <text
        x="55"
        y="94"
        textAnchor="middle"
        fontSize="8.5"
        letterSpacing="1.4"
        fill="currentColor"
        fillOpacity="0.55"
      >
        PRIVATE
      </text>

      {/* Center dashed red arrow */}
      <line
        x1="98"
        y1="42"
        x2="128"
        y2="42"
        stroke="#E22B35"
        strokeWidth="1.4"
        strokeDasharray="3 3"
      />
      <path
        d="M124 38l5 4-5 4"
        fill="none"
        stroke="#E22B35"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Right: Public open mesh */}
      <line x1="146" y1="24" x2="174" y2="18" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.2" />
      <line x1="174" y1="18" x2="196" y2="38" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.2" />
      <line x1="196" y1="38" x2="178" y2="62" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.2" />
      <line x1="178" y1="62" x2="148" y2="56" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.2" />
      <line x1="148" y1="56" x2="146" y2="24" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.2" />
      <line x1="146" y1="24" x2="178" y2="62" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.2" />
      <line x1="174" y1="18" x2="148" y2="56" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.2" />
      <circle cx="146" cy="24" r="3" fill="#E22B35" />
      <circle cx="174" cy="18" r="3.5" fill="#E22B35" />
      <circle cx="196" cy="38" r="3" fill="#E22B35" />
      <circle cx="178" cy="62" r="3.5" fill="#E22B35" />
      <circle cx="148" cy="56" r="3" fill="#E22B35" />
      <text
        x="170"
        y="94"
        textAnchor="middle"
        fontSize="8.5"
        letterSpacing="1.4"
        fill="currentColor"
        fillOpacity="0.55"
      >
        PUBLIC
      </text>
    </svg>
  );
}

const HOW_IT_WORKS_POINTS = [
  {
    title: "Private where necessary",
    description: "Sensitive information stays inside your controlled environment.",
    icon: Lock,
    featured: false,
  },
  {
    title: "Proof, not data",
    description: "A cryptographic proof is anchored on the public blockchain.",
    icon: ShieldCheck,
    featured: false,
  },
  {
    title: "Public where it matters",
    description:
      "Anyone authorised can verify independently, without seeing the underlying data.",
    icon: Globe,
    featured: true,
  },
];

const INTEGRATION_FEATURES = [
  {
    num: "01",
    title: "EVM Compatibility",
    description:
      "Build using familiar Ethereum development tools and smart contract standards.",
    icon: Code2,
  },
  {
    num: "02",
    title: "API & SDK Integration",
    description:
      "Connect existing applications, enterprise platforms and digital services.",
    icon: Network,
  },
  {
    num: "03",
    title: "Flexible Deployment",
    description:
      "Choose public, private or hybrid infrastructure based on business requirements.",
    icon: Layers,
  },
  {
    num: "04",
    title: "Data Sovereignty",
    description:
      "Maintain control over where sensitive information is stored and accessed.",
    icon: Database,
  },
  {
    num: "05",
    title: "Verifiable Trust",
    description:
      "Enable independent verification through on-chain cryptographic proofs.",
    icon: ShieldCheck,
  },
  {
    num: "06",
    title: "Scalable Architecture",
    description:
      "Expand blockchain adoption as organisational requirements evolve.",
    icon: TrendingUp,
  },
];

const OFF_CHAIN_ITEMS = [
  "Sensitive business information",
  "Existing databases and applications",
  "Internal business operations",
  "Confidential documents",
  "Organisational access controls",
];

const ON_CHAIN_ITEMS = [
  "Cryptographic proofs",
  "Smart contract execution",
  "Verifiable transactions",
  "Tamper-evident audit records",
  "Digital asset identities",
];

const INDUSTRY_APPLICATIONS = [
  {
    num: "01",
    title: "Government & Public Sector",
    description:
      "Digital certificates, citizen records, public verification and interdepartmental data exchange.",
    href: "/technology",
    icon: Landmark,
  },
  {
    num: "02",
    title: "Enterprises",
    description:
      "Audit trails, document verification, supply chain transparency and asset tokenisation.",
    href: "/enterprise",
    icon: Building2,
  },
  {
    num: "03",
    title: "Banking & Financial Services",
    description:
      "Controlled financial workflows, digital identities and verifiable transaction records.",
    icon: Landmark,
  },
  {
    num: "04",
    title: "Education & Institutions",
    description:
      "Verifiable credentials, academic records and institutional blockchain networks.",
    icon: GraduationCap,
  },
  {
    num: "05",
    title: "Web3 & Digital Assets",
    description:
      "Decentralised applications, tokenisation, digital ownership and smart contract ecosystems.",
    icon: Coins,
  },
];

const JOURNEY_STEPS = [
  {
    num: "01",
    title: "Discover",
    description:
      "Understand your existing infrastructure and business requirements.",
    active: true,
  },
  {
    num: "02",
    title: "Design",
    description:
      "Define the blockchain integration and deployment architecture.",
  },
  {
    num: "03",
    title: "Validate",
    description: "Evaluate technical feasibility through a proof of concept.",
  },
  {
    num: "04",
    title: "Deploy",
    description:
      "Integrate the validated solution into your production environment.",
  },
  {
    num: "05",
    title: "Scale",
    description:
      "Expand across applications, departments and business operations.",
  },
];

export default function InteroperabilityPage() {
  return (
    <main
      id="main"
      className="flex-1 bg-[#FFFFFF] dark:bg-[#000000] text-[#131314] dark:text-[#F5F5F5] overflow-x-clip"
    >
      {/* ============================================================
          SECTION 1: HERO + PILLARS BAR
          ============================================================ */}
      <section id="top" className="relative pt-24 pb-10 lg:pt-32 lg:pb-16">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-center">
            <div className="lg:col-span-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6B7280] dark:text-[#9AA3A6]">
                INTEROPERABILITY
              </span>
              <h1
                className="mt-4 text-[34px] sm:text-[50px] lg:text-[62px] font-black uppercase leading-[0.96] tracking-[-0.03em]"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                <span className="block text-[#131314] dark:text-[#FFFFFF]">
                  INTEROPERABLE
                </span>
                <span className="block text-[#E22B35]">BY DESIGN.</span>
              </h1>
              <p className="mt-5 text-[17px] sm:text-[18px] font-semibold text-[#131314] dark:text-[#FFFFFF]">
                Connected by Architecture. Flexible by Choice.
              </p>
              <p className="mt-3 w-full max-w-[520px] text-[14px] sm:text-[15px] leading-[1.55] text-[#4B5563] dark:text-[#C6CCCD]">
                Build across public, private and hybrid blockchain environments
                without compromising privacy, compliance or scalability. MST
                Blockchain enables organisations to connect their existing
                infrastructure with decentralised technology.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <BrandButton
                  href="https://docs.mstchain.com/"
                  external
                  tone="light"
                  size="default"
                >
                  Explore the Architecture
                </BrandButton>
                <BrandButton href="/contact" tone="dark" size="default">
                  Talk to Our Team
                </BrandButton>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="iop-hero-panel p-4 sm:p-6">
                <svg
                  role="img"
                  aria-label="Conceptual diagram: existing infrastructure such as ERP, databases and applications connects through the MST trust layer to public, private and hybrid blockchain environments"
                  viewBox="0 0 620 240"
                  className="iop-svg"
                >
                  <text
                    className="t-muted"
                    x="24"
                    y="30"
                    fontSize="11"
                    letterSpacing="1.6"
                  >
                    YOUR EXISTING INFRASTRUCTURE
                  </text>
                  <rect
                    className="box-soft"
                    x="24"
                    y="42"
                    width="170"
                    height="40"
                    rx="10"
                  />
                  <text className="t-strong" x="40" y="67" fontSize="13">
                    ERP &amp; business apps
                  </text>
                  <path
                    className="flow"
                    d="M194 62 C 226 62, 226 118, 252 118"
                    strokeWidth="1.6"
                  />
                  <rect
                    className="box-soft"
                    x="24"
                    y="98"
                    width="170"
                    height="40"
                    rx="10"
                  />
                  <text className="t-strong" x="40" y="123" fontSize="13">
                    Databases
                  </text>
                  <path
                    className="flow"
                    d="M194 118 C 226 118, 226 118, 252 118"
                    strokeWidth="1.6"
                  />
                  <rect
                    className="box-soft"
                    x="24"
                    y="154"
                    width="170"
                    height="40"
                    rx="10"
                  />
                  <text className="t-strong" x="40" y="179" fontSize="13">
                    Applications &amp; APIs
                  </text>
                  <path
                    className="flow"
                    d="M194 174 C 226 174, 226 118, 252 118"
                    strokeWidth="1.6"
                  />
                  <rect
                    className="box-red"
                    x="252"
                    y="70"
                    width="116"
                    height="96"
                    rx="14"
                  />
                  <text
                    className="t-strong"
                    x="310"
                    y="112"
                    textAnchor="middle"
                    fontSize="18"
                    fontWeight="800"
                  >
                    MST
                  </text>
                  <text
                    className="t-red"
                    x="310"
                    y="134"
                    textAnchor="middle"
                    fontSize="11"
                    letterSpacing="1.2"
                  >
                    TRUST LAYER
                  </text>
                  <text
                    className="t-muted"
                    x="596"
                    y="30"
                    textAnchor="end"
                    fontSize="11"
                    letterSpacing="1.6"
                  >
                    BLOCKCHAIN ENVIRONMENTS
                  </text>
                  <path
                    className="flow"
                    d="M368 118 C 394 118, 394 62, 426 62"
                    strokeWidth="1.6"
                  />
                  <rect
                    className="box-soft"
                    x="426"
                    y="42"
                    width="170"
                    height="40"
                    rx="10"
                  />
                  <circle className="node" cx="446" cy="62" r="5" />
                  <text
                    className="t-strong"
                    x="462"
                    y="67"
                    fontSize="13"
                    letterSpacing="1"
                  >
                    PUBLIC
                  </text>
                  <path
                    className="flow"
                    d="M368 118 C 394 118, 394 118, 426 118"
                    strokeWidth="1.6"
                  />
                  <rect
                    className="box-soft"
                    x="426"
                    y="98"
                    width="170"
                    height="40"
                    rx="10"
                  />
                  <circle className="node" cx="446" cy="118" r="5" />
                  <text
                    className="t-strong"
                    x="462"
                    y="123"
                    fontSize="13"
                    letterSpacing="1"
                  >
                    PRIVATE
                  </text>
                  <path
                    className="flow"
                    d="M368 118 C 394 118, 394 174, 426 174"
                    strokeWidth="1.6"
                  />
                  <rect
                    className="box-soft"
                    x="426"
                    y="154"
                    width="170"
                    height="40"
                    rx="10"
                  />
                  <circle className="node" cx="446" cy="174" r="5" />
                  <text
                    className="t-strong"
                    x="462"
                    y="179"
                    fontSize="13"
                    letterSpacing="1"
                  >
                    HYBRID
                  </text>
                  <text
                    className="t-muted"
                    x="310"
                    y="222"
                    textAnchor="middle"
                    fontSize="11"
                  >
                    Connect, don&#8217;t replace · Conceptual
                  </text>
                </svg>
              </div>
            </div>
          </div>

          {/* 3-Column Pillars Bar */}
          <div className="mt-8 lg:mt-10 grid grid-cols-1 sm:grid-cols-3 border-y border-black/10 dark:border-white/10">
            {HERO_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.label}
                className={`py-4 sm:py-5 px-3.5 sm:px-6 ${
                  idx < HERO_PILLARS.length - 1
                    ? "border-b sm:border-b-0 sm:border-r border-black/10 dark:border-white/10"
                    : ""
                }`}
              >
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6B7280] dark:text-[#9AA3A6]">
                  {pillar.label}
                </div>
                <div className="mt-1.5 text-[15px] sm:text-[16px] font-semibold text-[#131314] dark:text-[#FFFFFF]">
                  {pillar.text}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 2: ONE INFRASTRUCTURE. MULTIPLE ENVIRONMENTS.
          ============================================================ */}
      <section
        id="environments"
        className="relative border-t border-black/10 dark:border-white/10 scroll-mt-20"
      >
        <div className="editorial-container py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 lg:items-end">
            <div className="lg:col-span-7">
              <h2
                className="text-[28px] sm:text-[38px] lg:text-[44px] font-black uppercase leading-[1.04] tracking-[-0.025em]"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                <span className="block text-[#131314] dark:text-[#FFFFFF]">
                  ONE INFRASTRUCTURE.
                </span>
                <span className="block text-[#E22B35]">
                  MULTIPLE ENVIRONMENTS.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6B7280] dark:text-[#9AA3A6]">
                02 · ENVIRONMENTS
              </span>
              <p className="mt-3 w-full max-w-[520px] text-[14px] sm:text-[15px] leading-[1.55] text-[#4B5563] dark:text-[#C6CCCD]">
                Choose the blockchain environment that aligns with your
                operational requirements.
              </p>
            </div>
          </div>

          <div className="mt-8 lg:mt-10 grid grid-cols-1 lg:grid-cols-3 gap-5">
            {ENVIRONMENTS.map((env) => (
              <div
                key={env.num}
                className={`relative overflow-hidden rounded-[16px] border p-6 sm:p-8 flex flex-col justify-between transition-colors ${
                  env.featured
                    ? "border-[#E22B35]/60 bg-[#F8F9FB] dark:bg-[#0A0A0C]"
                    : "border-black/10 dark:border-white/10 bg-[#F8F9FB] dark:bg-[#0A0A0C] hover:border-[#E22B35]/40"
                }`}
                style={
                  env.featured
                    ? {
                        backgroundImage:
                          "radial-gradient(ellipse 90% 60% at 50% 100%, rgba(226,43,53,0.16) 0%, transparent 75%)",
                      }
                    : undefined
                }
              >
                <div>
                  <div className="flex items-center justify-center py-4 sm:py-6 mb-4">
                    <EnvironmentDiagram kind={env.kind} />
                  </div>

                  <div className="flex items-center justify-between gap-3 mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B7280] dark:text-[#9AA3A6]">
                    <span>ENVIRONMENT</span>
                    <span>{env.num}</span>
                  </div>

                  <h3
                    className="text-[20px] sm:text-[22px] font-bold tracking-[-0.015em] text-[#131314] dark:text-[#FFFFFF]"
                    style={{ fontFamily: DISPLAY_FONT }}
                  >
                    {env.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] sm:text-[14px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6]">
                    {env.description}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#6B7280] dark:text-[#C6CCCD]">
                  {env.tags.map((tag, idx) => (
                    <React.Fragment key={tag}>
                      <span className="rounded-full border border-black/10 dark:border-white/12 bg-white dark:bg-white/[0.04] px-3 py-1">
                        {tag}
                      </span>
                      {idx < env.tags.length - 1 && (
                        <span className="text-[#6B7280] dark:text-white/30">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 3: PRIVATE WHERE NECESSARY. PUBLIC WHERE IT MATTERS.
          ============================================================ */}
      <section
        id="how-it-works"
        className="relative border-t border-black/10 dark:border-white/10 scroll-mt-20"
      >
        <div className="editorial-container py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 lg:items-end">
            <div className="lg:col-span-7">
              <h2
                className="text-[28px] sm:text-[38px] lg:text-[44px] font-black uppercase leading-[1.04] tracking-[-0.025em]"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                <span className="block text-[#131314] dark:text-[#FFFFFF]">
                  PRIVATE WHERE NECESSARY.
                </span>
                <span className="block text-[#E22B35]">
                  PUBLIC WHERE IT MATTERS.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6B7280] dark:text-[#9AA3A6]">
                03 · HOW IT WORKS
              </span>
              <p className="mt-3 w-full max-w-[520px] text-[14px] sm:text-[15px] leading-[1.55] text-[#4B5563] dark:text-[#C6CCCD]">
                Organisations can retain sensitive information within their
                controlled environments while anchoring cryptographic proofs on
                the public blockchain for independent verification.
              </p>
            </div>
          </div>

          <div className="mt-8 lg:mt-10 rounded-[16px] border border-black/10 dark:border-white/10 bg-[#F8F9FB] dark:bg-[#0A0A0C] p-4 sm:p-6">
            <div className="flex items-center justify-between gap-3 px-1 pb-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6B7280] dark:text-[#9AA3A6]">
                CONCEPTUAL HYBRID DEPLOYMENT ARCHITECTURE
              </span>
            </div>

            {/* Desktop Diagram */}
            <svg
              role="img"
              aria-label="Conceptual hybrid deployment architecture: sensitive information stays in a controlled environment while a cryptographic proof is anchored on the public blockchain for independent verification"
              viewBox="0 0 960 356"
              className="iop-svg hidden lg:block"
            >
              <rect
                className="box-soft"
                x="16"
                y="40"
                width="300"
                height="300"
                rx="18"
                strokeDasharray="6 6"
              />
              <text
                className="t-muted"
                x="36"
                y="70"
                fontSize="11"
                letterSpacing="1.6"
              >
                CONTROLLED ENVIRONMENT
              </text>
              <text className="t-strong" x="36" y="96" fontSize="18">
                Private operations
              </text>
              <rect
                className="box"
                x="36"
                y="124"
                width="260"
                height="40"
                rx="10"
              />
              <g transform="translate(50 136)">
                <rect className="lk" x="0" y="6" width="14" height="10" rx="2" />
                <path className="lk" d="M3 6V4a4 4 0 0 1 8 0v2" />
              </g>
              <text
                className="t-strong"
                x="76"
                y="149"
                fontSize="13"
                fontWeight="500"
              >
                Sensitive information
              </text>
              <rect
                className="box"
                x="36"
                y="176"
                width="260"
                height="40"
                rx="10"
              />
              <g transform="translate(50 188)">
                <rect className="lk" x="0" y="6" width="14" height="10" rx="2" />
                <path className="lk" d="M3 6V4a4 4 0 0 1 8 0v2" />
              </g>
              <text
                className="t-strong"
                x="76"
                y="201"
                fontSize="13"
                fontWeight="500"
              >
                Internal business operations
              </text>
              <rect
                className="box"
                x="36"
                y="228"
                width="260"
                height="40"
                rx="10"
              />
              <g transform="translate(50 240)">
                <rect className="lk" x="0" y="6" width="14" height="10" rx="2" />
                <path className="lk" d="M3 6V4a4 4 0 0 1 8 0v2" />
              </g>
              <text
                className="t-strong"
                x="76"
                y="253"
                fontSize="13"
                fontWeight="500"
              >
                Access permissions
              </text>
              <text
                className="t-red"
                x="166"
                y="318"
                textAnchor="middle"
                fontSize="12"
                letterSpacing="1"
              >
                STAYS PRIVATE
              </text>
              <path className="flow" d="M316 190 H392" strokeWidth="2" />
              <rect
                className="box-red"
                x="392"
                y="146"
                width="176"
                height="88"
                rx="14"
              />
              <g transform="translate(470 160)">
                <path
                  d="M10 0l10 4v7c0 6-4.5 10-10 12-5.5-2-10-6-10-12V4z"
                  fill="none"
                  stroke="#E22B35"
                  strokeWidth="1.8"
                />
                <path
                  d="M5.5 10.5l3 3 6-6"
                  fill="none"
                  stroke="#E22B35"
                  strokeWidth="1.8"
                />
              </g>
              <text
                className="t-strong"
                x="480"
                y="200"
                textAnchor="middle"
                fontSize="14"
              >
                Cryptographic proof
              </text>
              <text
                className="t-muted"
                x="480"
                y="220"
                textAnchor="middle"
                fontSize="11"
              >
                anchored on-chain
              </text>
              <path className="flow" d="M568 190 H640" strokeWidth="2" />
              <path className="ln-red" d="M634 184l7 6-7 6" strokeWidth="2" />
              <rect
                className="box"
                x="644"
                y="40"
                width="300"
                height="300"
                rx="18"
              />
              <text
                className="t-muted"
                x="664"
                y="70"
                fontSize="11"
                letterSpacing="1.6"
              >
                PUBLIC BLOCKCHAIN
              </text>
              <text className="t-strong" x="664" y="96" fontSize="18">
                Public verification
              </text>
              <line className="ln" x1="676" y1="128" x2="730" y2="128" strokeWidth="1.2" />
              <line className="ln" x1="676" y1="128" x2="676" y2="178" strokeWidth="1.2" />
              <line className="ln" x1="730" y1="128" x2="784" y2="128" strokeWidth="1.2" />
              <line className="ln" x1="730" y1="128" x2="730" y2="178" strokeWidth="1.2" />
              <line className="ln" x1="784" y1="128" x2="838" y2="128" strokeWidth="1.2" />
              <line className="ln" x1="784" y1="128" x2="784" y2="178" strokeWidth="1.2" />
              <line className="ln" x1="838" y1="128" x2="892" y2="128" strokeWidth="1.2" />
              <line className="ln" x1="838" y1="128" x2="838" y2="178" strokeWidth="1.2" />
              <line className="ln" x1="892" y1="128" x2="892" y2="178" strokeWidth="1.2" />
              <line className="ln" x1="676" y1="178" x2="730" y2="178" strokeWidth="1.2" />
              <line className="ln" x1="676" y1="178" x2="676" y2="228" strokeWidth="1.2" />
              <line className="ln" x1="730" y1="178" x2="784" y2="178" strokeWidth="1.2" />
              <line className="ln" x1="730" y1="178" x2="730" y2="228" strokeWidth="1.2" />
              <line className="ln" x1="784" y1="178" x2="838" y2="178" strokeWidth="1.2" />
              <line className="ln" x1="784" y1="178" x2="784" y2="228" strokeWidth="1.2" />
              <line className="ln" x1="838" y1="178" x2="892" y2="178" strokeWidth="1.2" />
              <line className="ln" x1="838" y1="178" x2="838" y2="228" strokeWidth="1.2" />
              <line className="ln" x1="892" y1="178" x2="892" y2="228" strokeWidth="1.2" />
              <line className="ln" x1="676" y1="228" x2="730" y2="228" strokeWidth="1.2" />
              <line className="ln" x1="730" y1="228" x2="784" y2="228" strokeWidth="1.2" />
              <line className="ln" x1="784" y1="228" x2="838" y2="228" strokeWidth="1.2" />
              <line className="ln" x1="838" y1="228" x2="892" y2="228" strokeWidth="1.2" />
              <circle className="pub" cx="676" cy="128" r="5" />
              <circle className="pub" cx="730" cy="128" r="5" />
              <circle className="pub" cx="784" cy="128" r="5" />
              <circle className="pub" cx="838" cy="128" r="5" />
              <circle className="pub" cx="892" cy="128" r="5" />
              <circle className="pub" cx="676" cy="178" r="5" />
              <circle className="pub" cx="730" cy="178" r="5" />
              <circle className="node" cx="784" cy="178" r="7" />
              <circle className="pub" cx="838" cy="178" r="5" />
              <circle className="pub" cx="892" cy="178" r="5" />
              <circle className="pub" cx="676" cy="228" r="5" />
              <circle className="pub" cx="730" cy="228" r="5" />
              <circle className="pub" cx="784" cy="228" r="5" />
              <circle className="pub" cx="838" cy="228" r="5" />
              <circle className="pub" cx="892" cy="228" r="5" />
              <text
                className="t-red"
                x="794"
                y="318"
                textAnchor="middle"
                fontSize="12"
                letterSpacing="1"
              >
                INDEPENDENTLY VERIFIABLE
              </text>
            </svg>

            {/* Mobile Diagram */}
            <svg
              role="img"
              aria-label="Conceptual hybrid deployment architecture: sensitive information stays in a controlled environment while a cryptographic proof is anchored on the public blockchain for independent verification"
              viewBox="0 0 340 540"
              className="iop-svg lg:hidden"
            >
              <rect
                className="box-soft"
                x="10"
                y="10"
                width="320"
                height="190"
                rx="16"
                strokeDasharray="6 6"
              />
              <text
                className="t-muted"
                x="28"
                y="38"
                fontSize="11"
                letterSpacing="1.6"
              >
                CONTROLLED ENVIRONMENT
              </text>
              <text className="t-strong" x="28" y="62" fontSize="17">
                Private operations
              </text>
              <rect className="box" x="28" y="78" width="284" height="30" rx="8" />
              <text className="t-strong" x="44" y="98" fontSize="12.5" fontWeight="500">
                Sensitive information
              </text>
              <rect className="box" x="28" y="116" width="284" height="30" rx="8" />
              <text className="t-strong" x="44" y="136" fontSize="12.5" fontWeight="500">
                Internal business operations
              </text>
              <rect className="box" x="28" y="154" width="284" height="30" rx="8" />
              <text className="t-strong" x="44" y="174" fontSize="12.5" fontWeight="500">
                Access permissions
              </text>
              <path className="flow" d="M170 200 V236" strokeWidth="2" />
              <rect className="box-red" x="50" y="236" width="240" height="64" rx="14" />
              <text
                className="t-strong"
                x="170"
                y="264"
                textAnchor="middle"
                fontSize="14"
              >
                Cryptographic proof
              </text>
              <text
                className="t-muted"
                x="170"
                y="284"
                textAnchor="middle"
                fontSize="11"
              >
                anchored on-chain
              </text>
              <path className="flow" d="M170 300 V336" strokeWidth="2" />
              <path className="ln-red" d="M164 330l6 7 6-7" strokeWidth="2" />
              <rect className="box" x="10" y="338" width="320" height="200" rx="16" />
              <text
                className="t-muted"
                x="28"
                y="366"
                fontSize="11"
                letterSpacing="1.6"
              >
                PUBLIC BLOCKCHAIN
              </text>
              <text className="t-strong" x="28" y="390" fontSize="17">
                Public verification
              </text>
              <line className="ln" x1="44" y1="420" x2="107" y2="420" strokeWidth="1.2" />
              <line className="ln" x1="44" y1="420" x2="44" y2="468" strokeWidth="1.2" />
              <line className="ln" x1="107" y1="420" x2="170" y2="420" strokeWidth="1.2" />
              <line className="ln" x1="107" y1="420" x2="107" y2="468" strokeWidth="1.2" />
              <line className="ln" x1="170" y1="420" x2="233" y2="420" strokeWidth="1.2" />
              <line className="ln" x1="170" y1="420" x2="170" y2="468" strokeWidth="1.2" />
              <line className="ln" x1="233" y1="420" x2="296" y2="420" strokeWidth="1.2" />
              <line className="ln" x1="233" y1="420" x2="233" y2="468" strokeWidth="1.2" />
              <line className="ln" x1="296" y1="420" x2="296" y2="468" strokeWidth="1.2" />
              <line className="ln" x1="44" y1="468" x2="107" y2="468" strokeWidth="1.2" />
              <line className="ln" x1="107" y1="468" x2="170" y2="468" strokeWidth="1.2" />
              <line className="ln" x1="170" y1="468" x2="233" y2="468" strokeWidth="1.2" />
              <line className="ln" x1="233" y1="468" x2="296" y2="468" strokeWidth="1.2" />
              <circle className="pub" cx="44" cy="420" r="5" />
              <circle className="pub" cx="107" cy="420" r="5" />
              <circle className="pub" cx="170" cy="420" r="5" />
              <circle className="pub" cx="233" cy="420" r="5" />
              <circle className="pub" cx="296" cy="420" r="5" />
              <circle className="pub" cx="44" cy="468" r="5" />
              <circle className="pub" cx="107" cy="468" r="5" />
              <circle className="node" cx="170" cy="468" r="7" />
              <circle className="pub" cx="233" cy="468" r="5" />
              <circle className="pub" cx="296" cy="468" r="5" />
              <text
                className="t-red"
                x="170"
                y="520"
                textAnchor="middle"
                fontSize="12"
                letterSpacing="1"
              >
                INDEPENDENTLY VERIFIABLE
              </text>
            </svg>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {HOW_IT_WORKS_POINTS.map((pt) => {
              const Icon = pt.icon;
              return (
                <div key={pt.title} className="flex items-start gap-4">
                  <span
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[9px] border transition-colors ${
                      pt.featured
                        ? "border-[#E22B35]/55 bg-[#E22B35]/15 text-[#E22B35]"
                        : "border-black/10 bg-black/[0.03] text-[#6B7280] dark:border-white/10 dark:bg-white/[0.03] dark:text-[#9AA3A6]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <div>
                    <h3 className="text-[16px] sm:text-[17px] font-bold text-[#131314] dark:text-[#FFFFFF]">
                      {pt.title}
                    </h3>
                    <p className="mt-1 text-[14px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6]">
                      {pt.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 4: BUILT TO CONNECT, NOT REPLACE. + YOUR DATA. YOUR LOGIC.
          ============================================================ */}
      <section
        id="connect"
        className="relative border-t border-black/10 dark:border-white/10 scroll-mt-20"
      >
        <div className="editorial-container py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 lg:items-end">
            <div className="lg:col-span-7">
              <h2
                className="text-[28px] sm:text-[38px] lg:text-[44px] font-black uppercase leading-[1.04] tracking-[-0.025em]"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                <span className="block text-[#131314] dark:text-[#FFFFFF]">
                  BUILT TO CONNECT,
                </span>
                <span className="block text-[#E22B35]">NOT REPLACE.</span>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6B7280] dark:text-[#9AA3A6]">
                04 · INTEGRATION
              </span>
              <p className="mt-3 w-full max-w-[520px] text-[14px] sm:text-[15px] leading-[1.55] text-[#4B5563] dark:text-[#C6CCCD]">
                MST Blockchain is designed to complement existing infrastructure
                rather than require organisations to rebuild their entire
                technology stack.
              </p>
            </div>
          </div>

          <div className="mt-8 lg:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {INTEGRATION_FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.num}
                  className="rounded-[14px] border border-black/10 dark:border-white/10 bg-[#F8F9FB] dark:bg-[#0A0A0C] p-6 transition-colors hover:border-[#E22B35]/45"
                >
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-[9px] border border-black/10 dark:border-white/10 bg-white dark:bg-white/[0.04] text-[#E22B35]">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="font-mono text-[11px] text-[#6B7280] dark:text-[#9AA3A6]">
                      {feat.num}
                    </span>
                  </div>
                  <h3
                    className="text-[18px] font-bold text-[#131314] dark:text-[#FFFFFF]"
                    style={{ fontFamily: DISPLAY_FONT }}
                  >
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6]">
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Your Data. Your Logic. Your Control. */}
          <div className="mt-14 lg:mt-20 pt-12 border-t border-black/10 dark:border-white/10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 lg:items-end mb-8">
              <div className="lg:col-span-6">
                <h3
                  className="text-[24px] sm:text-[32px] lg:text-[36px] font-black uppercase leading-[1.06] tracking-[-0.025em]"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  <span className="text-[#131314] dark:text-[#FFFFFF]">
                    YOUR DATA. YOUR LOGIC.{" "}
                  </span>
                  <span className="text-[#E22B35]">YOUR CONTROL.</span>
                </h3>
                <p className="mt-3 text-[15px] font-semibold text-[#131314] dark:text-[#FFFFFF]">
                  Keep what is private, private. Make what is trusted,
                  verifiable.
                </p>
              </div>
              <div className="lg:col-span-6">
                <p className="text-[14px] sm:text-[15px] leading-[1.6] text-[#4B5563] dark:text-[#C6CCCD]">
                  Enterprise adoption does not require moving every application
                  or business record on-chain. Organisations decide what remains
                  within their existing infrastructure and what requires
                  blockchain-backed execution or verification.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* Off-Chain */}
              <div className="rounded-[16px] border border-black/10 dark:border-white/10 bg-[#F8F9FB] dark:bg-[#0A0A0C] p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-black/10 dark:border-white/10 bg-white dark:bg-white/[0.04] text-[#6B7280] dark:text-[#C6CCCD]">
                    <Lock className="w-4 h-4" />
                  </span>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7280] dark:text-[#9AA3A6]">
                    OFF-CHAIN · YOUR INFRASTRUCTURE
                  </span>
                </div>
                <ul className="space-y-3">
                  {OFF_CHAIN_ITEMS.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-[14px] text-[#131314] dark:text-[#E5E7EB]"
                    >
                      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-black/5 dark:bg-white/10 text-[#6B7280] dark:text-[#9AA3A6]">
                        <Check className="w-3 h-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* On-Chain */}
              <div className="rounded-[16px] border border-[#E22B35]/45 bg-[#E22B35]/[0.04] dark:bg-[#0F0A0B] p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-[#E22B35]/50 bg-[#E22B35]/15 text-[#E22B35]">
                    <ShieldCheck className="w-4 h-4" />
                  </span>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E22B35]">
                    ON-CHAIN · MST BLOCKCHAIN
                  </span>
                </div>
                <ul className="space-y-3">
                  {ON_CHAIN_ITEMS.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-[14px] text-[#131314] dark:text-[#FFFFFF]"
                    >
                      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E22B35]/20 text-[#E22B35]">
                        <Check className="w-3 h-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 5: INTEROPERABILITY ACROSS INDUSTRIES.
          ============================================================ */}
      <section
        id="industries"
        className="relative border-t border-black/10 dark:border-white/10 scroll-mt-20"
      >
        <div className="editorial-container py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 lg:items-end">
            <div className="lg:col-span-7">
              <h2
                className="text-[28px] sm:text-[38px] lg:text-[44px] font-black uppercase leading-[1.04] tracking-[-0.025em]"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                <span className="block text-[#131314] dark:text-[#FFFFFF]">
                  INTEROPERABILITY
                </span>
                <span className="block text-[#E22B35]">
                  ACROSS INDUSTRIES.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6B7280] dark:text-[#9AA3A6]">
                05 · INDUSTRIES
              </span>
              <p className="mt-3 w-full max-w-[520px] text-[14px] sm:text-[15px] leading-[1.55] text-[#4B5563] dark:text-[#C6CCCD]">
                One interoperable infrastructure, applied across the sectors that
                need verifiable records and connected systems.
              </p>
            </div>
          </div>

          <div className="mt-8 lg:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {INDUSTRY_APPLICATIONS.map((ind) => {
              const Icon = ind.icon;
              return (
                <div
                  key={ind.num}
                  className="rounded-[14px] border border-black/10 dark:border-white/10 bg-[#F8F9FB] dark:bg-[#0A0A0C] p-6 flex flex-col justify-between transition-colors hover:border-[#E22B35]/45"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-6">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-[9px] border border-black/10 dark:border-white/10 bg-white dark:bg-white/[0.04] text-[#E22B35]">
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="font-mono text-[11px] text-[#6B7280] dark:text-[#9AA3A6]">
                        {ind.num}
                      </span>
                    </div>
                    <h3
                      className="text-[18px] font-bold text-[#131314] dark:text-[#FFFFFF]"
                      style={{ fontFamily: DISPLAY_FONT }}
                    >
                      {ind.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6]">
                      {ind.description}
                    </p>
                  </div>

                  {ind.href && (
                    <div className="mt-6 pt-4 border-t border-black/10 dark:border-white/10">
                      
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 6: FROM INTEGRATION TO PRODUCTION.
          ============================================================ */}
      <section
        id="journey"
        className="relative border-t border-black/10 dark:border-white/10 scroll-mt-20"
      >
        <div className="editorial-container py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 lg:items-end">
            <div className="lg:col-span-7">
              <h2
                className="text-[28px] sm:text-[38px] lg:text-[44px] font-black uppercase leading-[1.04] tracking-[-0.025em]"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                <span className="block text-[#131314] dark:text-[#FFFFFF]">
                  FROM INTEGRATION
                </span>
                <span className="block text-[#E22B35]">TO PRODUCTION.</span>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6B7280] dark:text-[#9AA3A6]">
                06 · JOURNEY
              </span>
              <p className="mt-3 w-full max-w-[520px] text-[14px] sm:text-[15px] leading-[1.55] text-[#4B5563] dark:text-[#C6CCCD]">
                A clear path from understanding your current systems to scaling
                blockchain across the organisation.
              </p>
            </div>
          </div>

          <ol className="iop-steps mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-5 gap-2 lg:gap-6">
            {JOURNEY_STEPS.map((step) => (
              <li
                key={step.num}
                className="relative flex lg:flex-col gap-5 lg:gap-0 pb-8 lg:pb-0"
              >
                <span
                  className={`relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] font-mono text-[12px] font-semibold border ${
                    step.active
                      ? "border-[#E22B35] bg-[#E22B35] text-white"
                      : "border-black/15 dark:border-white/15 bg-[#FFFFFF] dark:bg-[#0A0A0C] text-[#6B7280] dark:text-[#9AA3A6]"
                  }`}
                >
                  {step.num}
                </span>
                <div className="lg:mt-5">
                  <h3 className="text-[18px] font-bold text-[#131314] dark:text-[#FFFFFF]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6]">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============================================================
          SECTION 7: CLOSING CTA
          ============================================================ */}
      <ReadyToBuildSection
        headingTop="Your infrastructure. Your rules."
        headingBottom="One connected ecosystem."
        description="Build blockchain solutions around your requirements, not the limitations of a single network."
        primaryCta={{
          label: "Connect with Our Team",
          href: "/contact",
        }}
        secondaryCta={{
          label: "Developer Documentation",
          href: "https://docs.mstchain.com/",
        }}
        ariaLabel="Your infrastructure. Your rules."
      />
    </main>
  );
}
