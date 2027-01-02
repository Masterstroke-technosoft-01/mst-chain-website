"use client";
import { SectionReveal } from "@/components/motion/SectionReveal";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart3,
  Briefcase,
  Building2,
  Code2,
  Coins,
  FileCheck2,
  Globe,
  GraduationCap,
  Handshake,
  KeyRound,
  Landmark,
  Megaphone,
  Mic,
  Rocket,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { BrandButton } from "@/components/ui/Button";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { useTheme } from "@/components/theme/ThemeProvider";
import { DATA } from "./geoData";

const DISPLAY_FONT =
  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif';

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- used by a section that is commented out for now
const IMPACT_METRICS = [
  { value: "1,000+", label: "Students Reached" },
  { value: "1,000+", label: "Community Members" },
  { value: "20+", label: "Workshops & Meetups" },
  { value: "15+", label: "Colleges Activated" },
  { value: "500+", label: "Developers Onboarded" },
  { value: "10+", label: "Ecosystem Projects" },
  { value: "10+", label: "Hackathons & Events" },
  { value: "50K+", label: "Digital Ecosystem Reach" },
];

type PathId = "campus" | "city" | "industry";

interface PathDetail {
  id: PathId;
  tabLabel: string;
  badge: string;
  roleTitle: string;
  rewardNote: string;
  summary: string;
  responsibilities: {
    title: string;
    icon: React.ComponentType<{ className?: string }>;
    bullets: string[];
  }[];
  kpis: {
    group: string;
    icon: React.ComponentType<{ className?: string }>;
    rows: { metric: string; target: string }[];
  }[];
}

const AMBASSADOR_PATHS: PathDetail[] = [
  {
    id: "campus",
    tabLabel: "Campus",
    badge: "CAMPUS",
    roleTitle: "Campus Lead",
    rewardNote: "Performance-based execution rewards",
    summary:
      "Campus Ambassadors are the official MST leads inside universities. They are responsible for growing student communities, leading clubs, conducting events, onboarding developers, and creating strong campus level adoption.",
    responsibilities: [
      {
        title: "Lead the MST Blockchain Club",
        icon: Landmark,
        bullets: [
          "Build and manage the official MST club structure",
          "Create leadership teams for tech, design & operations",
          "Build a long-term Web3 culture inside campus",
        ],
      },
      {
        title: "Conduct Events & Activities",
        icon: Zap,
        bullets: [
          "Organize workshops, seminars & knowledge sessions",
          "Run hackathons and hands-on builder activities",
          "Execute both technical & community events consistently",
        ],
      },
      {
        title: "Grow the Developer Ecosystem",
        icon: Code2,
        bullets: [
          "Help students ideate and build projects on MST",
          "Identify and onboard strong student builders",
          "Drive a deployment-first innovation culture on campus",
        ],
      },
      {
        title: "Create Content & Promotion",
        icon: Megaphone,
        bullets: [
          "Produce reels, photos & event documentation",
          "Actively promote MST ecosystem across social platforms",
          "Build brand visibility and recall within the campus",
        ],
      },
      {
        title: "Expand MST Presence",
        icon: Handshake,
        bullets: [
          "Connect student communities with MST ecosystem",
          "Generate ecosystem growth opportunities",
          "Support faculty partnerships and college initiatives",
        ],
      },
      {
        title: "Reporting & Accountability",
        icon: BarChart3,
        bullets: [
          "Track and document all activities, events, and outcomes",
          "Submit structured monthly ecosystem reports to MST",
          "Maintain transparency across all club operations",
        ],
      },
    ],
    kpis: [
      {
        group: "Event Execution",
        icon: Zap,
        rows: [
          { metric: "Campus Events / Activities", target: "2–4 / month" },
          { metric: "Workshop or Technical Session", target: "1 / month" },
          { metric: "Mini Hackathon / Builder Activity", target: "1 / month" },
        ],
      },
      {
        group: "Community Growth",
        icon: Users,
        rows: [
          { metric: "Student Reach", target: "100+ / month" },
          { metric: "Active Community Members", target: "20+ active" },
          { metric: "Developer Teams Identified", target: "3+ teams" },
        ],
      },
      {
        group: "Content & Visibility",
        icon: Megaphone,
        rows: [
          { metric: "Social Media Content Pieces", target: "8–10 / month" },
          { metric: "Event Coverage Posts", target: "4+ / month" },
          { metric: "Monthly Ecosystem Report", target: "1 / month" },
        ],
      },
    ],
  },
  {
    id: "city",
    tabLabel: "City / Regional",
    badge: "CITY / REGIONAL",
    roleTitle: "Regional Lead",
    rewardNote: "Performance-based execution rewards",
    summary:
      "City & Regional Leads coordinate developer meetups, cross college initiatives, and local Web3 builder hubs across metropolitan chapters to scale MST Blockchain adoption regionally.",
    responsibilities: [
      {
        title: "Build Regional Developer Hubs",
        icon: Building2,
        bullets: [
          "Coordinate multi-campus & city-wide MST builder chapters",
          "Mentor campus leads and local community organizers",
          "Maintain active regional developer channels",
        ],
      },
      {
        title: "Host City Meetups & Demo Days",
        icon: Zap,
        bullets: [
          "Run monthly technical meetups and founder roundtables",
          "Coordinate regional hackathon qualifiers & demo nights",
          "Drive consistent attendance from local engineers",
        ],
      },
      {
        title: "Onboard Local Builder Teams",
        icon: Code2,
        bullets: [
          "Connect startups and indie devs to MST grants",
          "Support teams deploying dApps to Testnet & Mainnet",
          "Track shipped regional ecosystem projects",
        ],
      },
      {
        title: "Regional Media & Coverage",
        icon: Megaphone,
        bullets: [
          "Document city meetups, panels, and builder showcases",
          "Amplify regional wins across MST social channels",
          "Grow regional developer mindshare",
        ],
      },
      {
        title: "Local Ecosystem Partnerships",
        icon: Handshake,
        bullets: [
          "Partner with local co-working spaces & incubators",
          "Collaborate with regional Web3 developer collectives",
          "Unlock institutional & startup introductions",
        ],
      },
      {
        title: "Monthly Chapter Reporting",
        icon: BarChart3,
        bullets: [
          "Consolidate regional attendance and builder metrics",
          "Submit structured monthly chapter scorecards",
          "Coordinate quarterly roadmaps with MST core team",
        ],
      },
    ],
    kpis: [
      {
        group: "Event Execution",
        icon: Zap,
        rows: [
          { metric: "City Meetups / Roundtables", target: "1–2 / month" },
          { metric: "Regional Builder Workshop", target: "1 / month" },
          { metric: "Cross-Campus Syncs", target: "2 / month" },
        ],
      },
      {
        group: "Community Growth",
        icon: Users,
        rows: [
          { metric: "Regional Developer Reach", target: "150+ / month" },
          { metric: "Active Regional Builders", target: "30+ active" },
          { metric: "Grant / Project Pipelines", target: "4+ teams" },
        ],
      },
      {
        group: "Content & Visibility",
        icon: Megaphone,
        rows: [
          { metric: "Regional Spotlight Posts", target: "6–8 / month" },
          { metric: "Meetup Recap Threads", target: "2+ / month" },
          { metric: "Monthly Chapter Report", target: "1 / month" },
        ],
      },
    ],
  },
  {
    id: "industry",
    tabLabel: "Industry & Web3",
    badge: "INDUSTRY & WEB3",
    roleTitle: "Ecosystem Operator",
    rewardNote: "Performance-based execution rewards",
    summary:
      "Industry & Web3 Leads bridge enterprise teams, protocols, creators, and experienced Web3 operators with MST Blockchain infrastructure, grants, and real world use cases.",
    responsibilities: [
      {
        title: "Bridge Web3 & Industry Teams",
        icon: Globe,
        bullets: [
          "Introduce protocols, founders, and enterprise builders to MST",
          "Identify RWA, payments, and identity integration fits",
          "Facilitate warm technical discovery calls",
        ],
      },
      {
        title: "Technical Showcases & Panels",
        icon: Mic,
        bullets: [
          "Represent MST on industry spaces, panels, and podcasts",
          "Co host ecosystem AMAs and architecture deep dives",
          "Educate founders on PoSA, WASMify, and SARAL",
        ],
      },
      {
        title: "Drive Production Deployments",
        icon: Code2,
        bullets: [
          "Guide partner dev teams toward MST grants & SDKs",
          "Coordinate feedback between builders and core engineers",
          "Accelerate Mainnet launch readiness",
        ],
      },
      {
        title: "Thought Leadership Content",
        icon: Megaphone,
        bullets: [
          "Publish technical threads, case studies, and breakdowns",
          "Highlight ecosystem launches and grant milestones",
          "Build credibility across global Web3 communities",
        ],
      },
      {
        title: "Strategic Co-Marketing",
        icon: Handshake,
        bullets: [
          "Arrange joint campaigns with Web3 tooling & infra partners",
          "Support conference side events and founder mixers",
          "Expand MST's institutional and partner footprint",
        ],
      },
      {
        title: "Pipeline & Impact Tracking",
        icon: BarChart3,
        bullets: [
          "Maintain transparent partner and deployment pipelines",
          "Deliver monthly ecosystem impact summaries",
          "Align quarterly targets with MST leadership",
        ],
      },
    ],
    kpis: [
      {
        group: "Ecosystem Execution",
        icon: Zap,
        rows: [
          { metric: "Partner / Founder Intros", target: "4+ / month" },
          { metric: "AMAs, Panels or Spaces", target: "2 / month" },
          { metric: "Builder Onboarding Calls", target: "3+ / month" },
        ],
      },
      {
        group: "Ecosystem Growth",
        icon: Users,
        rows: [
          { metric: "Qualified Teams Pipeline", target: "5+ teams" },
          { metric: "Grant / Mainnet Referrals", target: "2+ / month" },
          { metric: "Partner Collaborations", target: "1–2 / month" },
        ],
      },
      {
        group: "Content & Visibility",
        icon: Megaphone,
        rows: [
          { metric: "Deep-Dive Threads / Articles", target: "4–6 / month" },
          { metric: "Ecosystem Spotlight Posts", target: "4+ / month" },
          { metric: "Monthly Impact Report", target: "1 / month" },
        ],
      },
    ],
  },
];

const EVALUATION_FRAMEWORK = [
  {
    index: "01",
    title: "Conduct Monthly Events & Workshops",
    description: "Min. 2 technical sessions + 1 workshop per month",
  },
  {
    index: "02",
    title: "Run Hackathons & Builder Activities",
    description: "Quarterly hackathon + monthly mini-build sessions",
  },
  {
    index: "03",
    title: "Onboard Developers onto MST",
    description: "Identify & onboard 3+ builder teams per month",
  },
  {
    index: "04",
    title: "Grow Active Club Membership",
    description: "Maintain 20+ active members, 100+ student reach/month",
  },
  {
    index: "05",
    title: "Produce Social Media Content",
    description: "8–10 posts/month: reels, event coverage & MST promotion",
  },
  {
    index: "06",
    title: "Submit Monthly Ecosystem Reports",
    description: "Structured report covering events, metrics & outcomes",
  },
  {
    index: "07",
    title: "Drive MST Project Deployments",
    description: "Help student teams ideate & deploy projects on MST",
  },
  {
    index: "08",
    title: "Represent MST at Campus & External Events",
    description: "Booths, fests, inter college collabs & institutional outreach",
  },
];

const MANIFESTO_TAGS = [
  "Real Execution",
  "On-Chain Credentials",
  "Verified Impact",
  "Ecosystem Operators",
  "Builder Network",
  "Web3 Native",
];

const CAREER_PERKS = [
  {
    title: "Performance-Based Pay",
    description:
      "Monthly compensation for high performing ambassadors based on real execution and ecosystem impact.",
    icon: Coins,
  },
  {
    title: "On-Chain Certificate",
    description:
      "Blockchain verified proof of contribution and leadership immutable, verifiable, and stored on MST infrastructure.",
    icon: FileCheck2,
  },
  {
    title: "Work With MST Core Team",
    description:
      "Collaborate directly with founders, ecosystem operators and core contributors. Real mentorship, not theory.",
    icon: Rocket,
  },
  {
    title: "Real Web3 Exposure",
    description:
      "Participate in conferences, hackathons, and ecosystem initiatives. Build your presence in the global Web3 world.",
    icon: Globe,
  },
  {
    title: "Developer Ecosystem Access",
    description:
      "Direct access to builders, hackathons, MST communities, and the full developer infrastructure.",
    icon: Code2,
  },
];

const EXCLUSIVE_PERKS = [
  {
    title: "Career & Internship Access",
    description:
      "Top performers may receive contributor roles, internship opportunities, or direct career pathways within MST and partner organizations.",
    icon: Briefcase,
  },
  {
    title: "Recognition & Ecosystem Visibility",
    description:
      "Top ambassadors are featured across MST ecosystem channels, events, and public spotlights for maximum visibility.",
    icon: Award,
  },
  {
    title: "All-Team Member Access",
    description:
      "Exclusive access to MST internal channels, early stage product discussions, and behind the scenes ecosystem operations.",
    icon: KeyRound,
  },
  {
    title: "Conference & Event Sponsorship",
    description:
      "Quarterly opportunity for sponsored representation at major Web3 conferences, summits, and industry events globally.",
    icon: Mic,
  },
  {
    title: "Founder Network Access",
    description:
      "Direct introductions to Web3 founders, investors, and ecosystem operators within MST's extended network.",
    icon: Zap,
  },
  {
    title: "Strategic Ecosystem Roles",
    description:
      "Annual top performers unlock leadership positions, core contributor access, and strategic roles within the MST ecosystem.",
    icon: Sparkles,
  },
];

const GRID_COLS = 36;
const GRID_ROWS = 18;

interface BoxCell {
  id: number;
  isMosaic: boolean;
  bgClass: string;
}

function buildMosaicBoxes(): BoxCell[] {
  const cells: BoxCell[] = [];
  let id = 0;

  for (let row = 0; row < GRID_ROWS; row++) {
    for (let col = 0; col < GRID_COLS; col++) {
      const seed = Math.sin(col * 127.1 + row * 311.7) * 43758.5453;
      const rand = seed - Math.floor(seed);

      const xProgress = Math.max(
        0,
        (col / Math.max(1, GRID_COLS - 1) - 0.04) / 0.96
      );
      const density = Math.pow(xProgress, 1.2) * 0.92;
      const isMosaic = rand <= density;

      const toneSeed = Math.sin(col * 269.5 + row * 183.3) * 19432.1234;
      const tone = toneSeed - Math.floor(toneSeed);

      let bgClass = "";
      if (isMosaic) {
        if (tone < 0.2) {
          bgClass = "bg-white/55";
        } else if (tone < 0.46) {
          bgClass = "bg-white/42";
        } else if (tone < 0.68) {
          bgClass = "bg-white/30";
        } else if (tone < 0.86) {
          bgClass = "bg-white/22";
        } else {
          bgClass = "bg-white/14";
        }
      }

      cells.push({ id: id++, isMosaic, bgClass });
    }
  }

  return cells;
}

const MOSAIC_BOXES = buildMosaicBoxes();
const ACTIVE_BOX_COUNT = MOSAIC_BOXES.filter((b) => b.isMosaic).length;

function AmbassadorCtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const boxRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [inView, setInView] = useState(false);

  const physicsRef = useRef({
    mouseX: 0,
    mouseY: 0,
    isHovering: false,
    tx: new Float32Array(ACTIVE_BOX_COUNT),
    ty: new Float32Array(ACTIVE_BOX_COUNT),
    glow: new Float32Array(ACTIVE_BOX_COUNT),
  });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let rafId = 0;
    const repelRadius = 170;
    const maxPush = 48;

    const tick = () => {
      const card = cardRef.current;
      const p = physicsRef.current;

      if (card) {
        const cardRect = card.getBoundingClientRect();

        for (let i = 0; i < ACTIVE_BOX_COUNT; i++) {
          const el = boxRefs.current[i];
          if (!el) continue;

          let targetX = 0;
          let targetY = 0;
          let targetGlow = 0;

          if (p.isHovering) {
            const rect = el.getBoundingClientRect();
            const restCx =
              rect.left - cardRect.left + rect.width * 0.5 - p.tx[i];
            const restCy =
              rect.top - cardRect.top + rect.height * 0.5 - p.ty[i];

            const dx = restCx - p.mouseX;
            const dy = restCy - p.mouseY;
            const dist = Math.hypot(dx, dy);

            if (dist < repelRadius) {
              const strength = Math.pow(1 - dist / repelRadius, 1.35);
              const dirX = dist > 0.5 ? dx / dist : 1;
              const dirY = dist > 0.5 ? dy / dist : 0;
              targetX = dirX * strength * maxPush;
              targetY = dirY * strength * maxPush;
              targetGlow = strength;
            }
          }

          p.tx[i] += (targetX - p.tx[i]) * 0.34;
          p.ty[i] += (targetY - p.ty[i]) * 0.34;
          p.glow[i] += (targetGlow - p.glow[i]) * 0.34;

          if (
            Math.abs(p.tx[i]) < 0.05 &&
            Math.abs(p.ty[i]) < 0.05 &&
            p.glow[i] < 0.02 &&
            !p.isHovering
          ) {
            p.tx[i] = 0;
            p.ty[i] = 0;
            p.glow[i] = 0;
          }

          el.style.transform = `translate3d(${p.tx[i].toFixed(2)}px, ${p.ty[i].toFixed(2)}px, 0)`;

          if (p.glow[i] > 0.02) {
            const g = p.glow[i];
            el.style.filter = `brightness(${(1 + g * 1.6).toFixed(2)})`;
            el.style.backgroundColor = `rgba(255, 255, 255, ${(0.45 + g * 0.55).toFixed(2)})`;
          } else {
            el.style.filter = "";
            el.style.backgroundColor = "";
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    physicsRef.current.mouseX = e.clientX - rect.left;
    physicsRef.current.mouseY = e.clientY - rect.top;
    physicsRef.current.isHovering = true;
  };

  const handleMouseLeave = () => {
    physicsRef.current.isHovering = false;
  };

  let activeIdx = 0;

  return (
    <section
      ref={sectionRef}
      aria-label="Become an MST Ambassador"
      className="relative z-[35] w-full bg-[#EFEFEE] dark:bg-[#000000] pt-10 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20 overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none dark:hidden absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 72% 70% at 50% 50%, rgba(226, 43, 53, 0.09) 0%, rgba(15, 23, 42, 0.03) 45%, transparent 78%)",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-micro-dots opacity-85 dark:opacity-35"
        style={{
          maskImage:
            "radial-gradient(ellipse 82% 88% at 50% 50%, black 42%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 82% 88% at 50% 50%, black 42%, transparent 100%)",
        }}
      />

      <div className="editorial-container relative z-10">
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className={`relative overflow-hidden rounded-[20px] border border-white/10 px-5 py-9 sm:px-12 sm:py-14 lg:px-16 lg:py-16 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
          style={{
            background:
              "linear-gradient(105deg, #A3141C 0%, #C81E28 42%, #E22B35 100%)",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 60% 85% at 12% 30%, rgba(105, 8, 14, 0.34) 0%, transparent 70%)",
            }}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-y-0 right-0 w-[68%] sm:w-[58%] lg:w-[54%] grid opacity-50 sm:opacity-80 lg:opacity-100"
            style={{
              gridTemplateColumns: `repeat(${GRID_COLS}, minmax(0, 1fr))`,
              gridTemplateRows: `repeat(${GRID_ROWS}, minmax(0, 1fr))`,
            }}
          >
            {MOSAIC_BOXES.map((cell) => {
              if (!cell.isMosaic) {
                return <div key={cell.id} />;
              }
              const refIndex = activeIdx++;
              return (
                <div
                  key={cell.id}
                  ref={(el) => {
                    boxRefs.current[refIndex] = el;
                  }}
                  className={`w-full h-full will-change-transform ${cell.bgClass}`}
                />
              );
            })}
          </div>

          <div className="relative z-10 w-full max-w-[600px]">
            <h2
              className="text-[28px] sm:text-[42px] lg:text-[48px] leading-[1.06] tracking-[-0.02em] text-[#FFFFFF]"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              <span className="block font-black">
                Don&apos;t Just Represent Web3.
              </span>
              <span className="block font-normal text-[#FFFFFF]/95">
                Build the Future of It.
              </span>
            </h2>

            <p className="mt-3 sm:mt-4 max-w-[500px] text-[13.5px] sm:text-[15px] leading-[1.55] text-[#FFFFFF]/85">
              Join MST Blockchain and help scale the next generation of
              decentralized infrastructure, developer ecosystems, and real-world
              blockchain adoption.
            </p>

            <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5">
              <BrandButton
                href="https://mstblockchain.com/portal"
                external
                tone="light"
                size="default"
                className="w-full max-w-[280px] sm:w-auto sm:max-w-none"
              >
                Become an Ambassador
              </BrandButton>
              <BrandButton
                href="https://mstblockchain.com/ambassador/#"
                external
                tone="dark"
                size="default"
                className="w-full max-w-[280px] sm:w-auto sm:max-w-none"
              >
                Join Community
              </BrandButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}




type TrackKey = "campus" | "regional" | "country";

interface RoleInfo {
  label: string;
  name: string;
  icon: string;
  scope: string;
  summary: string;
  benchmarks: [string, string][];
}

const ROLE_CONFIG: Record<TrackKey, RoleInfo> = {
  campus: {
    label: "Campus",
    name: "Campus Ambassador",
    icon: "▤",
    scope: "College and university",
    summary:
      "Lead the official MST Blockchain Club at your institution. Bring students together to learn blockchain, build on MST and connect with the wider developer community.",
    benchmarks: [
      ["Masterstroke Academy registrations", "75–150"],
      ["Academy course enrollments", "15–35"],
      ["Startup Builder registrations", "50–100"],
      ["Active builders onboarded", "25–50"],
      ["Qualified teams for grant consideration", "3–8"],
      ["Projects / products built", "5–10"],
      ["New project deployments", "3–6"],
      ["Verified product activations", "50–150"],
      ["Organic on-chain transactions", "2,000–10,000"],
      ["Relevant audience reach", "2,500–7,500"],
      ["Qualified website visits", "500–1,500"],
      ["Original blogs & tutorials", "6–10"],
      ["Videos, reels & product demos", "12–20"],
      ["Social media posts", "25–40"],
      ["Meaningful engagements", "150–500"],
      ["Events, workshops & AMAs", "3–5"],
      ["Relevant event participants", "150–350"],
      ["Qualified college / institutional leads", "5–10"],
      ["College / community activations", "1–3"],
      ["Strategic ecosystem leads", "2–5"],
    ],
  },
  regional: {
    label: "Regional",
    name: "Regional Ambassador",
    icon: "◉",
    scope: "City, state or region",
    summary:
      "Represent MST in your city or region. Connect developers, colleges, startups and communities, run local initiatives and expand the network of people building on MST.",
    benchmarks: [
      ["Masterstroke Academy registrations", "300–600"],
      ["Academy course enrollments", "60–150"],
      ["Startup Builder registrations", "200–400"],
      ["Active builders onboarded", "100–200"],
      ["Qualified teams for grant consideration", "10–25"],
      ["Projects / products built", "20–40"],
      ["New project deployments", "10–25"],
      ["Verified product activations", "250–500"],
      ["Organic on-chain transactions", "20,000–75,000"],
      ["Relevant audience reach", "15,000–40,000"],
      ["Qualified website visits", "3,000–8,000"],
      ["Original blogs & tutorials", "10–16"],
      ["Videos, reels & product demos", "20–35"],
      ["Social media posts", "40–75"],
      ["Meaningful engagements", "750–2,000"],
      ["Events, workshops & AMAs", "6–10"],
      ["Relevant event participants", "500–1,200"],
      ["Qualified college / institutional leads", "20–40"],
      ["College / community activations", "5–10"],
      ["Strategic ecosystem leads", "10–20"],
    ],
  },
  country: {
    label: "Country",
    name: "Country Ambassador",
    icon: "◎",
    scope: "National representation",
    summary:
      "Represent MST in your country. Develop local partnerships, coordinate regional ambassadors and introduce MST to new developer communities, institutions and businesses.",
    benchmarks: [
      ["Masterstroke Academy registrations", "1,000–2,500"],
      ["Academy course enrollments", "200–500"],
      ["Startup Builder registrations", "750–1,500"],
      ["Active builders onboarded", "350–750"],
      ["Qualified teams for grant consideration", "30–75"],
      ["Projects / products built", "60–120"],
      ["New project deployments", "30–80"],
      ["Verified product activations", "1,000–2,500"],
      ["Organic on-chain transactions", "100,000–500,000"],
      ["Relevant audience reach", "75,000–200,000"],
      ["Qualified website visits", "15,000–40,000"],
      ["Original blogs & tutorials", "16–25"],
      ["Videos, reels & product demos", "35–60"],
      ["Social media posts", "75–120"],
      ["Meaningful engagements", "3,000–10,000"],
      ["Events, workshops & AMAs", "10–20"],
      ["Relevant event participants", "2,000–5,000"],
      ["Qualified college / institutional leads", "60–120"],
      ["College / community activations", "15–30"],
      ["Strategic ecosystem leads", "30–60"],
    ],
  },
};

const TRACK_KEYS: TrackKey[] = ["campus", "regional", "country"];

const CITIES: Record<string, Record<string, string[]>> = {
  IN: {
    "IN-MH": ["Pune", "Mumbai", "Nagpur", "Nashik", "Thane", "Aurangabad"],
    "IN-KA": ["Bengaluru", "Mysuru", "Mangaluru", "Hubballi"],
    "IN-DL": ["New Delhi", "Delhi"],
    "IN-TN": ["Chennai", "Coimbatore", "Madurai"],
    "IN-GJ": ["Ahmedabad", "Surat", "Vadodara"],
    "IN-KL": ["Kochi", "Thiruvananthapuram", "Kollam", "Kozhikode"],
    "IN-TS": ["Hyderabad", "Warangal"],
    "IN-TG": ["Hyderabad", "Warangal"],
    "IN-UP": ["Lucknow", "Noida", "Kanpur", "Varanasi"],
    "IN-WB": ["Kolkata", "Durgapur"],
    "IN-RJ": ["Jaipur", "Jodhpur", "Udaipur"],
    "IN-CG": ["Raipur", "Bilaspur"],
  },
  AE: {
    "AE-DU": ["Dubai"],
    "AE-AZ": ["Abu Dhabi", "Al Ain"],
    "AE-SH": ["Sharjah"],
  },
  US: {
    "US-CA": ["San Francisco", "Los Angeles", "San Diego", "San Jose"],
    "US-NY": ["New York", "Buffalo"],
    "US-TX": ["Austin", "Houston", "Dallas"],
    "US-WA": ["Seattle"],
  },
  GB: {
    "GB-ENG": ["London", "Manchester", "Birmingham"],
    "GB-SCT": ["Edinburgh", "Glasgow"],
  },
  SG: { "": ["Singapore"] },
  ZA: { "ZA-GP": ["Johannesburg", "Pretoria"], "ZA-WC": ["Cape Town"] },
};

const STEPS_BY_ROLE: Record<TrackKey, string[]> = {
  campus: [
    "Select track",
    "College info",
    "Your details",
    "Deliverables",
    "Review & submit",
  ],
  regional: [
    "Select track",
    "Region details",
    "Your profile",
    "Experience & plan",
    "Review & submit",
  ],
  country: [
    "Select track",
    "Country details",
    "Your profile",
    "National strategy",
    "Review & submit",
  ],
};

const CHOICES = {
  occupation: [
    "Student",
    "Developer / engineer",
    "Working professional",
    "Founder / entrepreneur",
    "Community leader",
    "Educator / researcher",
    "Independent contributor",
    "Other",
  ],
  hours: [
    "Under 5 hours",
    "5–10 hours",
    "11–15 hours",
    "16–20 hours",
    "20+ hours",
  ],
  reach: [
    "No existing community",
    "1–20",
    "21–50",
    "51–100",
    "101–250",
    "251–500",
    "501–1,000",
    "1,000+",
  ],
  members: ["Under 20", "20–50", "51–100", "101–250", "250+"],
  types: [
    "University",
    "Engineering college",
    "Autonomous institution",
    "Affiliated college",
    "Polytechnic",
    "Research institute",
    "Other",
  ],
  year: [
    "1st year",
    "2nd year",
    "3rd year",
    "4th year",
    "5th year or later",
    "Postgraduate",
    "PhD",
  ],
  trackScope: [
    "City",
    "District",
    "Metropolitan area",
    "State / province",
    "Multi-city region",
  ],
};

const INITIATIVES: [string, string, string][] = [
  ["mbc", "MST Blockchain Club (MBC)", "Mandatory: official university club"],
  [
    "coe",
    "Blockchain CoE Labs & Research Center",
    "Advanced R&D and startup innovation",
  ],
  [
    "private",
    "Private Institutional Blockchain",
    "Secure internal operations and governance",
  ],
  ["cert", "On-Chain Certification System", "Verifiable academic records"],
  [
    "docs",
    "Blockchain Document Digitalization",
    "Digital records and smart student IDs",
  ],
];

const EXTRAS: Record<TrackKey, string[]> = {
  campus: [
    "Technical sessions",
    "Builder activities",
    "Workshops",
    "Community activities",
    "Social media content",
    "Developer onboarding",
    "Ecosystem reporting",
    "Hackathon",
  ],
  regional: [
    "Technical workshops",
    "Developer meetups",
    "Mini-buildathons",
    "Cross-college collaboration",
    "Institutional outreach",
    "Community onboarding",
    "Content creation",
    "Project deployment support",
    "Monthly reporting",
  ],
  country: [
    "National workshops and events",
    "Regional ambassador coordination",
    "University partnerships",
    "Enterprise ecosystem partnerships",
    "Developer onboarding",
    "Builder programs",
    "International promotion",
    "Consolidated country reporting",
  ],
};

const TITLES: Record<number, Record<TrackKey, string>> = {
  2: {
    campus: "University / college information",
    regional: "Your regional coverage",
    country: "National representation",
  },
  3: {
    campus: "Your role & details",
    regional: "Your professional profile",
    country: "Your professional profile",
  },
  4: {
    campus: "Club deliverables & commitments",
    regional: "Experience & regional plan",
    country: "Experience & national strategy",
  },
};

const DESCRIPTIONS: Record<number, Record<TrackKey, string>> = {
  2: {
    campus:
      "Each institution may register one official MST Blockchain Club. If a club already exists, DevRel will review your role within that club.",
    regional: "Tell us which city, state or region you would like to represent.",
    country:
      "Select the country you would like to represent and the regions you plan to develop.",
  },
  3: {
    campus:
      "Student and faculty fields change automatically according to your role.",
    regional:
      "Tell us about your work, experience and professional profile.",
    country:
      "Tell us about your professional background, community experience and relevant skills.",
  },
  4: {
    campus:
      "Select institutional interests and confirm your contribution commitments.",
    regional:
      "Tell us about your experience, available time, local network and marketing plan.",
    country:
      "Describe your plan for developing the national ecosystem and coordinating regional ambassadors.",
  },
};

const PERSONAL_DOMAINS = [
  "gmail.com",
  "yahoo.com",
  "yahoo.co.in",
  "hotmail.com",
  "outlook.com",
  "live.com",
  "icloud.com",
  "aol.com",
  "proton.me",
  "protonmail.com",
  "gmx.com",
];

const INITIAL_COMMON = ["fullName", "email", "phone", "profile"];

const EXAMPLES: Record<TrackKey, Record<string, unknown>> = {
  campus: {
    institution: "Example Institute of Technology",
    department: "Computer Engineering",
    institutionType: "Engineering college",
    collegeCountry: "IN",
    collegeState: "IN-MH",
    collegeCity: "Pune",
    campusRole: "student",
    degree: "B.Tech",
    year: "3rd year",
    fullName: "Demo Campus Applicant",
    email: "student@example.edu",
    phone: "+919876543210",
    profile: "https://example.com/student",
    experience:
      "Organized a student developer meetup and contributed to a technical blog.",
    members: "51–100",
    initiative_coe: true,
    initiativeDetails:
      "Explore a blockchain research lab with faculty approval.",
    plan: "Recruit a student leadership team, organize technical sessions and a hands-on workshop, publish educational content, and mentor teams to deploy on MST testnet.",
    extraActivities: [
      "Workshops",
      "Social media content",
      "Developer onboarding",
    ],
  },
  regional: {
    regionalCountry: "IN",
    regionalState: "IN-MH",
    regionalCity: "Pune",
    scope: "Metropolitan area",
    territory: "Pune Metropolitan Region",
    fullName: "Demo Regional Applicant",
    email: "regional@example.com",
    phone: "+919876543210",
    occupation: "Community leader",
    organization: "Example Developer Community",
    designation: "Community organizer",
    profile: "https://example.com/regional",
    experience:
      "Hosted developer meetups and collaborated with student clubs.",
    reach: "101–250",
    hours: "11–15 hours",
    languages: "English, Hindi, Marathi",
    eventFormat: "Hybrid",
    network: "Local engineering colleges and developer groups.",
    plan: "Run two monthly workshops and one meetup, onboard builders, support project deployments, publish technical content and develop institutional partnerships.",
    extraActivities: [
      "Technical workshops",
      "Developer meetups",
      "Content creation",
    ],
  },
  country: {
    representedCountry: "AE",
    residenceCountry: "AE",
    residenceState: "AE-DU",
    residenceCity: "Dubai",
    priorityRegions: "Dubai, Abu Dhabi and Sharjah",
    fullName: "Demo Country Applicant",
    email: "country@example.com",
    phone: "+971501234567",
    occupation: "Founder / entrepreneur",
    organization: "Example Ecosystem Network",
    designation: "Ecosystem lead",
    sector: "Developer ecosystem",
    profile: "https://example.com/country",
    experience:
      "Supported Web3 founder communities and cross-city event coordination.",
    reach: "501–1,000",
    hours: "16–20 hours",
    languages: "English, Arabic",
    eventFormat: "Hybrid",
    network: "Universities, startup hubs and regional builder groups.",
    plan: "Create regional chapter leads in priority cities, run national education campaigns, develop institutional partnerships, localize content and consolidate monthly reporting.",
    extraActivities: [
      "National workshops and events",
      "Regional ambassador coordination",
      "International promotion",
    ],
  },
};

type FieldType =
  | "text"
  | "email"
  | "tel"
  | "url"
  | "select"
  | "radio"
  | "textarea"
  | "file"
  | "initiatives"
  | "checks"
  | "kpi"
  | "checkbox";

interface FieldOpts {
  choices?: (string | [string, string])[];
  placeholder?: string;
  help?: string;
  disabled?: boolean;
  datalist?: string[];
}

interface FieldDef {
  id: string;
  label: string;
  type: FieldType;
  req: boolean;
  opts: FieldOpts;
  full: boolean;
}

function makeField(
  id: string,
  label: string,
  type: FieldType = "text",
  req = true,
  opts: FieldOpts = {},
  full = false
): FieldDef {
  return { id, label, type, req, opts, full };
}

function toOptions(arr: (string | [string, string])[]): [string, string][] {
  return arr.map((x) => (typeof x === "string" ? [x, x] : x));
}

function formatVal(id: string, v: unknown): string {
  if (v === undefined || v === null || v === "") return "";
  const str = String(v);
  if (id.toLowerCase().includes("country")) {
    return DATA.countries.find((x) => x[0] === str)?.[1] || str;
  }
  if (id.toLowerCase().includes("state")) {
    return (
      Object.values(DATA.subdivisions)
        .flat()
        .find((x) => x[0] === str)?.[1] || str
    );
  }
  return str;
}


export default function AmbassadorPage() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const [activePath, setActivePath] = useState<PathId>("campus");
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- used by a section that is commented out for now
  const [kpiTab, setKpiTab] = useState<PathId>("campus");

  const currentPath =
    AMBASSADOR_PATHS.find((p) => p.id === activePath) ?? AMBASSADOR_PATHS[0];
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- used by a section that is commented out for now
  const currentKpiPath =
    AMBASSADOR_PATHS.find((p) => p.id === kpiTab) ?? AMBASSADOR_PATHS[0];

  const getTabIcon = (id: PathId) => {
    if (id === "campus") return GraduationCap;
    if (id === "city") return Building2;
    return Globe;
  };

  const [track, setTrack] = useState<TrackKey | "">("");
  const [step, setStep] = useState<number>(1);
  const [values, setValues] = useState<Record<string, unknown>>({});
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [successId, setSuccessId] = useState<string>("");
  const [lastSubmission, setLastSubmission] = useState<Record<
    string,
    unknown
  > | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string>("");
  const formBodyRef = useRef<HTMLDivElement>(null);

  const roleName = track ? ROLE_CONFIG[track].name : "Ambassador application";
  const stepsList = track ? STEPS_BY_ROLE[track] : STEPS_BY_ROLE.campus;

  const getGeoFields = (
    countryKey: string,
    regionKey: string,
    cityKey: string,
    countryLabel = "Country",
    label = "State / province",
    cityLabel = "City"
  ): FieldDef[] => {
    const c = String(values[countryKey] || "");
    const subs = DATA.subdivisions[c] || [];
    const reg = String(values[regionKey] || "");
    const arr: [string, string][] = [
      ...subs,
      ["manual", "Other / not listed"],
      ...(!subs.length ? [["na", "Not applicable"] as [string, string]] : []),
    ];
    return [
      makeField(countryKey, countryLabel, "select", true, {
        choices: DATA.countries,
      }),
      makeField(regionKey, label, "select", true, {
        choices: arr,
        disabled: !c,
        help: "Select the country first.",
      }),
      ...(reg === "manual"
        ? [
            makeField(
              regionKey + "Manual",
              "Enter " + label.toLowerCase(),
              "text",
              true
            ),
          ]
        : []),
      makeField(cityKey, cityLabel, "text", true, {
        placeholder: "Search or enter city",
        disabled: !c || !reg,
        datalist: CITIES[c]?.[reg] || CITIES[c]?.[""] || [],
        help: "Choose a suggested city if available, or enter it manually.",
      }),
    ];
  };

  const getProfileFields = (currentTrack: TrackKey): FieldDef[] => {
    const base: FieldDef[] = [
      makeField("fullName", "Full name", "text", true, {
        placeholder: "Enter your full name",
      }),
      makeField(
        "email",
        currentTrack === "campus"
          ? "Official institutional email"
          : "Email address",
        "email",
        true,
        {
          placeholder:
            currentTrack === "campus"
              ? "name@university.edu"
              : "name@example.com",
          help:
            currentTrack === "campus"
              ? "Personal domains are not accepted. Institutional domain matching is verified by DevRel."
              : "Personal or professional email accepted.",
        }
      ),
      makeField("phone", "Mobile number (with country code)", "tel", true, {
        placeholder: "+91 9876543210",
        help: "International format, including + country code.",
      }),
    ];

    if (currentTrack === "campus") {
      base.unshift(
        makeField(
          "campusRole",
          "Your role",
          "radio",
          true,
          {
            choices: [
              ["student", "Student — Campus President / club lead"],
              ["faculty", "Faculty / institutional advisor"],
            ],
          },
          true
        )
      );
      if (values.campusRole === "student") {
        base.push(
          makeField("degree", "Degree / program", "text", true, {
            placeholder: "e.g. B.Tech Computer Engineering",
          }),
          makeField("year", "Year of study", "select", true, {
            choices: CHOICES.year,
          }),
          makeField("advisor", "Faculty advisor name", "text", false),
          makeField("advisorEmail", "Faculty advisor email", "email", false)
        );
      }
      if (values.campusRole === "faculty") {
        base.push(
          makeField("designation", "Designation", "text", true, {
            placeholder: "Professor / Head of Department",
          })
        );
      }
      base.push(
        makeField("profile", "LinkedIn or portfolio", "url", false, {
          placeholder: "https://...",
        }),
        makeField(
          "experience",
          "Previous leadership or event experience",
          "textarea",
          false,
          { placeholder: "Optional experience or achievements" },
          true
        ),
        makeField("teamLink", "Club / team link", "url", false, {
          placeholder: "https://...",
        })
      );
    } else {
      base.push(
        makeField("occupation", "Current occupation", "select", true, {
          choices: CHOICES.occupation,
        })
      );
      if (values.occupation === "Other") {
        base.push(makeField("occupationOther", "Please specify occupation"));
      }
      if (
        values.occupation &&
        values.occupation !== "Independent contributor"
      ) {
        base.push(
          makeField("organization", "Organization / institution", "text", false, {
            placeholder: "If applicable",
          })
        );
      }
      base.push(
        makeField("designation", "Designation / role", "text", true, {
          placeholder: "Your current role",
        }),
        makeField("profile", "LinkedIn / professional portfolio", "url", true, {
          placeholder: "https://...",
        }),
        makeField("xProfile", "X / social media profile", "url", false, {
          placeholder: "https://...",
        }),
        makeField(
          "portfolio",
          "Content / GitHub / website link",
          "url",
          false,
          { placeholder: "https://..." }
        )
      );
      if (currentTrack === "country") {
        base.push(
          makeField("sector", "Relevant sector / industry", "text", true, {
            placeholder: "Developer ecosystem, education, enterprise...",
          })
        );
      }
    }

    return base;
  };

  const getFields = (s: number, t: TrackKey | "" = track): FieldDef[] => {
    if (!t) return [];
    if (s === 2) {
      if (t === "campus") {
        return [
          makeField(
            "institution",
            "University / college name",
            "text",
            true,
            {
              placeholder: "Search or enter institution name",
              datalist: [
                "Pimpri Chinchwad College of Engineering",
                "Savitribai Phule Pune University",
                "BMS College of Engineering",
                "MIT Art, Design and Technology University",
              ],
            },
            true
          ),
          makeField("department", "Major / department", "text", true, {
            placeholder: "Computer Science & Engineering",
          }),
          makeField("institutionType", "University type", "select", true, {
            choices: CHOICES.types,
          }),
          ...getGeoFields(
            "collegeCountry",
            "collegeState",
            "collegeCity",
            "University country",
            "University state / province",
            "University city"
          ),
          makeField(
            "logo",
            "University logo",
            "file",
            false,
            { help: "PNG or SVG, maximum 10 MB. File stays in this preview." },
            true
          ),
        ];
      }
      if (t === "regional") {
        return [
          ...getGeoFields(
            "regionalCountry",
            "regionalState",
            "regionalCity",
            "Country",
            "State / province",
            "Base city"
          ),
          makeField("scope", "Territory type", "select", true, {
            choices: CHOICES.trackScope,
          }),
          makeField(
            "territory",
            "Region to represent",
            "text",
            true,
            { placeholder: "e.g. Pune Metropolitan Region" },
            true
          ),
        ];
      }
      if (t === "country") {
        return [
          makeField("representedCountry", "Country to represent", "select", true, {
            choices: DATA.countries,
          }),
          ...getGeoFields(
            "residenceCountry",
            "residenceState",
            "residenceCity",
            "Country of residence",
            "State / province of residence",
            "Base city"
          ),
          makeField(
            "priorityRegions",
            "Priority regions / cities",
            "textarea",
            true,
            { placeholder: "List priority markets inside the represented country" },
            true
          ),
          ...(values.representedCountry &&
          values.residenceCountry &&
          values.representedCountry !== values.residenceCountry
            ? [
                makeField(
                  "remotePlan",
                  "How will you operate in the represented country?",
                  "textarea",
                  true,
                  {
                    placeholder:
                      "Local contacts, travel, remote coordination and availability",
                  },
                  true
                ),
              ]
            : []),
        ];
      }
    }

    if (s === 3) return getProfileFields(t);

    if (s === 4) {
      const f: FieldDef[] = [];
      if (t === "campus") {
        f.push(
          makeField("members", "Expected initial members", "select", true, {
            choices: CHOICES.members,
          }),
          makeField(
            "initiatives",
            "Institutional blockchain initiatives",
            "initiatives",
            true,
            {},
            true
          )
        );
        if (INITIATIVES.slice(1).some(([id]) => values["initiative_" + id])) {
          f.push(
            makeField(
              "initiativeDetails",
              "Additional institutional interest",
              "textarea",
              false,
              {
                placeholder:
                  "Describe interest, institutional contact or proposed scope",
              },
              true
            )
          );
        }
        f.push(
          makeField(
            "plan",
            "Initiative / implementation plan",
            "textarea",
            true,
            {
              placeholder:
                "How will you launch the club, recruit members, create content and execute builder activities?",
            },
            true
          )
        );
      } else {
        f.push(
          makeField(
            "experience",
            t === "country"
              ? "National ecosystem experience"
              : "Community / Web3 experience",
            "textarea",
            true,
            {
              placeholder:
                "Previous programs, events, leadership, results — or motivation if new.",
            },
            true
          ),
          makeField("reach", "Existing community reach", "select", true, {
            choices: CHOICES.reach,
          }),
          makeField("hours", "Availability per week", "select", true, {
            choices: CHOICES.hours,
          }),
          makeField("languages", "Working languages", "text", true, {
            placeholder: "English, Hindi, Arabic...",
          }),
          makeField("eventFormat", "Preferred event format", "select", true, {
            choices: ["Online", "Offline", "Hybrid"],
          }),
          makeField(
            "network",
            "Community / partner network",
            "textarea",
            false,
            {
              placeholder:
                "Relevant universities, communities, companies or organizations",
            },
            true
          ),
          makeField("networkLink", "Community / evidence link", "url", false, {
            placeholder: "https://...",
          }),
          makeField(
            "plan",
            t === "country"
              ? "First 90-day national strategy"
              : "First 30–90-day regional growth plan",
            "textarea",
            true,
            {
              placeholder:
                t === "country"
                  ? "Priority regions, regional leads, partnerships, national events, local content and builder growth"
                  : "Workshops, onboarding, local partnerships, content and community growth",
            },
            true
          )
        );
      }
      f.push(
        makeField(
          "channels",
          "Content & promotion channels",
          "text",
          true,
          {
            placeholder:
              "LinkedIn, X, Instagram, YouTube, blogs, Discord, Telegram…",
            help: "List the channels you can actively use and your audience type.",
          },
          true
        ),
        makeField(
          "marketingExperience",
          "Content, campaign or marketing experience",
          "textarea",
          true,
          {
            placeholder:
              "Describe the audience you have reached, content you have published, previous campaign outcomes, or how you would start if new.",
          },
          true
        ),
        makeField(
          "contentSamples",
          "Content portfolio / published work",
          "url",
          false,
          { placeholder: "https://..." },
          true
        ),
        makeField(
          "impactPlan",
          "Academy, Startup Builder & Ecosystem Growth Plan",
          "textarea",
          true,
          {
            placeholder:
              "Describe your plan for Academy registrations and enrollments, Startup Builder registrations, product adoption, genuine transactions, blogs, videos, events and college / institutional leads.",
          },
          true
        ),
        makeField(
          "extraActivities",
          "Additional activity interests",
          "checks",
          false,
          { choices: EXTRAS[t] },
          true
        ),
        makeField("otherActivity", "Other activity idea", "text", false, {}, true),
        makeField(
          "commitment",
          "Impact & contribution framework",
          "kpi",
          true,
          {},
          true
        ),
        makeField(
          "agree",
          t === "campus" && values.campusRole === "faculty"
            ? "I acknowledge the club impact framework and commit to supporting institutional oversight."
            : "I agree to fulfil the responsibilities of my selected role, work towards the mutually agreed monthly objectives, create original content, promote approved programmes and submit accurate reports and supporting evidence.",
          "checkbox",
          true,
          {},
          true
        ),
        makeField(
          "rewardConsent",
          "I understand that monthly rewards of up to $300 are performance-based, subject to MST review and approval, and are not guaranteed.",
          "checkbox",
          true,
          {},
          true
        )
      );
      return f;
    }

    return [];
  };

  const validateField = (f: FieldDef): string => {
    const v = values[f.id];
    if (f.type === "initiatives" || f.type === "checks" || f.type === "kpi") {
      return "";
    }
    if (f.type === "file") {
      if (
        uploadedFile &&
        (!/\.(png|svg)$/i.test(uploadedFile.name) ||
          uploadedFile.size > 10 * 1024 * 1024)
      ) {
        return "Upload a PNG or SVG up to 10 MB.";
      }
      return "";
    }
    if (f.type === "checkbox") {
      return f.req && !v ? "Please acknowledge this requirement." : "";
    }
    if (f.req && (!v || !String(v).trim())) {
      return "Please complete this field.";
    }
    if (!v) return "";
    const str = String(v);
    if (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str)) {
      return "Enter a valid email address.";
    }
    if (
      f.id === "email" &&
      track === "campus" &&
      PERSONAL_DOMAINS.includes(str.toLowerCase().split("@")[1] || "")
    ) {
      return "Use your official institutional email; personal email domains are not accepted.";
    }
    if (
      f.type === "tel" &&
      !/^\+[1-9]\d{6,14}$/.test(str.replace(/[\s()-]/g, ""))
    ) {
      return "Enter an international number with country code (e.g. +91 9876543210).";
    }
    if (f.type === "url") {
      try {
        if (new URL(str).protocol !== "https:") return "Use a valid HTTPS URL.";
      } catch {
        return "Use a valid HTTPS URL.";
      }
    }
    return "";
  };

  const validateStep = (s: number, focus = true): boolean => {
    if (s === 1) return !!track;
    if (s === 5) {
      if (!values.privacy) {
        setErrors({ privacy: "Please accept the privacy acknowledgment." });
        return false;
      }
      setErrors({});
      return true;
    }
    const nextErrors: Record<string, string> = {};
    const fields = getFields(s);
    fields.forEach((f) => {
      const msg = validateField(f);
      if (msg) nextErrors[f.id] = msg;
    });
    setErrors(nextErrors);
    const firstErrId = Object.keys(nextErrors)[0];
    if (firstErrId && focus && formBodyRef.current) {
      const el = formBodyRef.current.querySelector(
        `[data-field="${firstErrId}"]`
      );
      el?.scrollIntoView({ block: "center", behavior: "smooth" });
      const input = el?.querySelector(
        "input,select,textarea"
      ) as HTMLElement | null;
      input?.focus({ preventScroll: true });
    }
    return Object.keys(nextErrors).length === 0;
  };

  const handleSelectTrack = (t: TrackKey) => {
    if (
      track &&
      t !== track &&
      Object.keys(values).some(
        (k) =>
          !INITIAL_COMMON.includes(k) &&
          values[k] !== "" &&
          values[k] !== false
      )
    ) {
      if (
        !window.confirm(
          "Changing tracks will clear track-specific information. Your name, email, phone and profile link will be kept. Continue?"
        )
      ) {
        return;
      }
      const kept: Record<string, unknown> = {};
      INITIAL_COMMON.forEach((k) => {
        if (k in values) kept[k] = values[k];
      });
      if (t === "regional" && !kept.regionalCountry) {
        kept.regionalCountry = "IN";
      }
      setValues(kept);
      setUploadedFile(null);
    } else if (t === "regional" && !values.regionalCountry) {
      setValues((prev) => ({ ...prev, regionalCountry: "IN" }));
    }
    setTrack(t);
    setErrors({});
  };

  const updateValue = (
    name: string,
    val: unknown,
    isSelectOrRadio = false
  ) => {
    setValues((prev) => {
      const next: Record<string, unknown> = { ...prev, [name]: val };
      if (name !== "privacy") next.privacy = false;

      if (isSelectOrRadio && prev[name] !== val) {
        const depMap: Record<string, string[]> = {
          collegeCountry: [
            "collegeState",
            "collegeStateManual",
            "collegeCity",
          ],
          collegeState: ["collegeStateManual", "collegeCity"],
          regionalCountry: [
            "regionalState",
            "regionalStateManual",
            "regionalCity",
          ],
          regionalState: ["regionalStateManual", "regionalCity"],
          residenceCountry: [
            "residenceState",
            "residenceStateManual",
            "residenceCity",
          ],
          residenceState: ["residenceStateManual", "residenceCity"],
        };
        (depMap[name] || []).forEach((k) => delete next[k]);
        if (name === "representedCountry" || name === "residenceCountry") {
          delete next.remotePlan;
        }
        if (name === "campusRole") {
          [
            "degree",
            "year",
            "advisor",
            "advisorEmail",
            "designation",
          ].forEach((k) => delete next[k]);
        }
      }
      return next;
    });

    setErrors((prev) => {
      if (!prev[name]) return prev;
      const copy = { ...prev };
      delete copy[name];
      return copy;
    });
  };

  const handleDemoFill = () => {
    if (!track) {
      window.alert("Select an ambassador track first.");
      return;
    }
    setValues({
      ...EXAMPLES[track],
      channels: "LinkedIn, X, developer communities",
      marketingExperience:
        "Published educational articles and supported developer community campaigns. Focus on qualified engagement and learning outcomes.",
      impactPlan:
        "Create original content, promote Academy course enrollments and Startup Builder registrations, mentor builder teams, generate qualified institutional leads and report verified ecosystem impact.",
      agree: false,
      rewardConsent: false,
      privacy: false,
    });
    setUploadedFile(null);
    setErrors({});
    if (step === 1) setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(step)) return;
    if (step < 5) {
      const nextStep = step + 1;
      if (nextStep === 2 && track === "regional" && !values.regionalCountry) {
        setValues((prev) => ({ ...prev, regionalCountry: "IN" }));
      }
      setStep(nextStep);
      return;
    }

    for (let s = 2; s <= 4; s++) {
      if (getFields(s).some((f) => validateField(f))) {
        setStep(s);
        setTimeout(() => validateStep(s), 0);
        return;
      }
    }

    const clean: Record<string, unknown> = {};
    const summaryLines: string[] = [`Track: ${roleName}`];
    for (let s = 2; s <= 4; s++) {
      getFields(s).forEach((f) => {
        if (f.type === "kpi") return;
        if (f.type === "initiatives") {
          const selectedInitiatives = INITIATIVES.filter(
            ([id]) => id === "mbc" || Boolean(values["initiative_" + id])
          );
          clean.initiatives = selectedInitiatives.map(([id]) => id);
          summaryLines.push(
            `${f.label}: ${selectedInitiatives.map(([, title]) => title).join(", ")}`
          );
          return;
        }
        if (f.type === "file") {
          if (uploadedFile) {
            clean.logoName = uploadedFile.name;
            summaryLines.push(`${f.label}: ${uploadedFile.name}`);
          }
          return;
        }
        let val: unknown = values[f.id];
        if (val !== undefined) clean[f.id] = val;
        if (f.type === "checks") {
          val = ((values.extraActivities as string[]) || []).join(", ");
        } else if (f.type === "checkbox") {
          val = val ? "Acknowledged" : "Not acknowledged";
        } else if (f.type === "radio") {
          val =
            toOptions(f.opts.choices || []).find((x) => x[0] === val)?.[1] ||
            val;
        }
        const formatted = formatVal(f.id, val);
        if (formatted) {
          summaryLines.push(`${f.label}: ${formatted}`);
        }
      });
    }

    const name = String(values.fullName || "").trim();
    const email = String(values.email || "").trim();
    const phone = String(values.phone || "").trim();
    const message = summaryLines.join("\n");

    setIsSubmitting(true);
    setSubmitError("");
    try {
      const response = await fetch(
        "https://crm.masterstrokeacademy.com/api/forms/webhook/fd_TMFZTrY2tU9zPYQlGBzfWJbfl2sLThM5uzeFKpwK/ambassador-application-form",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, phone, message }),
        }
      );
      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }
      const newId = "MST-" + Date.now().toString(36).toUpperCase();
      setSuccessId(newId);
      setLastSubmission({
        id: newId,
        track,
        status: "submitted",
        schemaVersion: "2.0",
        submittedAt: new Date().toISOString(),
        privacyConsent: values.privacy,
        ...clean,
      });
    } catch {
      setSubmitError(
        "Unable to submit your application right now. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDownloadDemo = () => {
    if (!lastSubmission) return;
    const blob = new Blob([JSON.stringify(lastSubmission, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${successId}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 500);
  };

  const handleRestart = () => {
    setSuccessId("");
    setLastSubmission(null);
    setTrack("");
    setValues({});
    setUploadedFile(null);
    setErrors({});
    setStep(1);
  };

  const renderFieldControl = (f: FieldDef) => {
    const id = f.id;
    const v = values[id];
    const err = errors[id];
    const disabled = Boolean(f.opts.disabled);

    if (f.type === "initiatives") {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {INITIATIVES.map(([key, title, desc]) => {
            const checked =
              key === "mbc" ? true : Boolean(values["initiative_" + key]);
            return (
              <label
                key={key}
                className={`flex items-start gap-2.5 p-3 rounded-[4px] border text-[13px] cursor-pointer transition-colors ${
                  checked
                    ? "border-[#a14c49] bg-[#E22B35]/10 dark:bg-[#312022]"
                    : "border-[#D1D5DB] dark:border-[#373a45] bg-[#F9FAFB] dark:bg-[#1c1e25]"
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  disabled={key === "mbc"}
                  onChange={(e) =>
                    updateValue("initiative_" + key, e.target.checked)
                  }
                  className="accent-[#ed333c] w-4 h-4 shrink-0 mt-0.5"
                />
                <span>
                  <b className="block text-[#131314] dark:text-[#dbdce0]">
                    {title}
                  </b>
                  <small className="block text-[11.5px] text-[#6B7280] dark:text-[#a2a5af]">
                    {desc}
                  </small>
                </span>
              </label>
            );
          })}
        </div>
      );
    }

    if (f.type === "checks") {
      const selectedList = (values.extraActivities as string[]) || [];
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {(f.opts.choices as string[]).map((c) => {
            const checked = selectedList.includes(c);
            return (
              <label
                key={c}
                className={`flex items-start gap-2.5 p-3 rounded-[4px] border text-[13px] cursor-pointer transition-colors ${
                  checked
                    ? "border-[#a14c49] bg-[#E22B35]/10 dark:bg-[#312022]"
                    : "border-[#D1D5DB] dark:border-[#373a45] bg-[#F9FAFB] dark:bg-[#1c1e25]"
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={(e) => {
                    const next = new Set(selectedList);
                    if (e.target.checked) next.add(c);
                    else next.delete(c);
                    updateValue("extraActivities", Array.from(next));
                  }}
                  className="accent-[#ed333c] w-4 h-4 shrink-0 mt-0.5"
                />
                <span className="text-[#131314] dark:text-[#dbdce0]">{c}</span>
              </label>
            );
          })}
        </div>
      );
    }

    if (f.type === "kpi" && track) {
      return (
        <div className="rounded-[5px] border border-[#E22B35]/35 dark:border-[#633940] p-4 bg-[#F9FAFB] dark:bg-[#1b1519]">
          <h4 className="text-[16px] font-bold text-[#131314] dark:text-white mb-3">
            Expected monthly performance benchmarks
          </h4>
          <div>
            {ROLE_CONFIG[track].benchmarks.map(([name, value]) => (
              <div
                key={name}
                className="flex items-start justify-between gap-4 border-t border-black/10 dark:border-[#37313a] py-2.5 text-[13px]"
              >
                <strong className="text-[#131314] dark:text-[#e5e5e8] font-semibold">
                  {name}
                </strong>
                <span className="text-right text-[#E22B35] dark:text-[#ff9296] font-bold whitespace-nowrap">
                  {value}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[12.5px] leading-[1.5] text-[#6B7280] dark:text-[#b4b6bf]">
            These are proposed monthly benchmarks, adjusted with DevRel. Rewards
            are based on verified overall impact, not fixed targets or payouts
            per activity. Regional and country benchmarks reflect coordinated
            team results.
          </p>
        </div>
      );
    }

    if (f.type === "checkbox") {
      return (
        <label
          className={`flex items-start gap-2.5 p-3 my-2 rounded-[4px] border text-[13px] cursor-pointer transition-colors ${
            v
              ? "border-[#a14c49] bg-[#E22B35]/10 dark:bg-[#312022]"
              : "border-[#D1D5DB] dark:border-[#373a45] bg-[#F9FAFB] dark:bg-[#1c1e25]"
          }`}
        >
          <input
            type="checkbox"
            id={id}
            name={id}
            checked={Boolean(v)}
            onChange={(e) => updateValue(id, e.target.checked)}
            className="accent-[#ed333c] w-4 h-4 shrink-0 mt-0.5"
          />
          <span className="text-[#131314] dark:text-[#dbdce0]">
            {f.label}
            {f.req && <span className="text-[#ed333c]"> *</span>}
          </span>
        </label>
      );
    }

    if (f.type === "select") {
      return (
        <select
          id={id}
          name={id}
          disabled={disabled}
          value={String(v ?? "")}
          onChange={(e) => updateValue(id, e.target.value, true)}
          className={`w-full min-h-[46px] px-3 py-2.5 text-[14px] sm:text-[15px] rounded-[4px] border bg-white dark:bg-[#0e1014] text-[#131314] dark:text-[#f7f7f8] disabled:opacity-55 ${
            err
              ? "border-[#ff655e]"
              : "border-[#D1D5DB] dark:border-[#424550]"
          }`}
        >
          <option value="">Select {f.label.toLowerCase()}</option>
          {toOptions(f.opts.choices || []).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      );
    }

    if (f.type === "radio") {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {toOptions(f.opts.choices || []).map(([key, label]) => {
            const checked = v === key;
            return (
              <label
                key={key}
                className={`flex items-start gap-2.5 p-3 rounded-[4px] border text-[13px] cursor-pointer transition-colors ${
                  checked
                    ? "border-[#a14c49] bg-[#E22B35]/10 dark:bg-[#312022]"
                    : "border-[#D1D5DB] dark:border-[#373a45] bg-[#F9FAFB] dark:bg-[#1c1e25]"
                }`}
              >
                <input
                  type="radio"
                  name={id}
                  value={key}
                  checked={checked}
                  onChange={(e) => updateValue(id, e.target.value, true)}
                  className="accent-[#ed333c] w-4 h-4 shrink-0 mt-0.5"
                />
                <span className="text-[#131314] dark:text-[#dbdce0]">
                  {label}
                </span>
              </label>
            );
          })}
        </div>
      );
    }

    if (f.type === "textarea") {
      return (
        <textarea
          id={id}
          name={id}
          placeholder={f.opts.placeholder || ""}
          maxLength={3000}
          value={String(v ?? "")}
          onChange={(e) => updateValue(id, e.target.value)}
          className={`w-full min-h-[110px] resize-y px-3 py-2.5 text-[14px] sm:text-[15px] rounded-[4px] border bg-white dark:bg-[#0e1014] text-[#131314] dark:text-[#f7f7f8] placeholder:text-[#9CA3AF] dark:placeholder:text-[#737884] ${
            err
              ? "border-[#ff655e]"
              : "border-[#D1D5DB] dark:border-[#424550]"
          }`}
        />
      );
    }

    if (f.type === "file") {
      return (
        <div>
          <input
            type="file"
            id={id}
            name={id}
            accept="image/png,image/svg+xml,.png,.svg"
            onChange={(e) => {
              const file = e.target.files?.[0] || null;
              setUploadedFile(file);
              if (
                file &&
                (!/\.(png|svg)$/i.test(file.name) ||
                  file.size > 10 * 1024 * 1024)
              ) {
                setErrors((prev) => ({
                  ...prev,
                  logo: "Upload a PNG or SVG up to 10 MB.",
                }));
              } else {
                setErrors((prev) => {
                  const copy = { ...prev };
                  delete copy.logo;
                  return copy;
                });
              }
            }}
            className="w-full min-h-[46px] p-2.5 text-[12px] rounded-[4px] border border-[#D1D5DB] dark:border-[#424550] bg-white dark:bg-[#0e1014] text-[#131314] dark:text-[#f7f7f8]"
          />
          {uploadedFile && (
            <small className="mt-1.5 inline-flex items-center gap-2 text-[12px] text-[#6B7280] dark:text-[#a2a5af]">
              Selected: {uploadedFile.name}
              <button
                type="button"
                onClick={() => setUploadedFile(null)}
                className="text-[#E22B35] hover:underline font-semibold cursor-pointer"
              >
                Remove
              </button>
            </small>
          )}
        </div>
      );
    }

    const listId = f.opts.datalist?.length ? `list_${id}` : undefined;
    return (
      <>
        <input
          type={f.type}
          id={id}
          name={id}
          disabled={disabled}
          value={String(v ?? "")}
          placeholder={f.opts.placeholder || ""}
          list={listId}
          maxLength={300}
          onChange={(e) => updateValue(id, e.target.value)}
          className={`w-full min-h-[46px] px-3 py-2.5 text-[14px] sm:text-[15px] rounded-[4px] border bg-white dark:bg-[#0e1014] text-[#131314] dark:text-[#f7f7f8] placeholder:text-[#9CA3AF] dark:placeholder:text-[#737884] disabled:opacity-55 ${
            err
              ? "border-[#ff655e]"
              : "border-[#D1D5DB] dark:border-[#424550]"
          }`}
        />
        {listId && f.opts.datalist && (
          <datalist id={listId}>
            {f.opts.datalist.map((x) => (
              <option key={x} value={x} />
            ))}
          </datalist>
        )}
      </>
    );
  };

  return (
    <main className="w-full bg-[#E6E7E9] dark:bg-[#000000] text-[#131314] dark:text-[#FFFFFF]">
      <SectionReveal />
      {/* ============================================================
          SECTION 1: HERO
          ============================================================ */}
      <section className="relative w-full overflow-hidden border-b border-black/10 dark:border-white/10 bg-[#E6E7E9] dark:bg-[#000000]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-micro-dots opacity-75 dark:opacity-35"
          style={{
            maskImage:
              "radial-gradient(ellipse 85% 80% at 50% 40%, black 40%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 80% at 50% 40%, black 40%, transparent 100%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14 pt-24 sm:pt-32 lg:pt-36 pb-12 sm:pb-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E22B35] mb-3 sm:mb-4">
                MST AMBASSADOR PROGRAM
              </p>

              <h1
                className="text-[36px] sm:text-[54px] lg:text-[68px] font-black tracking-[-0.03em] leading-[1.03] text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                Build. Lead. <span className="text-[#E22B35]">Expand.</span>
              </h1>

              <p className="mt-5 text-[15.5px] sm:text-[18px] leading-[1.6] text-[#4B5563] dark:text-[#C6CCCD] max-w-[620px]">
                MST Blockchain Ambassador Program empowering students,
                developers, creators, and ecosystem leaders to drive real
                blockchain adoption across campuses, cities, and industries.
              </p>

              <p className="mt-3 font-mono text-[12px] sm:text-[13px] uppercase tracking-[0.14em] text-[#131314] dark:text-white/90">
                Not just ambassadors. Real ecosystem builders.
              </p>

              <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4">
                <BrandButton
                  href="/ambassador/apply"
                  tone={isLight ? "dark" : "light"}
                  size="default"
                  className="w-full sm:w-auto"
                >
                  Apply Now
                </BrandButton>
                <a
                  href="#paths"
                  className="inline-flex items-center justify-center sm:justify-start gap-2 px-4 py-3 font-mono text-[12px] uppercase tracking-[0.16em] text-[#131314] dark:text-[#C6CCCD] hover:text-[#E22B35] dark:hover:text-[#FF3842] transition-colors"
                >
                  Explore Ambassador Paths
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full rounded-[8px] border border-[#D1D5DB] dark:border-[#242731] overflow-hidden bg-[#07080c] shadow-[0_20px_55px_rgba(19,19,20,0.08)] dark:shadow-[0_24px_65px_rgba(0,0,0,0.7)]">
                <img
                  src="/images/section-developers.jpg"
                  alt="MST Blockchain Ambassador Builders"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
                />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-4 font-mono text-[11px] text-white/90">
                  <span>CAMPUS · CITY · INDUSTRY</span>
                  <span className="text-[#FF3842]">ECOSYSTEM BUILDERS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 2: ECOSYSTEM IMPACT
          ============================================================ */}
      {/* <section className="w-full border-b border-black/10 dark:border-white/10 bg-[#EFEFEE] dark:bg-[#000000] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E22B35] mb-2">
                ECOSYSTEM IMPACT
              </p>
              <h2
                className="text-[30px] sm:text-[42px] font-black tracking-[-0.03em] leading-[1.08] text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                Real Execution. Real Scale.
              </h2>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6B7280] dark:text-[#8f96a3]">
              VERIFIED COMMUNITY FOOTPRINT
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 border border-[#D1D5DB] dark:border-[#1c1f26] rounded-[8px] overflow-hidden bg-white dark:bg-[#07080c]">
            {IMPACT_METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                className={`p-5 sm:p-7 border-black/10 dark:border-white/10 ${idx % 2 === 1 ? "border-l" : ""
                  } ${idx >= 2 ? "border-t" : ""} ${idx % 4 !== 0 ? "lg:border-l" : "lg:border-l-0"
                  } ${idx >= 4 ? "lg:border-t" : "lg:border-t-0"}`}
              >
                <span
                  className="block text-[28px] sm:text-[36px] lg:text-[40px] font-black tracking-[-0.03em] leading-none text-[#131314] dark:text-white"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  {metric.value}
                </span>
                <span className="mt-2 block font-mono text-[11px] sm:text-[12px] text-[#4B5563] dark:text-[#9AA3A6]">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* ============================================================
          SECTION 3: CHOOSE YOUR PATH
          ============================================================ */}
      <section
        id="paths"
        className="w-full border-b border-black/10 dark:border-white/10 py-16 sm:py-20 lg:py-28"
        style={{
          background: isLight
            ? "linear-gradient(135deg, #EAECEF 0%, #F5F6F8 52%, #E4E6EA 100%)"
            : "linear-gradient(135deg, #000000 0%, #090b10 52%, #030305 100%)",
        }}
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E22B35] mb-2">
                CHOOSE YOUR PATH
              </p>
              <h2
                className="text-[30px] sm:text-[42px] lg:text-[46px] font-black tracking-[-0.03em] leading-[1.08] text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                Three Ways to Lead the Ecosystem
              </h2>
              <p className="mt-3 text-[15px] sm:text-[16px] text-[#4B5563] dark:text-[#9AA3A6] max-w-[560px]">
                Every role has a completely different ownership structure,
                execution responsibility, and impact level.
              </p>
            </div>

            {/* Role Selector Tabs */}
            <div className="flex flex-wrap items-center gap-2 rounded-[8px] border border-black/10 dark:border-white/10 bg-white/80 dark:bg-[#07080c] p-1.5 w-full lg:w-auto">
              {AMBASSADOR_PATHS.map((path) => {
                const Icon = getTabIcon(path.id);
                const selected = path.id === activePath;
                return (
                  <button
                    key={path.id}
                    type="button"
                    onClick={() => setActivePath(path.id)}
                    className={`flex-1 lg:flex-initial inline-flex items-center justify-center gap-2 rounded-[6px] px-3.5 sm:px-4 py-2.5 text-[12.5px] sm:text-[13px] font-semibold transition-colors cursor-pointer ${selected
                      ? "bg-[#E22B35] text-white"
                      : "text-[#4B5563] dark:text-[#9AA3A6] hover:text-[#131314] dark:hover:text-white"
                      }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="whitespace-nowrap">{path.tabLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Role Overview Banner */}
          <div className="rounded-[8px] border border-[#D1D5DB] dark:border-[#1c1f26] bg-white dark:bg-[#07080c] p-6 sm:p-8 mb-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-[740px]">
                <span className="inline-block font-mono text-[11px] uppercase tracking-[0.18em] text-[#E22B35]">
                  {currentPath.badge}
                </span>
                <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.65] text-[#374151] dark:text-[#C6CCCD]">
                  {currentPath.summary}
                </p>
              </div>

              <div className="shrink-0 rounded-[6px] border border-black/10 dark:border-white/10 bg-[#EFEFEE] dark:bg-[#0d1016] px-5 py-4">
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B7280] dark:text-[#8f96a3]">
                  AMBASSADOR ROLE
                </span>
                <span
                  className="mt-1 block text-[20px] font-bold text-[#131314] dark:text-white"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  {currentPath.roleTitle}
                </span>
                <span className="mt-1 block font-mono text-[11px] text-[#E22B35]">
                  {currentPath.rewardNote}
                </span>
              </div>
            </div>
          </div>

          {/* 6 Responsibility Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {currentPath.responsibilities.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[6px] border border-[#D1D5DB] dark:border-[#1c1f26] bg-white dark:bg-[#07080c] p-6 sm:p-7 transition-colors hover:border-[#E22B35]/60"
                >
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] bg-[#E22B35]/10 text-[#E22B35] mb-5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3
                    className="text-[19px] font-bold tracking-[-0.015em] text-[#131314] dark:text-white"
                    style={{ fontFamily: DISPLAY_FONT }}
                  >
                    {item.title}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-[13.5px] sm:text-[14px] leading-[1.55] text-[#4B5563] dark:text-[#9AA3A6]"
                      >
                        <ArrowRight className="w-3.5 h-3.5 shrink-0 mt-1 text-[#E22B35]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          AMBASSADOR APPLICATION
          ============================================================ */}
        <section
          id="apply"
          className="w-full border-b border-black/10 dark:border-white/10 bg-[#EFEFEE] dark:bg-[#0d0e11] py-16 sm:py-20 lg:py-28"
        >
          <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E22B35] mb-2">
                  AMBASSADOR APPLICATION
                </p>
                <h2
                  className="text-[30px] sm:text-[42px] lg:text-[46px] font-black tracking-[-0.03em] leading-[1.08] text-[#131314] dark:text-white"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  Ambassador Application
                </h2>
              </div>
              <p className="text-[15px] sm:text-[16px] text-[#4B5563] dark:text-[#9AA3A6] max-w-[530px]">
                Select your preferred role and tell us about your background,
                community and plan for representing MST.
              </p>
            </div>
    
            <div className="grid grid-cols-1 lg:grid-cols-[290px_minmax(0,1fr)] gap-6 items-start">
              {/* Progress Aside */}
              <aside className="rounded-[8px] border border-[#D1D5DB] dark:border-[#282a30] bg-white dark:bg-[#16171c] p-5 sm:p-6 lg:sticky lg:top-24">
                <h3
                  className="hidden lg:block text-[20px] font-bold text-[#131314] dark:text-white mb-2"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  Application progress
                </h3>
                <p className="hidden lg:block text-[13px] text-[#4B5563] dark:text-[#b4b6bf] mb-5">
                  Choose a role and complete your information. You can return to
                  earlier steps without losing your answers.
                </p>
                <div className="flex flex-row lg:flex-col justify-between gap-1 lg:gap-0.5">
                  {stepsList.map((label, i) => {
                    const isActive = i + 1 === step && !successId;
                    const isDone = i + 1 < step || Boolean(successId);
                    return (
                      <div
                        key={label}
                        className={`relative flex flex-col lg:flex-row items-center gap-1.5 lg:gap-3 py-1 lg:py-3 text-center lg:text-left text-[10px] sm:text-[11px] lg:text-[13px] font-semibold flex-1 ${
                          isActive
                            ? "text-[#131314] dark:text-white"
                            : isDone
                              ? "text-[#374151] dark:text-[#e2e6e7]"
                              : "text-[#9CA3AF] dark:text-[#848894]"
                        }`}
                      >
                        <span
                          className={`w-7 h-7 rounded-full border grid place-items-center text-[12px] shrink-0 ${
                            isActive
                              ? "bg-[#ed333c] border-[#ed333c] text-white font-black"
                              : isDone
                                ? "border-[#386e55] text-[#16a34a] dark:text-[#69d39b] bg-[#16a34a]/10 dark:bg-[#193027]"
                                : "border-[#D1D5DB] dark:border-[#454852]"
                          }`}
                        >
                          {isDone ? "✓" : i + 1}
                        </span>
                        <span>{label}</span>
                      </div>
                    );
                  })}
                </div>
              </aside>
    
              {/* Wizard */}
              <div className="rounded-[8px] border border-[#D1D5DB] dark:border-[#383b45] bg-white dark:bg-[#111215] min-w-0 shadow-sm dark:shadow-[0_18px_65px_rgba(0,0,0,0.25)]">
                <div className="px-5 sm:px-7 py-5 border-b border-black/10 dark:border-[#282a30] bg-[#F9FAFB] dark:bg-[#1a1b20] rounded-t-[8px] flex flex-wrap justify-between items-center gap-3">
                  <div>
                    <h3
                      className="text-[18px] font-bold text-[#131314] dark:text-white"
                      style={{ fontFamily: DISPLAY_FONT }}
                    >
                      {roleName}
                    </h3>
                    <span className="text-[13px] text-[#6B7280] dark:text-[#b4b6bf]">
                      {successId ? "Application submitted" : `Step ${step} of 5`}
                    </span>
                  </div>
                  {!successId && (
                    <button
                      type="button"
                      onClick={handleDemoFill}
                      className="min-h-[38px] px-3.5 py-2 text-[13px] font-semibold rounded-[3px] border border-[#D1D5DB] dark:border-[#4a4c55] text-[#131314] dark:text-[#f7f7f8] hover:bg-black/5 dark:hover:bg-[#262831] transition-colors cursor-pointer"
                    >
                      Load sample data
                    </button>
                  )}
                </div>
    
                <form onSubmit={handleSubmit} noValidate>
                  <div ref={formBodyRef} className="p-5 sm:p-7">
                    {successId ? (
                      <div className="text-center py-6">
                        <div className="h-[68px] w-[68px] grid place-items-center mx-auto mb-5 rounded-full border border-[#4b956a] bg-[#16a34a]/10 dark:bg-[#1c3528] text-[#16a34a] dark:text-[#69d39b] text-[34px]">
                          ✓
                        </div>
                        <h3
                          className="text-[26px] sm:text-[28px] font-bold text-[#131314] dark:text-white"
                          style={{ fontFamily: DISPLAY_FONT }}
                        >
                          Application submitted
                        </h3>
                        <p className="mt-3 text-[15px] text-[#4B5563] dark:text-[#b4b6bf] max-w-[480px] mx-auto">
                          Your {roleName} application has been submitted
                          successfully.
                        </p>
                        <div className="my-5 p-4 rounded-[8px] border border-[#2f654e] bg-[#16a34a]/10 dark:bg-[#162a22] text-[#166534] dark:text-[#c1f1dc] text-[13px] max-w-[560px] mx-auto">
                          <strong>Application ID: {successId}</strong>
                          <br />
                          Our DevRel team has received your application and will
                          review it shortly.
                        </div>
                        <div className="flex flex-wrap justify-center gap-3 mt-6">
                          <button
                            type="button"
                            onClick={handleDownloadDemo}
                            className="min-h-[44px] px-5 py-2.5 text-[14px] font-bold rounded-[3px] border border-[#D1D5DB] dark:border-[#4a4c55] text-[#131314] dark:text-white hover:bg-black/5 dark:hover:bg-[#262831] transition-colors cursor-pointer"
                          >
                            Download demo JSON
                          </button>
                          <button
                            type="button"
                            onClick={handleRestart}
                            className="min-h-[44px] px-5 py-2.5 text-[14px] font-bold rounded-[3px] bg-[#ed333c] hover:bg-[#fa4750] text-white transition-colors cursor-pointer"
                          >
                            Start another application
                          </button>
                        </div>
                      </div>
                    ) : step === 1 ? (
                      <div>
                        <h3
                          className="text-[24px] sm:text-[30px] font-bold text-[#131314] dark:text-white mb-2"
                          style={{ fontFamily: DISPLAY_FONT }}
                        >
                          Choose your ambassador track
                        </h3>
                        <p className="text-[13px] text-[#6B7280] dark:text-[#b4b6bf] mb-6">
                          Select the role you would like to apply for.
                        </p>
                        <div className="grid gap-3">
                          {TRACK_KEYS.map((k) => {
                            const r = ROLE_CONFIG[k];
                            const isActive = track === k;
                            return (
                              <button
                                key={k}
                                type="button"
                                onClick={() => handleSelectTrack(k)}
                                aria-pressed={isActive}
                                className={`flex items-center gap-4 p-4 sm:p-5 rounded-[4px] border text-left w-full cursor-pointer transition-colors ${
                                  isActive
                                    ? "border-[#ff534e] bg-[#E22B35]/10 dark:bg-[#302022]"
                                    : "border-[#D1D5DB] dark:border-[#3b3e47] bg-[#F9FAFB] dark:bg-[#1b1d23] hover:border-[#E22B35]/50"
                                }`}
                              >
                                <span className="w-11 h-11 shrink-0 grid place-items-center rounded-[4px] border border-[#E22B35]/40 dark:border-[#5b3536] bg-[#E22B35]/10 dark:bg-[#342224] text-[#E22B35] dark:text-[#ff7771] text-[20px]">
                                  {r.icon}
                                </span>
                                <span className="flex-1 min-w-0">
                                  <h4 className="text-[17px] sm:text-[18px] font-bold text-[#131314] dark:text-white mb-1">
                                    {r.name}
                                  </h4>
                                  <p className="text-[13px] sm:text-[14px] text-[#4B5563] dark:text-[#b4b6bf]">
                                    {r.scope} — {r.summary}
                                  </p>
                                </span>
                                <span
                                  className={`ml-auto w-[18px] h-[18px] rounded-full shrink-0 ${
                                    isActive
                                      ? "border-[5px] border-[#ed333c] bg-white dark:bg-[#17181c]"
                                      : "border border-[#9CA3AF] dark:border-[#777a85]"
                                  }`}
                                />
                              </button>
                            );
                          })}
                        </div>
                        <p className="text-[13px] text-[#6B7280] dark:text-[#b4b6bf] mt-4">
                          You can change tracks before submitting. Track-specific
                          answers may be reset.
                        </p>
                      </div>
                    ) : step === 5 && track ? (
                      <div>
                        <h3
                          className="text-[24px] sm:text-[30px] font-bold text-[#131314] dark:text-white mb-2"
                          style={{ fontFamily: DISPLAY_FONT }}
                        >
                          Review &amp; submit
                        </h3>
                        <p className="text-[13px] text-[#6B7280] dark:text-[#b4b6bf] mb-4">
                          Confirm your application before submitting. You can edit
                          any section.
                        </p>
                        <div className="rounded-[8px] border border-[#E22B35]/40 dark:border-[#71413e] bg-[#E22B35]/5 dark:bg-[#241b1e] text-[#131314] dark:text-[#f1d2cf] p-3.5 text-[13px] mb-4">
                          <b>{roleName}</b> — approval and territory assignment are
                          subject to DevRel review.
                        </div>
    
                        {[
                          { s: 2, name: stepsList[1] },
                          { s: 3, name: stepsList[2] },
                          { s: 4, name: stepsList[3] },
                        ].map((g) => (
                          <div
                            key={g.s}
                            className="rounded-[8px] border border-[#D1D5DB] dark:border-[#353741] bg-[#F9FAFB] dark:bg-[#101217] p-4 mt-3.5"
                          >
                            <div className="flex items-center justify-between mb-3">
                              <h4 className="text-[15px] font-bold text-[#131314] dark:text-white">
                                {g.name}
                              </h4>
                              <button
                                type="button"
                                onClick={() => {
                                  setStep(g.s);
                                  updateValue("privacy", false);
                                }}
                                className="px-3 py-1.5 text-[12px] font-semibold rounded-[3px] border border-[#D1D5DB] dark:border-[#4a4c55] text-[#131314] dark:text-white hover:bg-black/5 dark:hover:bg-[#262831] cursor-pointer"
                              >
                                Edit
                              </button>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {getFields(g.s)
                                .filter((f) => f.type !== "kpi")
                                .map((f) => {
                                  let val: unknown = values[f.id];
                                  if (f.type === "initiatives") {
                                    val = INITIATIVES.filter(
                                      ([key]) =>
                                        key === "mbc" ||
                                        Boolean(values["initiative_" + key])
                                    )
                                      .map((x) => x[1])
                                      .join(", ");
                                  } else if (f.type === "checks") {
                                    val = (
                                      (values.extraActivities as string[]) || []
                                    ).join(", ");
                                  } else if (f.type === "file") {
                                    val = uploadedFile?.name;
                                  } else if (f.type === "checkbox") {
                                    val = val
                                      ? "Acknowledged"
                                      : "Not acknowledged";
                                  } else if (f.type === "radio") {
                                    val =
                                      toOptions(f.opts.choices || []).find(
                                        (x) => x[0] === val
                                      )?.[1] || val;
                                  }
                                  return (
                                    <div
                                      key={f.id}
                                      className={`min-w-0 break-words ${
                                        f.full ? "sm:col-span-2" : ""
                                      }`}
                                    >
                                      <small className="block text-[11px] text-[#6B7280] dark:text-[#9da1ad]">
                                        {f.type === "checkbox"
                                          ? f.id === "agree"
                                            ? "Contribution agreement"
                                            : "Reward terms"
                                          : f.label}
                                      </small>
                                      <span className="text-[13px] text-[#131314] dark:text-[#e8e8ed]">
                                        {formatVal(f.id, val) || "Not provided"}
                                      </span>
                                    </div>
                                  );
                                })}
                            </div>
                          </div>
                        ))}
    
                        <div className="mt-4" data-field="privacy">
                          <label className="flex items-start gap-2.5 p-3 rounded-[4px] border border-[#D1D5DB] dark:border-[#373a45] bg-[#F9FAFB] dark:bg-[#1c1e25] text-[13px] cursor-pointer">
                            <input
                              id="privacy"
                              name="privacy"
                              type="checkbox"
                              checked={Boolean(values.privacy)}
                              onChange={(e) =>
                                updateValue("privacy", e.target.checked)
                              }
                              className="accent-[#ed333c] w-4 h-4 shrink-0 mt-0.5"
                            />
                            <span className="text-[#131314] dark:text-[#dbdce0]">
                              I agree that MST may review my application and contact
                              me about the ambassador program, subject to its
                              applicable privacy policy.{" "}
                              <span className="text-[#ed333c]">*</span>
                            </span>
                          </label>
                          {errors.privacy && (
                            <div
                              className="text-[#E22B35] dark:text-[#ff9892] text-[12px] mt-1"
                              role="alert"
                            >
                              {errors.privacy}
                            </div>
                          )}
                        </div>
    
                        {submitError && (
                          <div
                            className="mt-4 rounded-[8px] border border-[#E22B35] bg-[#E22B35]/10 text-[#E22B35] dark:text-[#ff9892] p-3.5 text-[13px]"
                            role="alert"
                          >
                            {submitError}
                          </div>
                        )}
                      </div>
                    ) : (
                      track && (
                        <div>
                          <h3
                            className="text-[24px] sm:text-[30px] font-bold text-[#131314] dark:text-white mb-2"
                            style={{ fontFamily: DISPLAY_FONT }}
                          >
                            {TITLES[step]?.[track]}
                          </h3>
                          <p className="text-[13px] text-[#6B7280] dark:text-[#b4b6bf] mb-6">
                            {DESCRIPTIONS[step]?.[track]}
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {getFields(step).map((f) => (
                              <div
                                key={f.id}
                                data-field={f.id}
                                className={`flex flex-col gap-1.5 min-w-0 ${
                                  f.full ? "sm:col-span-2" : ""
                                }`}
                              >
                                {f.type !== "checkbox" && (
                                  <label
                                    htmlFor={f.id}
                                    className="text-[13px] sm:text-[14px] font-bold text-[#131314] dark:text-[#e5e5e8]"
                                  >
                                    {f.label}
                                    {f.req && (
                                      <span className="text-[#ed333c]"> *</span>
                                    )}
                                  </label>
                                )}
                                {renderFieldControl(f)}
                                {f.opts.help && (
                                  <small className="text-[12px] text-[#6B7280] dark:text-[#a2a5af]">
                                    {f.opts.help}
                                  </small>
                                )}
                                {errors[f.id] && (
                                  <div
                                    className="text-[#E22B35] dark:text-[#ff9892] text-[12px]"
                                    role="alert"
                                  >
                                    {errors[f.id]}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )
                    )}
                  </div>
    
                  {!successId && (
                    <div className="px-5 sm:px-7 py-5 border-t border-black/10 dark:border-[#282a30] flex items-center justify-between gap-3">
                      <button
                        type="button"
                        disabled={step === 1}
                        onClick={() => setStep((s) => Math.max(1, s - 1))}
                        className="min-h-[44px] px-4 sm:px-5 py-2.5 text-[13px] sm:text-[14px] font-bold rounded-[3px] border border-[#D1D5DB] dark:border-[#4a4c55] text-[#131314] dark:text-white hover:bg-black/5 dark:hover:bg-[#262831] disabled:opacity-55 disabled:cursor-not-allowed transition-colors cursor-pointer"
                      >
                        Back
                      </button>
                      <span className="text-[13px] text-[#6B7280] dark:text-[#b4b6bf]">
                        {step} / 5
                      </span>
                      <button
                        type="submit"
                        disabled={(step === 1 && !track) || isSubmitting}
                        className="min-h-[44px] px-4 sm:px-6 py-2.5 text-[13px] sm:text-[14px] font-bold rounded-[3px] bg-[#ed333c] hover:bg-[#fa4750] text-white disabled:opacity-55 disabled:cursor-not-allowed transition-colors cursor-pointer"
                      >
                        {step === 5
                          ? isSubmitting
                            ? "Submitting..."
                            : "Submit application"
                          : "Continue →"}
                      </button>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>

      {/* ============================================================
          SECTION 4: PERFORMANCE STANDARDS (KPIs)
          ============================================================ */}
      {
      // <section className="w-full border-b border-black/10 dark:border-white/10 bg-[#EFEFEE] dark:bg-[#000000] py-16 sm:py-20 lg:py-28">
      //   <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
      //     <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
      //       <div>
      //         <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E22B35] mb-2">
      //           PERFORMANCE STANDARDS
      //         </p>
      //         <h2
      //           className="text-[30px] sm:text-[42px] font-black tracking-[-0.03em] leading-[1.08] text-[#131314] dark:text-white"
      //           style={{ fontFamily: DISPLAY_FONT }}
      //         >
      //           Key Performance Indicators
      //         </h2>
      //         <p className="mt-3 text-[15px] text-[#4B5563] dark:text-[#9AA3A6] max-w-[540px]">
      //           Monthly deliverables are the foundation of every ambassador&apos;s
      //           evaluation. Real execution. Real numbers. Real impact.
      //         </p>
      //       </div>
      //
      //       <div className="flex flex-wrap items-center gap-2 rounded-[8px] border border-black/10 dark:border-white/10 bg-white dark:bg-[#07080c] p-1.5 w-full lg:w-auto">
      //         {AMBASSADOR_PATHS.map((path) => {
      //           const Icon = getTabIcon(path.id);
      //           const selected = path.id === kpiTab;
      //           return (
      //             <button
      //               key={path.id}
      //               type="button"
      //               onClick={() => setKpiTab(path.id)}
      //               className={`flex-1 lg:flex-initial inline-flex items-center justify-center gap-2 rounded-[6px] px-3.5 sm:px-4 py-2 text-[12.5px] sm:text-[13px] font-semibold transition-colors cursor-pointer ${selected
      //                 ? "bg-[#E22B35] text-white"
      //                 : "text-[#4B5563] dark:text-[#9AA3A6] hover:text-[#131314] dark:hover:text-white"
      //                 }`}
      //             >
      //               <Icon className="w-3.5 h-3.5 shrink-0" />
      //               <span className="whitespace-nowrap">{path.tabLabel}</span>
      //             </button>
      //           );
      //         })}
      //       </div>
      //     </div>
      //
      //     <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
      //       {currentKpiPath.kpis.map((group) => {
      //         const Icon = group.icon;
      //         return (
      //           <div
      //             key={group.group}
      //             className="rounded-[6px] border border-[#D1D5DB] dark:border-[#1c1f26] bg-white dark:bg-[#07080c] p-6 sm:p-7"
      //           >
      //             <div className="flex items-center gap-3 pb-4 border-b border-black/10 dark:border-white/10">
      //               <span className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] bg-[#E22B35]/10 text-[#E22B35]">
      //                 <Icon className="w-4 h-4" />
      //               </span>
      //               <h3
      //                 className="text-[18px] font-bold text-[#131314] dark:text-white"
      //                 style={{ fontFamily: DISPLAY_FONT }}
      //               >
      //                 {group.group}
      //               </h3>
      //             </div>
      //
      //             <div className="mt-4 divide-y divide-black/5 dark:divide-white/[0.06]">
      //               {group.rows.map((row) => (
      //                 <div
      //                   key={row.metric}
      //                   className="py-3.5 flex items-center justify-between gap-4"
      //                 >
      //                   <span className="text-[13.5px] sm:text-[14px] text-[#4B5563] dark:text-[#C6CCCD]">
      //                     {row.metric}
      //                   </span>
      //                   <span className="shrink-0 font-mono text-[12px] font-semibold text-[#E22B35]">
      //                     {row.target}
      //                   </span>
      //                 </div>
      //               ))}
      //             </div>
      //           </div>
      //         );
      //       })}
      //     </div>
      //
      //     {/* Compensation Basis Banner */}
      //     <div className="mt-6 rounded-[6px] border border-[#D1D5DB] dark:border-[#1c1f26] bg-white dark:bg-[#07080c] px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      //       <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E22B35]">
      //         COMPENSATION BASED ON
      //       </span>
      //       <p className="font-mono text-[12px] sm:text-[12.5px] text-[#131314] dark:text-[#C6CCCD]">
      //         Execution Quality · Event Consistency · Community Growth ·
      //         Developer Ecosystem Impact · Leadership &amp; Reporting
      //       </p>
      //     </div>
      //   </div>
      // </section>
      }

      {/* ============================================================
          SECTION 5: EVALUATION SYSTEM (8-ITEM FRAMEWORK)
          ============================================================ */}
      <section className="w-full border-b border-black/10 dark:border-white/10 bg-[#E6E7E9] dark:bg-[#000000] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
          <div className="mb-10 sm:mb-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E22B35] mb-2">
              EVALUATION SYSTEM
            </p>
            <h2
              className="text-[30px] sm:text-[42px] font-black tracking-[-0.03em] leading-[1.08] text-[#131314] dark:text-white"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              Performance Framework
            </h2>
            <p className="mt-3 text-[15px] sm:text-[16px] text-[#4B5563] dark:text-[#9AA3A6] max-w-[540px]">
              We measure real impact across execution, ecosystem growth,
              leadership, and consistency.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {EVALUATION_FRAMEWORK.map((item) => (
              <div
                key={item.index}
                className="rounded-[6px] border border-[#D1D5DB] dark:border-[#1c1f26] bg-white dark:bg-[#07080c] p-6 transition-colors hover:border-[#E22B35]/60"
              >
                <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#E22B35]">
                  {item.index}
                </span>
                <h3
                  className="mt-3 text-[17px] sm:text-[18px] font-bold leading-[1.25] text-[#131314] dark:text-white"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  {item.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.55] text-[#4B5563] dark:text-[#9AA3A6]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 6: MANIFESTO BAND
          ============================================================ */}
      <section className="w-full border-b border-black/10 dark:border-white/10 bg-[#0A0B0F] text-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
          <div className="max-w-[900px]">
            <h2
              className="text-[28px] sm:text-[40px] lg:text-[46px] font-black tracking-[-0.03em] leading-[1.08] text-white"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              This is not a normal program.
            </h2>
            <p className="mt-4 text-[15.5px] sm:text-[18px] leading-[1.6] text-white/75">
              This is a real operational ecosystem designed to create builders,
              community leaders, ecosystem operators, developer networks, and
              regional Web3 infrastructure. Built on MST Blockchain.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2.5 sm:gap-3">
            {MANIFESTO_TAGS.map((tag) => (
              <span
                key={tag}
                className="rounded-[4px] border border-white/15 bg-white/[0.04] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white/90"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 7: WHAT YOU GET (BENEFITS & PERKS)
          ============================================================ */}
      <section className="w-full border-b border-black/10 dark:border-white/10 bg-[#EFEFEE] dark:bg-[#000000] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
          <div className="mb-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E22B35] mb-2">
              WHAT YOU GET
            </p>
            <h2
              className="text-[30px] sm:text-[42px] font-black tracking-[-0.03em] leading-[1.08] text-[#131314] dark:text-white"
              style={{ fontFamily: DISPLAY_FONT }}
            >
              Benefits &amp; Perks
            </h2>
            <p className="mt-3 text-[15px] sm:text-[16px] text-[#4B5563] dark:text-[#9AA3A6] max-w-[580px]">
              Two tiers of rewards foundational career builders and exclusive
              ecosystem privileges for high performers.
            </p>
          </div>

          {/* Tier 1: Career Building */}
          <div className="mb-14">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-6 border-b border-black/10 dark:border-white/10">
              <h3
                className="text-[20px] sm:text-[22px] font-bold text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                Career Building
              </h3>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6B7280] dark:text-[#8f96a3]">
                Foundation perks for every active ambassador
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {CAREER_PERKS.map((perk) => {
                const Icon = perk.icon;
                return (
                  <div
                    key={perk.title}
                    className="rounded-[6px] border border-[#D1D5DB] dark:border-[#1c1f26] bg-white dark:bg-[#07080c] p-6 sm:p-7"
                  >
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] bg-[#E22B35]/10 text-[#E22B35] mb-5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h4
                      className="text-[18px] font-bold text-[#131314] dark:text-white"
                      style={{ fontFamily: DISPLAY_FONT }}
                    >
                      {perk.title}
                    </h4>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6]">
                      {perk.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tier 2: Exclusive Perks */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-6 border-b border-black/10 dark:border-white/10">
              <h3
                className="text-[20px] sm:text-[22px] font-bold text-[#131314] dark:text-white"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                Exclusive Perks
              </h3>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E22B35]">
                High-impact privileges for top-performing ambassadors
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {EXCLUSIVE_PERKS.map((perk) => {
                const Icon = perk.icon;
                return (
                  <div
                    key={perk.title}
                    className="rounded-[6px] border border-[#E22B35]/30 dark:border-[#E22B35]/35 bg-white dark:bg-[#07080c] p-6 sm:p-7"
                  >
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] bg-[#E22B35] text-white mb-5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h4
                      className="text-[18px] font-bold text-[#131314] dark:text-white"
                      style={{ fontFamily: DISPLAY_FONT }}
                    >
                      {perk.title}
                    </h4>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6]">
                      {perk.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 8: CLOSING CTA + NEWSLETTER
          ============================================================ */}
      <AmbassadorCtaSection />
      <NewsletterSection />
    </main>
  );
}
