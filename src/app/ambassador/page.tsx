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

const DISPLAY_FONT =
  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif';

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

const DATA: { countries: [string, string][]; subdivisions: Record<string, [string, string][]>; } = {"countries":[["AF","Afghanistan"],["AL","Albania"],["DZ","Algeria"],["AS","American Samoa"],["AD","Andorra"],["AO","Angola"],["AI","Anguilla"],["AQ","Antarctica"],["AG","Antigua and Barbuda"],["AR","Argentina"],["AM","Armenia"],["AW","Aruba"],["AU","Australia"],["AT","Austria"],["AZ","Azerbaijan"],["BS","Bahamas"],["BH","Bahrain"],["BD","Bangladesh"],["BB","Barbados"],["BY","Belarus"],["BE","Belgium"],["BZ","Belize"],["BJ","Benin"],["BM","Bermuda"],["BT","Bhutan"],["BO","Bolivia"],["BQ","Bonaire, Sint Eustatius and Saba"],["BA","Bosnia and Herzegovina"],["BW","Botswana"],["BV","Bouvet Island"],["BR","Brazil"],["IO","British Indian Ocean Territory"],["BN","Brunei Darussalam"],["BG","Bulgaria"],["BF","Burkina Faso"],["BI","Burundi"],["CV","Cabo Verde"],["KH","Cambodia"],["CM","Cameroon"],["CA","Canada"],["KY","Cayman Islands"],["CF","Central African Republic"],["TD","Chad"],["CL","Chile"],["CN","China"],["CX","Christmas Island"],["CC","Cocos (Keeling) Islands"],["CO","Colombia"],["KM","Comoros"],["CG","Congo"],["CD","Congo, The Democratic Republic of the"],["CK","Cook Islands"],["CR","Costa Rica"],["HR","Croatia"],["CU","Cuba"],["CW","Curaçao"],["CY","Cyprus"],["CZ","Czechia"],["CI","Côte d'Ivoire"],["DK","Denmark"],["DJ","Djibouti"],["DM","Dominica"],["DO","Dominican Republic"],["EC","Ecuador"],["EG","Egypt"],["SV","El Salvador"],["GQ","Equatorial Guinea"],["ER","Eritrea"],["EE","Estonia"],["SZ","Eswatini"],["ET","Ethiopia"],["FK","Falkland Islands (Malvinas)"],["FO","Faroe Islands"],["FJ","Fiji"],["FI","Finland"],["FR","France"],["GF","French Guiana"],["PF","French Polynesia"],["TF","French Southern Territories"],["GA","Gabon"],["GM","Gambia"],["GE","Georgia"],["DE","Germany"],["GH","Ghana"],["GI","Gibraltar"],["GR","Greece"],["GL","Greenland"],["GD","Grenada"],["GP","Guadeloupe"],["GU","Guam"],["GT","Guatemala"],["GG","Guernsey"],["GN","Guinea"],["GW","Guinea-Bissau"],["GY","Guyana"],["HT","Haiti"],["HM","Heard Island and McDonald Islands"],["VA","Holy See (Vatican City State)"],["HN","Honduras"],["HK","Hong Kong"],["HU","Hungary"],["IS","Iceland"],["IN","India"],["ID","Indonesia"],["IR","Iran"],["IQ","Iraq"],["IE","Ireland"],["IM","Isle of Man"],["IL","Israel"],["IT","Italy"],["JM","Jamaica"],["JP","Japan"],["JE","Jersey"],["JO","Jordan"],["KZ","Kazakhstan"],["KE","Kenya"],["KI","Kiribati"],["KW","Kuwait"],["KG","Kyrgyzstan"],["LA","Laos"],["LV","Latvia"],["LB","Lebanon"],["LS","Lesotho"],["LR","Liberia"],["LY","Libya"],["LI","Liechtenstein"],["LT","Lithuania"],["LU","Luxembourg"],["MO","Macao"],["MG","Madagascar"],["MW","Malawi"],["MY","Malaysia"],["MV","Maldives"],["ML","Mali"],["MT","Malta"],["MH","Marshall Islands"],["MQ","Martinique"],["MR","Mauritania"],["MU","Mauritius"],["YT","Mayotte"],["MX","Mexico"],["FM","Micronesia, Federated States of"],["MD","Moldova"],["MC","Monaco"],["MN","Mongolia"],["ME","Montenegro"],["MS","Montserrat"],["MA","Morocco"],["MZ","Mozambique"],["MM","Myanmar"],["NA","Namibia"],["NR","Nauru"],["NP","Nepal"],["NL","Netherlands"],["NC","New Caledonia"],["NZ","New Zealand"],["NI","Nicaragua"],["NE","Niger"],["NG","Nigeria"],["NU","Niue"],["NF","Norfolk Island"],["KP","North Korea"],["MK","North Macedonia"],["MP","Northern Mariana Islands"],["NO","Norway"],["OM","Oman"],["PK","Pakistan"],["PW","Palau"],["PS","Palestine, State of"],["PA","Panama"],["PG","Papua New Guinea"],["PY","Paraguay"],["PE","Peru"],["PH","Philippines"],["PN","Pitcairn"],["PL","Poland"],["PT","Portugal"],["PR","Puerto Rico"],["QA","Qatar"],["RO","Romania"],["RU","Russian Federation"],["RW","Rwanda"],["RE","Réunion"],["BL","Saint Barthélemy"],["SH","Saint Helena, Ascension and Tristan da Cunha"],["KN","Saint Kitts and Nevis"],["LC","Saint Lucia"],["MF","Saint Martin (French part)"],["PM","Saint Pierre and Miquelon"],["VC","Saint Vincent and the Grenadines"],["WS","Samoa"],["SM","San Marino"],["ST","Sao Tome and Principe"],["SA","Saudi Arabia"],["SN","Senegal"],["RS","Serbia"],["SC","Seychelles"],["SL","Sierra Leone"],["SG","Singapore"],["SX","Sint Maarten (Dutch part)"],["SK","Slovakia"],["SI","Slovenia"],["SB","Solomon Islands"],["SO","Somalia"],["ZA","South Africa"],["GS","South Georgia and the South Sandwich Islands"],["KR","South Korea"],["SS","South Sudan"],["ES","Spain"],["LK","Sri Lanka"],["SD","Sudan"],["SR","Suriname"],["SJ","Svalbard and Jan Mayen"],["SE","Sweden"],["CH","Switzerland"],["SY","Syria"],["TW","Taiwan"],["TJ","Tajikistan"],["TZ","Tanzania"],["TH","Thailand"],["TL","Timor-Leste"],["TG","Togo"],["TK","Tokelau"],["TO","Tonga"],["TT","Trinidad and Tobago"],["TN","Tunisia"],["TM","Turkmenistan"],["TC","Turks and Caicos Islands"],["TV","Tuvalu"],["TR","Türkiye"],["UG","Uganda"],["UA","Ukraine"],["AE","United Arab Emirates"],["GB","United Kingdom"],["US","United States"],["UM","United States Minor Outlying Islands"],["UY","Uruguay"],["UZ","Uzbekistan"],["VU","Vanuatu"],["VE","Venezuela"],["VN","Vietnam"],["VG","Virgin Islands, British"],["VI","Virgin Islands, U.S."],["WF","Wallis and Futuna"],["EH","Western Sahara"],["YE","Yemen"],["ZM","Zambia"],["ZW","Zimbabwe"],["AX","Åland Islands"]],"subdivisions":{"AD":[["AD-07","Andorra la Vella"],["AD-02","Canillo"],["AD-03","Encamp"],["AD-08","Escaldes-Engordany"],["AD-04","La Massana"],["AD-05","Ordino"],["AD-06","Sant Julià de Lòria"]],"AE":[["AE-AZ","Abū Z̧aby"],["AE-FU","Al Fujayrah"],["AE-SH","Ash Shāriqah"],["AE-DU","Dubayy"],["AE-RK","Ra’s al Khaymah"],["AE-UQ","Umm al Qaywayn"],["AE-AJ","‘Ajmān"]],"AF":[["AF-BDS","Badakhshān"],["AF-BGL","Baghlān"],["AF-BAL","Balkh"],["AF-BDG","Bādghīs"],["AF-BAM","Bāmyān"],["AF-DAY","Dāykundī"],["AF-FRA","Farāh"],["AF-FYB","Fāryāb"],["AF-GHA","Ghaznī"],["AF-GHO","Ghōr"],["AF-HEL","Helmand"],["AF-HER","Herāt"],["AF-JOW","Jowzjān"],["AF-KAN","Kandahār"],["AF-KHO","Khōst"],["AF-KNR","Kunaṟ"],["AF-KDZ","Kunduz"],["AF-KAB","Kābul"],["AF-KAP","Kāpīsā"],["AF-LAG","Laghmān"],["AF-LOG","Lōgar"],["AF-NAN","Nangarhār"],["AF-NIM","Nīmrōz"],["AF-NUR","Nūristān"],["AF-PIA","Paktiyā"],["AF-PKA","Paktīkā"],["AF-PAN","Panjshayr"],["AF-PAR","Parwān"],["AF-SAM","Samangān"],["AF-SAR","Sar-e Pul"],["AF-TAK","Takhār"],["AF-URU","Uruzgān"],["AF-WAR","Wardak"],["AF-ZAB","Zābul"]],"AG":[["AG-10","Barbuda"],["AG-11","Redonda"],["AG-03","Saint George"],["AG-04","Saint John"],["AG-05","Saint Mary"],["AG-06","Saint Paul"],["AG-07","Saint Peter"],["AG-08","Saint Philip"]],"AL":[["AL-01","Berat"],["AL-09","Dibër"],["AL-02","Durrës"],["AL-03","Elbasan"],["AL-04","Fier"],["AL-05","Gjirokastër"],["AL-06","Korçë"],["AL-07","Kukës"],["AL-08","Lezhë"],["AL-10","Shkodër"],["AL-11","Tiranë"],["AL-12","Vlorë"]],"AM":[["AM-AG","Aragac̣otn"],["AM-AR","Ararat"],["AM-AV","Armavir"],["AM-ER","Erevan"],["AM-GR","Geġark'unik'"],["AM-KT","Kotayk'"],["AM-LO","Loṙi"],["AM-SU","Syunik'"],["AM-TV","Tavuš"],["AM-VD","Vayoć Jor"],["AM-SH","Širak"]],"AO":[["AO-BGO","Bengo"],["AO-BGU","Benguela"],["AO-BIE","Bié"],["AO-CAB","Cabinda"],["AO-CCU","Cuando Cubango"],["AO-CNO","Cuanza-Norte"],["AO-CUS","Cuanza-Sul"],["AO-CNN","Cunene"],["AO-HUA","Huambo"],["AO-HUI","Huíla"],["AO-LUA","Luanda"],["AO-LNO","Lunda-Norte"],["AO-LSU","Lunda-Sul"],["AO-MAL","Malange"],["AO-MOX","Moxico"],["AO-NAM","Namibe"],["AO-UIG","Uíge"],["AO-ZAI","Zaire"]],"AR":[["AR-B","Buenos Aires"],["AR-K","Catamarca"],["AR-H","Chaco"],["AR-U","Chubut"],["AR-C","Ciudad Autónoma de Buenos Aires"],["AR-W","Corrientes"],["AR-X","Córdoba"],["AR-E","Entre Ríos"],["AR-P","Formosa"],["AR-Y","Jujuy"],["AR-L","La Pampa"],["AR-F","La Rioja"],["AR-M","Mendoza"],["AR-N","Misiones"],["AR-Q","Neuquén"],["AR-R","Río Negro"],["AR-A","Salta"],["AR-J","San Juan"],["AR-D","San Luis"],["AR-Z","Santa Cruz"],["AR-S","Santa Fe"],["AR-G","Santiago del Estero"],["AR-V","Tierra del Fuego"],["AR-T","Tucumán"]],"AT":[["AT-1","Burgenland"],["AT-2","Kärnten"],["AT-3","Niederösterreich"],["AT-4","Oberösterreich"],["AT-5","Salzburg"],["AT-6","Steiermark"],["AT-7","Tirol"],["AT-8","Vorarlberg"],["AT-9","Wien"]],"AU":[["AU-ACT","Australian Capital Territory"],["AU-NSW","New South Wales"],["AU-NT","Northern Territory"],["AU-QLD","Queensland"],["AU-SA","South Australia"],["AU-TAS","Tasmania"],["AU-VIC","Victoria"],["AU-WA","Western Australia"]],"AZ":[["AZ-ABS","Abşeron"],["AZ-AST","Astara"],["AZ-AGC","Ağcabədi"],["AZ-AGM","Ağdam"],["AZ-AGS","Ağdaş"],["AZ-AGA","Ağstafa"],["AZ-AGU","Ağsu"],["AZ-BA","Bakı"],["AZ-BAL","Balakən"],["AZ-BEY","Beyləqan"],["AZ-BIL","Biləsuvar"],["AZ-BAR","Bərdə"],["AZ-CAB","Cəbrayıl"],["AZ-CAL","Cəlilabad"],["AZ-DAS","Daşkəsən"],["AZ-FUZ","Füzuli"],["AZ-GOR","Goranboy"],["AZ-GYG","Göygöl"],["AZ-GOY","Göyçay"],["AZ-GAD","Gədəbəy"],["AZ-GA","Gəncə"],["AZ-HAC","Hacıqabul"],["AZ-KUR","Kürdəmir"],["AZ-KAL","Kəlbəcər"],["AZ-LAC","Laçın"],["AZ-LER","Lerik"],["AZ-LA","Lənkəran"],["AZ-LAN","Lənkəran"],["AZ-MAS","Masallı"],["AZ-MI","Mingəçevir"],["AZ-NA","Naftalan"],["AZ-NX","Naxçıvan"],["AZ-NEF","Neftçala"],["AZ-OGU","Oğuz"],["AZ-QAX","Qax"],["AZ-QAZ","Qazax"],["AZ-QOB","Qobustan"],["AZ-QBA","Quba"],["AZ-QBI","Qubadlı"],["AZ-QUS","Qusar"],["AZ-QAB","Qəbələ"],["AZ-SAT","Saatlı"],["AZ-SAB","Sabirabad"],["AZ-SAL","Salyan"],["AZ-SMX","Samux"],["AZ-SIY","Siyəzən"],["AZ-SM","Sumqayıt"],["AZ-TOV","Tovuz"],["AZ-TAR","Tərtər"],["AZ-UCA","Ucar"],["AZ-XA","Xankəndi"],["AZ-XAC","Xaçmaz"],["AZ-XCI","Xocalı"],["AZ-XVD","Xocavənd"],["AZ-XIZ","Xızı"],["AZ-YAR","Yardımlı"],["AZ-YE","Yevlax"],["AZ-YEV","Yevlax"],["AZ-ZAQ","Zaqatala"],["AZ-ZAN","Zəngilan"],["AZ-ZAR","Zərdab"],["AZ-IMI","İmişli"],["AZ-ISM","İsmayıllı"],["AZ-SBN","Şabran"],["AZ-SMI","Şamaxı"],["AZ-SR","Şirvan"],["AZ-SUS","Şuşa"],["AZ-SA","Şəki"],["AZ-SAK","Şəki"],["AZ-SKR","Şəmkir"]],"BA":[["BA-BRC","Brčko distrikt"],["BA-BIH","Federacija Bosne i Hercegovine"],["BA-SRP","Republika Srpska"]],"BB":[["BB-01","Christ Church"],["BB-02","Saint Andrew"],["BB-03","Saint George"],["BB-04","Saint James"],["BB-05","Saint John"],["BB-06","Saint Joseph"],["BB-07","Saint Lucy"],["BB-08","Saint Michael"],["BB-09","Saint Peter"],["BB-10","Saint Philip"],["BB-11","Saint Thomas"]],"BD":[["BD-A","Barishal"],["BD-B","Chattogram"],["BD-C","Dhaka"],["BD-D","Khulna"],["BD-H","Mymensingh"],["BD-E","Rajshahi"],["BD-F","Rangpur"],["BD-G","Sylhet"]],"BE":[["BE-BRU","Bruxelles-Capitale, Région de"],["BE-VLG","Vlaams Gewest"],["BE-WAL","wallonne, Région"]],"BF":[["BF-01","Boucle du Mouhoun"],["BF-02","Cascades"],["BF-03","Centre"],["BF-04","Centre-Est"],["BF-05","Centre-Nord"],["BF-06","Centre-Ouest"],["BF-07","Centre-Sud"],["BF-08","Est"],["BF-09","Hauts-Bassins"],["BF-10","Nord"],["BF-11","Plateau-Central"],["BF-12","Sahel"],["BF-13","Sud-Ouest"]],"BG":[["BG-01","Blagoevgrad"],["BG-02","Burgas"],["BG-08","Dobrich"],["BG-07","Gabrovo"],["BG-26","Haskovo"],["BG-09","Kardzhali"],["BG-10","Kyustendil"],["BG-11","Lovech"],["BG-12","Montana"],["BG-13","Pazardzhik"],["BG-14","Pernik"],["BG-15","Pleven"],["BG-16","Plovdiv"],["BG-17","Razgrad"],["BG-18","Ruse"],["BG-27","Shumen"],["BG-19","Silistra"],["BG-20","Sliven"],["BG-21","Smolyan"],["BG-23","Sofia"],["BG-22","Sofia (stolitsa)"],["BG-24","Stara Zagora"],["BG-25","Targovishte"],["BG-03","Varna"],["BG-04","Veliko Tarnovo"],["BG-05","Vidin"],["BG-06","Vratsa"],["BG-28","Yambol"]],"BH":[["BH-14","Al Janūbīyah"],["BH-15","Al Muḩarraq"],["BH-13","Al ‘Āşimah"],["BH-17","Ash Shamālīyah"]],"BI":[["BI-BB","Bubanza"],["BI-BM","Bujumbura Mairie"],["BI-BL","Bujumbura Rural"],["BI-BR","Bururi"],["BI-CA","Cankuzo"],["BI-CI","Cibitoke"],["BI-GI","Gitega"],["BI-KR","Karuzi"],["BI-KY","Kayanza"],["BI-KI","Kirundo"],["BI-MA","Makamba"],["BI-MU","Muramvya"],["BI-MY","Muyinga"],["BI-MW","Mwaro"],["BI-NG","Ngozi"],["BI-RM","Rumonge"],["BI-RT","Rutana"],["BI-RY","Ruyigi"]],"BJ":[["BJ-AL","Alibori"],["BJ-AK","Atacora"],["BJ-AQ","Atlantique"],["BJ-BO","Borgou"],["BJ-CO","Collines"],["BJ-KO","Couffo"],["BJ-DO","Donga"],["BJ-LI","Littoral"],["BJ-MO","Mono"],["BJ-OU","Ouémé"],["BJ-PL","Plateau"],["BJ-ZO","Zou"]],"BN":[["BN-BE","Belait"],["BN-BM","Brunei-Muara"],["BN-TE","Temburong"],["BN-TU","Tutong"]],"BO":[["BO-H","Chuquisaca"],["BO-C","Cochabamba"],["BO-B","El Beni"],["BO-L","La Paz"],["BO-O","Oruro"],["BO-N","Pando"],["BO-P","Potosí"],["BO-S","Santa Cruz"],["BO-T","Tarija"]],"BQ":[["BQ-BO","Bonaire"],["BQ-SA","Saba"],["BQ-SE","Sint Eustatius"]],"BR":[["BR-AC","Acre"],["BR-AL","Alagoas"],["BR-AP","Amapá"],["BR-AM","Amazonas"],["BR-BA","Bahia"],["BR-CE","Ceará"],["BR-DF","Distrito Federal"],["BR-ES","Espírito Santo"],["BR-GO","Goiás"],["BR-MA","Maranhão"],["BR-MT","Mato Grosso"],["BR-MS","Mato Grosso do Sul"],["BR-MG","Minas Gerais"],["BR-PR","Paraná"],["BR-PB","Paraíba"],["BR-PA","Pará"],["BR-PE","Pernambuco"],["BR-PI","Piauí"],["BR-RN","Rio Grande do Norte"],["BR-RS","Rio Grande do Sul"],["BR-RJ","Rio de Janeiro"],["BR-RO","Rondônia"],["BR-RR","Roraima"],["BR-SC","Santa Catarina"],["BR-SE","Sergipe"],["BR-SP","São Paulo"],["BR-TO","Tocantins"]],"BS":[["BS-AK","Acklins"],["BS-BY","Berry Islands"],["BS-BI","Bimini"],["BS-BP","Black Point"],["BS-CI","Cat Island"],["BS-CO","Central Abaco"],["BS-CS","Central Andros"],["BS-CE","Central Eleuthera"],["BS-FP","City of Freeport"],["BS-CK","Crooked Island and Long Cay"],["BS-EG","East Grand Bahama"],["BS-EX","Exuma"],["BS-GC","Grand Cay"],["BS-HI","Harbour Island"],["BS-HT","Hope Town"],["BS-IN","Inagua"],["BS-LI","Long Island"],["BS-MC","Mangrove Cay"],["BS-MG","Mayaguana"],["BS-MI","Moore's Island"],["BS-NP","New Providence"],["BS-NO","North Abaco"],["BS-NS","North Andros"],["BS-NE","North Eleuthera"],["BS-RI","Ragged Island"],["BS-RC","Rum Cay"],["BS-SS","San Salvador"],["BS-SO","South Abaco"],["BS-SA","South Andros"],["BS-SE","South Eleuthera"],["BS-SW","Spanish Wells"],["BS-WG","West Grand Bahama"]],"BT":[["BT-33","Bumthang"],["BT-12","Chhukha"],["BT-22","Dagana"],["BT-GA","Gasa"],["BT-13","Haa"],["BT-44","Lhuentse"],["BT-42","Monggar"],["BT-11","Paro"],["BT-43","Pema Gatshel"],["BT-23","Punakha"],["BT-45","Samdrup Jongkhar"],["BT-14","Samtse"],["BT-31","Sarpang"],["BT-15","Thimphu"],["BT-TY","Trashi Yangtse"],["BT-41","Trashigang"],["BT-32","Trongsa"],["BT-21","Tsirang"],["BT-24","Wangdue Phodrang"],["BT-34","Zhemgang"]],"BW":[["BW-CE","Central"],["BW-CH","Chobe"],["BW-FR","Francistown"],["BW-GA","Gaborone"],["BW-GH","Ghanzi"],["BW-JW","Jwaneng"],["BW-KG","Kgalagadi"],["BW-KL","Kgatleng"],["BW-KW","Kweneng"],["BW-LO","Lobatse"],["BW-NE","North East"],["BW-NW","North West"],["BW-SP","Selibe Phikwe"],["BW-SE","South East"],["BW-SO","Southern"],["BW-ST","Sowa Town"]],"BY":[["BY-BR","Bresckaja voblasć"],["BY-HO","Gomel'skaja oblast'"],["BY-HM","Gorod Minsk"],["BY-HR","Grodnenskaja oblast'"],["BY-MA","Mahilioŭskaja voblasć"],["BY-MI","Minskaja oblast'"],["BY-VI","Viciebskaja voblasć"]],"BZ":[["BZ-BZ","Belize"],["BZ-CY","Cayo"],["BZ-CZL","Corozal"],["BZ-OW","Orange Walk"],["BZ-SC","Stann Creek"],["BZ-TOL","Toledo"]],"CA":[["CA-AB","Alberta"],["CA-BC","British Columbia"],["CA-MB","Manitoba"],["CA-NB","New Brunswick"],["CA-NL","Newfoundland and Labrador"],["CA-NT","Northwest Territories"],["CA-NS","Nova Scotia"],["CA-NU","Nunavut"],["CA-ON","Ontario"],["CA-PE","Prince Edward Island"],["CA-QC","Quebec"],["CA-SK","Saskatchewan"],["CA-YT","Yukon"]],"CD":[["CD-BU","Bas-Uélé"],["CD-HK","Haut-Katanga"],["CD-HL","Haut-Lomami"],["CD-HU","Haut-Uélé"],["CD-IT","Ituri"],["CD-KS","Kasaï"],["CD-KC","Kasaï Central"],["CD-KE","Kasaï Oriental"],["CD-KN","Kinshasa"],["CD-BC","Kongo Central"],["CD-KG","Kwango"],["CD-KL","Kwilu"],["CD-LO","Lomami"],["CD-LU","Lualaba"],["CD-MN","Mai-Ndombe"],["CD-MA","Maniema"],["CD-MO","Mongala"],["CD-NK","Nord-Kivu"],["CD-NU","Nord-Ubangi"],["CD-SA","Sankuru"],["CD-SK","Sud-Kivu"],["CD-SU","Sud-Ubangi"],["CD-TA","Tanganyika"],["CD-TO","Tshopo"],["CD-TU","Tshuapa"],["CD-EQ","Équateur"]],"CF":[["CF-BB","Bamingui-Bangoran"],["CF-BGF","Bangui"],["CF-BK","Basse-Kotto"],["CF-KB","Gribingui"],["CF-HM","Haut-Mbomou"],["CF-HK","Haute-Kotto"],["CF-HS","Haute-Sangha / Mambéré-Kadéï"],["CF-KG","Kémo-Gribingui"],["CF-LB","Lobaye"],["CF-MB","Mbomou"],["CF-NM","Nana-Mambéré"],["CF-MP","Ombella-Mpoko"],["CF-UK","Ouaka"],["CF-AC","Ouham"],["CF-OP","Ouham-Pendé"],["CF-SE","Sangha"],["CF-VK","Vakaga"]],"CG":[["CG-11","Bouenza"],["CG-BZV","Brazzaville"],["CG-8","Cuvette"],["CG-15","Cuvette-Ouest"],["CG-5","Kouilou"],["CG-7","Likouala"],["CG-2","Lékoumou"],["CG-9","Niari"],["CG-14","Plateaux"],["CG-16","Pointe-Noire"],["CG-12","Pool"],["CG-13","Sangha"]],"CH":[["CH-AG","Aargau"],["CH-AR","Appenzell Ausserrhoden"],["CH-AI","Appenzell Innerrhoden"],["CH-BL","Basel-Landschaft"],["CH-BS","Basel-Stadt"],["CH-BE","Berne"],["CH-FR","Fribourg"],["CH-GE","Genève"],["CH-GL","Glarus"],["CH-GR","Graubünden"],["CH-JU","Jura"],["CH-LU","Luzern"],["CH-NE","Neuchâtel"],["CH-NW","Nidwalden"],["CH-OW","Obwalden"],["CH-SG","Sankt Gallen"],["CH-SH","Schaffhausen"],["CH-SZ","Schwyz"],["CH-SO","Solothurn"],["CH-TG","Thurgau"],["CH-TI","Ticino"],["CH-UR","Uri"],["CH-VS","Valais"],["CH-VD","Vaud"],["CH-ZG","Zug"],["CH-ZH","Zürich"]],"CI":[["CI-AB","Abidjan"],["CI-BS","Bas-Sassandra"],["CI-CM","Comoé"],["CI-DN","Denguélé"],["CI-GD","Gôh-Djiboua"],["CI-LC","Lacs"],["CI-LG","Lagunes"],["CI-MG","Montagnes"],["CI-SM","Sassandra-Marahoué"],["CI-SV","Savanes"],["CI-VB","Vallée du Bandama"],["CI-WR","Woroba"],["CI-YM","Yamoussoukro"],["CI-ZZ","Zanzan"]],"CL":[["CL-AI","Aisén del General Carlos Ibañez del Campo"],["CL-AN","Antofagasta"],["CL-AP","Arica y Parinacota"],["CL-AT","Atacama"],["CL-BI","Biobío"],["CL-CO","Coquimbo"],["CL-AR","La Araucanía"],["CL-LI","Libertador General Bernardo O'Higgins"],["CL-LL","Los Lagos"],["CL-LR","Los Ríos"],["CL-MA","Magallanes"],["CL-ML","Maule"],["CL-RM","Región Metropolitana de Santiago"],["CL-TA","Tarapacá"],["CL-VS","Valparaíso"],["CL-NB","Ñuble"]],"CM":[["CM-AD","Adamaoua"],["CM-CE","Centre"],["CM-ES","East"],["CM-EN","Far North"],["CM-LT","Littoral"],["CM-NO","North"],["CM-NW","North-West"],["CM-SU","South"],["CM-SW","South-West"],["CM-OU","West"]],"CN":[["CN-AH","Anhui Sheng"],["CN-BJ","Beijing Shi"],["CN-CQ","Chongqing Shi"],["CN-FJ","Fujian Sheng"],["CN-GS","Gansu Sheng"],["CN-GD","Guangdong Sheng"],["CN-GX","Guangxi Zhuangzu Zizhiqu"],["CN-GZ","Guizhou Sheng"],["CN-HI","Hainan Sheng"],["CN-HE","Hebei Sheng"],["CN-HL","Heilongjiang Sheng"],["CN-HA","Henan Sheng"],["CN-HK","Hong Kong SAR"],["CN-HB","Hubei Sheng"],["CN-HN","Hunan Sheng"],["CN-JS","Jiangsu Sheng"],["CN-JX","Jiangxi Sheng"],["CN-JL","Jilin Sheng"],["CN-LN","Liaoning Sheng"],["CN-MO","Macao SAR"],["CN-NM","Nei Mongol Zizhiqu"],["CN-NX","Ningxia Huizu Zizhiqu"],["CN-QH","Qinghai Sheng"],["CN-SN","Shaanxi Sheng"],["CN-SD","Shandong Sheng"],["CN-SH","Shanghai Shi"],["CN-SX","Shanxi Sheng"],["CN-SC","Sichuan Sheng"],["CN-TW","Taiwan Sheng"],["CN-TJ","Tianjin Shi"],["CN-XJ","Xinjiang Uygur Zizhiqu"],["CN-XZ","Xizang Zizhiqu"],["CN-YN","Yunnan Sheng"],["CN-ZJ","Zhejiang Sheng"]],"CO":[["CO-AMA","Amazonas"],["CO-ANT","Antioquia"],["CO-ARA","Arauca"],["CO-ATL","Atlántico"],["CO-BOL","Bolívar"],["CO-BOY","Boyacá"],["CO-CAL","Caldas"],["CO-CAQ","Caquetá"],["CO-CAS","Casanare"],["CO-CAU","Cauca"],["CO-CES","Cesar"],["CO-CHO","Chocó"],["CO-CUN","Cundinamarca"],["CO-COR","Córdoba"],["CO-DC","Distrito Capital de Bogotá"],["CO-GUA","Guainía"],["CO-GUV","Guaviare"],["CO-HUI","Huila"],["CO-LAG","La Guajira"],["CO-MAG","Magdalena"],["CO-MET","Meta"],["CO-NAR","Nariño"],["CO-NSA","Norte de Santander"],["CO-PUT","Putumayo"],["CO-QUI","Quindío"],["CO-RIS","Risaralda"],["CO-SAP","San Andrés, Providencia y Santa Catalina"],["CO-SAN","Santander"],["CO-SUC","Sucre"],["CO-TOL","Tolima"],["CO-VAC","Valle del Cauca"],["CO-VAU","Vaupés"],["CO-VID","Vichada"]],"CR":[["CR-A","Alajuela"],["CR-C","Cartago"],["CR-G","Guanacaste"],["CR-H","Heredia"],["CR-L","Limón"],["CR-P","Puntarenas"],["CR-SJ","San José"]],"CU":[["CU-15","Artemisa"],["CU-09","Camagüey"],["CU-08","Ciego de Ávila"],["CU-06","Cienfuegos"],["CU-12","Granma"],["CU-14","Guantánamo"],["CU-11","Holguín"],["CU-99","Isla de la Juventud"],["CU-03","La Habana"],["CU-10","Las Tunas"],["CU-04","Matanzas"],["CU-16","Mayabeque"],["CU-01","Pinar del Río"],["CU-07","Sancti Spíritus"],["CU-13","Santiago de Cuba"],["CU-05","Villa Clara"]],"CV":[["CV-B","Ilhas de Barlavento"],["CV-S","Ilhas de Sotavento"]],"CY":[["CY-04","Ammochostos"],["CY-05","Baf"],["CY-06","Girne"],["CY-03","Larnaka"],["CY-01","Lefkosia"],["CY-02","Lemesos"]],"CZ":[["CZ-64","Jihomoravský kraj"],["CZ-31","Jihočeský kraj"],["CZ-41","Karlovarský kraj"],["CZ-63","Kraj Vysočina"],["CZ-52","Královéhradecký kraj"],["CZ-51","Liberecký kraj"],["CZ-80","Moravskoslezský kraj"],["CZ-71","Olomoucký kraj"],["CZ-53","Pardubický kraj"],["CZ-32","Plzeňský kraj"],["CZ-10","Praha, Hlavní město"],["CZ-20","Středočeský kraj"],["CZ-72","Zlínský kraj"],["CZ-42","Ústecký kraj"]],"DE":[["DE-BW","Baden-Württemberg"],["DE-BY","Bayern"],["DE-BE","Berlin"],["DE-BB","Brandenburg"],["DE-HB","Bremen"],["DE-HH","Hamburg"],["DE-HE","Hessen"],["DE-MV","Mecklenburg-Vorpommern"],["DE-NI","Niedersachsen"],["DE-NW","Nordrhein-Westfalen"],["DE-RP","Rheinland-Pfalz"],["DE-SL","Saarland"],["DE-SN","Sachsen"],["DE-ST","Sachsen-Anhalt"],["DE-SH","Schleswig-Holstein"],["DE-TH","Thüringen"]],"DJ":[["DJ-AS","Ali Sabieh"],["DJ-AR","Arta"],["DJ-DI","Dikhil"],["DJ-DJ","Djibouti"],["DJ-OB","Obock"],["DJ-TA","Tadjourah"]],"DK":[["DK-84","Hovedstaden"],["DK-82","Midtjylland"],["DK-81","Nordjylland"],["DK-85","Sjælland"],["DK-83","Syddanmark"]],"DM":[["DM-02","Saint Andrew"],["DM-03","Saint David"],["DM-04","Saint George"],["DM-05","Saint John"],["DM-06","Saint Joseph"],["DM-07","Saint Luke"],["DM-08","Saint Mark"],["DM-09","Saint Patrick"],["DM-10","Saint Paul"],["DM-11","Saint Peter"]],"DO":[["DO-33","Cibao Nordeste"],["DO-34","Cibao Noroeste"],["DO-35","Cibao Norte"],["DO-36","Cibao Sur"],["DO-37","El Valle"],["DO-38","Enriquillo"],["DO-39","Higuamo"],["DO-40","Ozama"],["DO-41","Valdesia"],["DO-42","Yuma"]],"DZ":[["DZ-01","Adrar"],["DZ-16","Alger"],["DZ-23","Annaba"],["DZ-44","Aïn Defla"],["DZ-46","Aïn Témouchent"],["DZ-05","Batna"],["DZ-07","Biskra"],["DZ-09","Blida"],["DZ-50","Bordj Badji Mokhtar"],["DZ-34","Bordj Bou Arréridj"],["DZ-10","Bouira"],["DZ-35","Boumerdès"],["DZ-08","Béchar"],["DZ-06","Béjaïa"],["DZ-52","Béni Abbès"],["DZ-02","Chlef"],["DZ-25","Constantine"],["DZ-56","Djanet"],["DZ-17","Djelfa"],["DZ-32","El Bayadh"],["DZ-57","El Meghaier"],["DZ-58","El Meniaa"],["DZ-39","El Oued"],["DZ-36","El Tarf"],["DZ-47","Ghardaïa"],["DZ-24","Guelma"],["DZ-33","Illizi"],["DZ-54","In Guezzam"],["DZ-53","In Salah"],["DZ-18","Jijel"],["DZ-40","Khenchela"],["DZ-03","Laghouat"],["DZ-28","M'sila"],["DZ-29","Mascara"],["DZ-43","Mila"],["DZ-27","Mostaganem"],["DZ-26","Médéa"],["DZ-45","Naama"],["DZ-31","Oran"],["DZ-30","Ouargla"],["DZ-51","Ouled Djellal"],["DZ-04","Oum el Bouaghi"],["DZ-48","Relizane"],["DZ-20","Saïda"],["DZ-22","Sidi Bel Abbès"],["DZ-21","Skikda"],["DZ-41","Souk Ahras"],["DZ-19","Sétif"],["DZ-11","Tamanrasset"],["DZ-14","Tiaret"],["DZ-49","Timimoun"],["DZ-37","Tindouf"],["DZ-42","Tipaza"],["DZ-38","Tissemsilt"],["DZ-15","Tizi Ouzou"],["DZ-13","Tlemcen"],["DZ-55","Touggourt"],["DZ-12","Tébessa"]],"EC":[["EC-A","Azuay"],["EC-B","Bolívar"],["EC-C","Carchi"],["EC-F","Cañar"],["EC-H","Chimborazo"],["EC-X","Cotopaxi"],["EC-O","El Oro"],["EC-E","Esmeraldas"],["EC-W","Galápagos"],["EC-G","Guayas"],["EC-I","Imbabura"],["EC-L","Loja"],["EC-R","Los Ríos"],["EC-M","Manabí"],["EC-S","Morona Santiago"],["EC-N","Napo"],["EC-D","Orellana"],["EC-Y","Pastaza"],["EC-P","Pichincha"],["EC-SE","Santa Elena"],["EC-SD","Santo Domingo de los Tsáchilas"],["EC-U","Sucumbíos"],["EC-T","Tungurahua"],["EC-Z","Zamora Chinchipe"]],"EE":[["EE-37","Harjumaa"],["EE-39","Hiiumaa"],["EE-45","Ida-Virumaa"],["EE-52","Järvamaa"],["EE-50","Jõgevamaa"],["EE-60","Lääne-Virumaa"],["EE-56","Läänemaa"],["EE-68","Pärnumaa"],["EE-64","Põlvamaa"],["EE-71","Raplamaa"],["EE-74","Saaremaa"],["EE-79","Tartumaa"],["EE-81","Valgamaa"],["EE-84","Viljandimaa"],["EE-87","Võrumaa"]],"EG":[["EG-DK","Ad Daqahlīyah"],["EG-BA","Al Baḩr al Aḩmar"],["EG-BH","Al Buḩayrah"],["EG-FYM","Al Fayyūm"],["EG-GH","Al Gharbīyah"],["EG-ALX","Al Iskandarīyah"],["EG-IS","Al Ismā'īlīyah"],["EG-GZ","Al Jīzah"],["EG-MN","Al Minyā"],["EG-MNF","Al Minūfīyah"],["EG-KB","Al Qalyūbīyah"],["EG-C","Al Qāhirah"],["EG-LX","Al Uqşur"],["EG-WAD","Al Wādī al Jadīd"],["EG-SUZ","As Suways"],["EG-SHR","Ash Sharqīyah"],["EG-ASN","Aswān"],["EG-AST","Asyūţ"],["EG-BNS","Banī Suwayf"],["EG-PTS","Būr Sa‘īd"],["EG-DT","Dumyāţ"],["EG-JS","Janūb Sīnā'"],["EG-KFS","Kafr ash Shaykh"],["EG-MT","Maţrūḩ"],["EG-KN","Qinā"],["EG-SIN","Shamāl Sīnā'"],["EG-SHG","Sūhāj"]],"ER":[["ER-MA","Al Awsaţ"],["ER-DU","Al Janūbī"],["ER-AN","Ansabā"],["ER-DK","Debubawi K’eyyĭḥ Baḥri"],["ER-GB","Gash-Barka"],["ER-SK","Semienawi K’eyyĭḥ Baḥri"]],"ES":[["ES-AN","Andalucía"],["ES-AR","Aragón"],["ES-AS","Asturias, Principado de"],["ES-CN","Canarias"],["ES-CB","Cantabria"],["ES-CL","Castilla y León"],["ES-CM","Castilla-La Mancha"],["ES-CT","Catalunya [Cataluña]"],["ES-CE","Ceuta"],["ES-PV","Euskal Herria"],["ES-EX","Extremadura"],["ES-GA","Galicia [Galicia]"],["ES-IB","Illes Balears [Islas Baleares]"],["ES-RI","La Rioja"],["ES-MD","Madrid, Comunidad de"],["ES-ML","Melilla"],["ES-MC","Murcia, Región de"],["ES-NC","Nafarroako Foru Komunitatea*"],["ES-VC","Valenciana, Comunidad"]],"ET":[["ET-AA","Addis Ababa"],["ET-AF","Afar"],["ET-AM","Amara"],["ET-BE","Benshangul-Gumaz"],["ET-DD","Dire Dawa"],["ET-GA","Gambela Peoples"],["ET-HA","Harari People"],["ET-OR","Oromia"],["ET-SI","Sidama"],["ET-SO","Somali"],["ET-SN","Southern Nations, Nationalities and Peoples"],["ET-SW","Southwest Ethiopia Peoples"],["ET-TI","Tigrai"]],"FI":[["FI-02","Etelä-Karjala"],["FI-03","Etelä-Pohjanmaa"],["FI-04","Etelä-Savo"],["FI-05","Kainuu"],["FI-06","Kanta-Häme"],["FI-07","Keski-Pohjanmaa"],["FI-08","Keski-Suomi"],["FI-09","Kymenlaakso"],["FI-01","Landskapet Åland"],["FI-10","Lappi"],["FI-11","Pirkanmaa"],["FI-12","Pohjanmaa"],["FI-13","Pohjois-Karjala"],["FI-14","Pohjois-Pohjanmaa"],["FI-15","Pohjois-Savo"],["FI-16","Päijät-Häme"],["FI-17","Satakunta"],["FI-18","Uusimaa"],["FI-19","Varsinais-Suomi"]],"FJ":[["FJ-C","Central"],["FJ-E","Eastern"],["FJ-N","Northern"],["FJ-R","Rotuma"],["FJ-W","Western"]],"FM":[["FM-TRK","Chuuk"],["FM-KSA","Kosrae"],["FM-PNI","Pohnpei"],["FM-YAP","Yap"]],"FR":[["FR-ARA","Auvergne-Rhône-Alpes"],["FR-BFC","Bourgogne-Franche-Comté"],["FR-BRE","Bretagne"],["FR-CVL","Centre-Val de Loire"],["FR-CP","Clipperton"],["FR-20R","Corse"],["FR-GES","Grand-Est"],["FR-971","Guadeloupe"],["FR-973","Guyane (française)"],["FR-HDF","Hauts-de-France"],["FR-974","La Réunion"],["FR-972","Martinique"],["FR-976","Mayotte"],["FR-NOR","Normandie"],["FR-NAQ","Nouvelle-Aquitaine"],["FR-NC","Nouvelle-Calédonie"],["FR-OCC","Occitanie"],["FR-PDL","Pays-de-la-Loire"],["FR-PF","Polynésie française"],["FR-PAC","Provence-Alpes-Côte-d’Azur"],["FR-BL","Saint-Barthélemy"],["FR-MF","Saint-Martin"],["FR-PM","Saint-Pierre-et-Miquelon"],["FR-TF","Terres australes françaises"],["FR-WF","Wallis-et-Futuna"],["FR-IDF","Île-de-France"]],"GA":[["GA-1","Estuaire"],["GA-2","Haut-Ogooué"],["GA-3","Moyen-Ogooué"],["GA-4","Ngounié"],["GA-5","Nyanga"],["GA-6","Ogooué-Ivindo"],["GA-7","Ogooué-Lolo"],["GA-8","Ogooué-Maritime"],["GA-9","Woleu-Ntem"]],"GB":[["GB-ENG","England"],["GB-NIR","Northern Ireland"],["GB-SCT","Scotland"],["GB-WLS","Wales [Cymru GB-CYM]"]],"GD":[["GD-01","Saint Andrew"],["GD-02","Saint David"],["GD-03","Saint George"],["GD-04","Saint John"],["GD-05","Saint Mark"],["GD-06","Saint Patrick"],["GD-10","Southern Grenadine Islands"]],"GE":[["GE-AB","Abkhazia"],["GE-AJ","Ajaria"],["GE-GU","Guria"],["GE-IM","Imereti"],["GE-KA","K'akheti"],["GE-KK","Kvemo Kartli"],["GE-MM","Mtskheta-Mtianeti"],["GE-RL","Rach'a-Lechkhumi-Kvemo Svaneti"],["GE-SZ","Samegrelo-Zemo Svaneti"],["GE-SJ","Samtskhe-Javakheti"],["GE-SK","Shida Kartli"],["GE-TB","Tbilisi"]],"GH":[["GH-AF","Ahafo"],["GH-AH","Ashanti"],["GH-BO","Bono"],["GH-BE","Bono East"],["GH-CP","Central"],["GH-EP","Eastern"],["GH-AA","Greater Accra"],["GH-NE","North East"],["GH-NP","Northern"],["GH-OT","Oti"],["GH-SV","Savannah"],["GH-UE","Upper East"],["GH-UW","Upper West"],["GH-TV","Volta"],["GH-WP","Western"],["GH-WN","Western North"]],"GL":[["GL-AV","Avannaata Kommunia"],["GL-KU","Kommune Kujalleq"],["GL-QT","Kommune Qeqertalik"],["GL-SM","Kommuneqarfik Sermersooq"],["GL-QE","Qeqqata Kommunia"]],"GM":[["GM-B","Banjul"],["GM-M","Central River"],["GM-L","Lower River"],["GM-N","North Bank"],["GM-U","Upper River"],["GM-W","Western"]],"GN":[["GN-B","Boké"],["GN-C","Conakry"],["GN-F","Faranah"],["GN-K","Kankan"],["GN-D","Kindia"],["GN-L","Labé"],["GN-M","Mamou"],["GN-N","Nzérékoré"]],"GQ":[["GQ-C","Région Continentale"],["GQ-I","Région Insulaire"]],"GR":[["GR-A","Anatolikí Makedonía kai Thráki"],["GR-I","Attikí"],["GR-G","Dytikí Elláda"],["GR-C","Dytikí Makedonía"],["GR-F","Ionía Nísia"],["GR-B","Kentrikí Makedonía"],["GR-M","Kríti"],["GR-L","Nótio Aigaío"],["GR-J","Pelopónnisos"],["GR-H","Stereá Elláda"],["GR-E","Thessalía"],["GR-K","Vóreio Aigaío"],["GR-69","Ágion Óros"],["GR-D","Ípeiros"]],"GT":[["GT-16","Alta Verapaz"],["GT-15","Baja Verapaz"],["GT-04","Chimaltenango"],["GT-20","Chiquimula"],["GT-02","El Progreso"],["GT-05","Escuintla"],["GT-01","Guatemala"],["GT-13","Huehuetenango"],["GT-18","Izabal"],["GT-21","Jalapa"],["GT-22","Jutiapa"],["GT-17","Petén"],["GT-09","Quetzaltenango"],["GT-14","Quiché"],["GT-11","Retalhuleu"],["GT-03","Sacatepéquez"],["GT-12","San Marcos"],["GT-06","Santa Rosa"],["GT-07","Sololá"],["GT-10","Suchitepéquez"],["GT-08","Totonicapán"],["GT-19","Zacapa"]],"GW":[["GW-BS","Bissau"],["GW-L","Leste"],["GW-N","Norte"],["GW-S","Sul"]],"GY":[["GY-BA","Barima-Waini"],["GY-CU","Cuyuni-Mazaruni"],["GY-DE","Demerara-Mahaica"],["GY-EB","East Berbice-Corentyne"],["GY-ES","Essequibo Islands-West Demerara"],["GY-MA","Mahaica-Berbice"],["GY-PM","Pomeroon-Supenaam"],["GY-PT","Potaro-Siparuni"],["GY-UD","Upper Demerara-Berbice"],["GY-UT","Upper Takutu-Upper Essequibo"]],"HN":[["HN-AT","Atlántida"],["HN-CH","Choluteca"],["HN-CL","Colón"],["HN-CM","Comayagua"],["HN-CP","Copán"],["HN-CR","Cortés"],["HN-EP","El Paraíso"],["HN-FM","Francisco Morazán"],["HN-GD","Gracias a Dios"],["HN-IN","Intibucá"],["HN-IB","Islas de la Bahía"],["HN-LP","La Paz"],["HN-LE","Lempira"],["HN-OC","Ocotepeque"],["HN-OL","Olancho"],["HN-SB","Santa Bárbara"],["HN-VA","Valle"],["HN-YO","Yoro"]],"HR":[["HR-07","Bjelovarsko-bilogorska županija"],["HR-12","Brodsko-posavska županija"],["HR-19","Dubrovačko-neretvanska županija"],["HR-21","Grad Zagreb"],["HR-18","Istarska županija"],["HR-04","Karlovačka županija"],["HR-06","Koprivničko-križevačka županija"],["HR-02","Krapinsko-zagorska županija"],["HR-09","Ličko-senjska županija"],["HR-20","Međimurska županija"],["HR-14","Osječko-baranjska županija"],["HR-11","Požeško-slavonska županija"],["HR-08","Primorsko-goranska županija"],["HR-03","Sisačko-moslavačka županija"],["HR-17","Splitsko-dalmatinska županija"],["HR-05","Varaždinska županija"],["HR-10","Virovitičko-podravska županija"],["HR-16","Vukovarsko-srijemska županija"],["HR-13","Zadarska županija"],["HR-01","Zagrebačka županija"],["HR-15","Šibensko-kninska županija"]],"HT":[["HT-AR","Artibonite"],["HT-CE","Centre"],["HT-GA","Grande’Anse"],["HT-NI","Nippes"],["HT-ND","Nord"],["HT-NE","Nord-Est"],["HT-NO","Nord-Ouest"],["HT-OU","Ouest"],["HT-SD","Sud"],["HT-SE","Sud-Est"]],"HU":[["HU-BA","Baranya"],["HU-BZ","Borsod-Abaúj-Zemplén"],["HU-BU","Budapest"],["HU-BK","Bács-Kiskun"],["HU-BE","Békés"],["HU-BC","Békéscsaba"],["HU-CS","Csongrád-Csanád"],["HU-DE","Debrecen"],["HU-DU","Dunaújváros"],["HU-EG","Eger"],["HU-FE","Fejér"],["HU-GY","Győr"],["HU-GS","Győr-Moson-Sopron"],["HU-HB","Hajdú-Bihar"],["HU-HE","Heves"],["HU-HV","Hódmezővásárhely"],["HU-JN","Jász-Nagykun-Szolnok"],["HU-KV","Kaposvár"],["HU-KM","Kecskemét"],["HU-KE","Komárom-Esztergom"],["HU-MI","Miskolc"],["HU-NK","Nagykanizsa"],["HU-NY","Nyíregyháza"],["HU-NO","Nógrád"],["HU-PE","Pest"],["HU-PS","Pécs"],["HU-ST","Salgótarján"],["HU-SO","Somogy"],["HU-SN","Sopron"],["HU-SZ","Szabolcs-Szatmár-Bereg"],["HU-SD","Szeged"],["HU-SS","Szekszárd"],["HU-SK","Szolnok"],["HU-SH","Szombathely"],["HU-SF","Székesfehérvár"],["HU-TB","Tatabánya"],["HU-TO","Tolna"],["HU-VA","Vas"],["HU-VE","Veszprém"],["HU-VM","Veszprém"],["HU-ZA","Zala"],["HU-ZE","Zalaegerszeg"],["HU-ER","Érd"]],"ID":[["ID-JW","Jawa"],["ID-KA","Kalimantan"],["ID-ML","Maluku"],["ID-NU","Nusa Tenggara"],["ID-PP","Papua"],["ID-SL","Sulawesi"],["ID-SM","Sumatera"]],"IE":[["IE-C","Connaught"],["IE-L","Leinster"],["IE-M","Munster"],["IE-U","Ulster"]],"IL":[["IL-M","Al Awsaţ"],["IL-D","Al Janūbī"],["IL-JM","Al Quds"],["IL-Z","Ash Shamālī"],["IL-HA","H̱efa"],["IL-TA","Tall Abīb"]],"IN":[["IN-AN","Andaman and Nicobar Islands"],["IN-AP","Andhra Pradesh"],["IN-AR","Arunāchal Pradesh"],["IN-AS","Assam"],["IN-BR","Bihār"],["IN-CH","Chandīgarh"],["IN-CG","Chhattīsgarh"],["IN-DL","Delhi"],["IN-DH","Dādra and Nagar Haveli and Damān and Diu"],["IN-GA","Goa"],["IN-GJ","Gujarāt"],["IN-HR","Haryāna"],["IN-HP","Himāchal Pradesh"],["IN-JK","Jammu and Kashmīr"],["IN-JH","Jhārkhand"],["IN-KA","Karnātaka"],["IN-KL","Kerala"],["IN-LA","Ladākh"],["IN-LD","Lakshadweep"],["IN-MP","Madhya Pradesh"],["IN-MH","Mahārāshtra"],["IN-MN","Manipur"],["IN-ML","Meghālaya"],["IN-MZ","Mizoram"],["IN-NL","Nāgāland"],["IN-OD","Odisha"],["IN-PY","Puducherry"],["IN-PB","Punjab"],["IN-RJ","Rājasthān"],["IN-SK","Sikkim"],["IN-TN","Tamil Nādu"],["IN-TS","Telangāna"],["IN-TR","Tripura"],["IN-UP","Uttar Pradesh"],["IN-UK","Uttarākhand"],["IN-WB","West Bengal"]],"IQ":[["IQ-AN","Al Anbār"],["IQ-BA","Al Başrah"],["IQ-MU","Al Muthanná"],["IQ-QA","Al Qādisīyah"],["IQ-NA","An Najaf"],["IQ-BG","Baghdād"],["IQ-BB","Bābil"],["IQ-DQ","Dhī Qār"],["IQ-DI","Diyālá"],["IQ-KR","Herêm-î Kurdistan"],["IQ-KA","Karbalā’"],["IQ-KI","Kirkūk"],["IQ-MA","Maysān"],["IQ-NI","Nīnawá"],["IQ-WA","Wāsiţ"],["IQ-SD","Şalāḩ ad Dīn"]],"IR":[["IR-30","Alborz"],["IR-24","Ardabīl"],["IR-18","Būshehr"],["IR-14","Chahār Maḩāl va Bakhtīārī"],["IR-10","Eşfahān"],["IR-07","Fārs"],["IR-27","Golestān"],["IR-01","Gīlān"],["IR-13","Hamadān"],["IR-22","Hormozgān"],["IR-08","Kermān"],["IR-05","Kermānshāh"],["IR-29","Khorāsān-e Jonūbī"],["IR-09","Khorāsān-e Raẕavī"],["IR-28","Khorāsān-e Shomālī"],["IR-06","Khūzestān"],["IR-17","Kohgīlūyeh va Bowyer Aḩmad"],["IR-12","Kordestān"],["IR-15","Lorestān"],["IR-00","Markazī"],["IR-02","Māzandarān"],["IR-26","Qazvīn"],["IR-25","Qom"],["IR-20","Semnān"],["IR-11","Sīstān va Balūchestān"],["IR-23","Tehrān"],["IR-21","Yazd"],["IR-19","Zanjān"],["IR-04","Āz̄ārbāyjān-e Ghārbī"],["IR-03","Āz̄ārbāyjān-e Shārqī"],["IR-16","Īlām"]],"IS":[["IS-7","Austurland"],["IS-1","Höfuðborgarsvæði"],["IS-6","Norðurland eystra"],["IS-5","Norðurland vestra"],["IS-8","Suðurland"],["IS-2","Suðurnes"],["IS-4","Vestfirðir"],["IS-3","Vesturland"]],"IT":[["IT-65","Abruzzo"],["IT-77","Basilicata"],["IT-78","Calabria"],["IT-72","Campania"],["IT-45","Emilia-Romagna"],["IT-36","Friuli Venezia Giulia"],["IT-62","Lazio"],["IT-42","Liguria"],["IT-25","Lombardia"],["IT-57","Marche"],["IT-67","Molise"],["IT-21","Piemonte"],["IT-75","Puglia"],["IT-88","Sardegna"],["IT-82","Sicilia"],["IT-52","Toscana"],["IT-32","Trentino-Alto Adige"],["IT-55","Umbria"],["IT-23","Val d'Aoste"],["IT-34","Veneto"]],"JM":[["JM-13","Clarendon"],["JM-09","Hanover"],["JM-01","Kingston"],["JM-12","Manchester"],["JM-04","Portland"],["JM-02","Saint Andrew"],["JM-06","Saint Ann"],["JM-14","Saint Catherine"],["JM-11","Saint Elizabeth"],["JM-08","Saint James"],["JM-05","Saint Mary"],["JM-03","Saint Thomas"],["JM-07","Trelawny"],["JM-10","Westmoreland"]],"JO":[["JO-BA","Al Balqā’"],["JO-KA","Al Karak"],["JO-MA","Al Mafraq"],["JO-AQ","Al ‘Aqabah"],["JO-AM","Al ‘A̅şimah"],["JO-AZ","Az Zarqā’"],["JO-AT","Aţ Ţafīlah"],["JO-IR","Irbid"],["JO-JA","Jarash"],["JO-MN","Ma‘ān"],["JO-MD","Mādabā"],["JO-AJ","‘Ajlūn"]],"JP":[["JP-23","Aichi"],["JP-05","Akita"],["JP-02","Aomori"],["JP-12","Chiba"],["JP-38","Ehime"],["JP-18","Fukui"],["JP-40","Fukuoka"],["JP-07","Fukushima"],["JP-21","Gifu"],["JP-10","Gunma"],["JP-34","Hiroshima"],["JP-01","Hokkaido"],["JP-28","Hyogo"],["JP-08","Ibaraki"],["JP-17","Ishikawa"],["JP-03","Iwate"],["JP-37","Kagawa"],["JP-46","Kagoshima"],["JP-14","Kanagawa"],["JP-39","Kochi"],["JP-43","Kumamoto"],["JP-26","Kyoto"],["JP-24","Mie"],["JP-04","Miyagi"],["JP-45","Miyazaki"],["JP-20","Nagano"],["JP-42","Nagasaki"],["JP-29","Nara"],["JP-15","Niigata"],["JP-44","Oita"],["JP-33","Okayama"],["JP-47","Okinawa"],["JP-27","Osaka"],["JP-41","Saga"],["JP-11","Saitama"],["JP-25","Shiga"],["JP-32","Shimane"],["JP-22","Shizuoka"],["JP-09","Tochigi"],["JP-36","Tokushima"],["JP-13","Tokyo"],["JP-31","Tottori"],["JP-16","Toyama"],["JP-30","Wakayama"],["JP-06","Yamagata"],["JP-35","Yamaguchi"],["JP-19","Yamanashi"]],"KE":[["KE-01","Baringo"],["KE-02","Bomet"],["KE-03","Bungoma"],["KE-04","Busia"],["KE-05","Elgeyo/Marakwet"],["KE-06","Embu"],["KE-07","Garissa"],["KE-08","Homa Bay"],["KE-09","Isiolo"],["KE-10","Kajiado"],["KE-11","Kakamega"],["KE-12","Kericho"],["KE-13","Kiambu"],["KE-14","Kilifi"],["KE-15","Kirinyaga"],["KE-16","Kisii"],["KE-17","Kisumu"],["KE-18","Kitui"],["KE-19","Kwale"],["KE-20","Laikipia"],["KE-21","Lamu"],["KE-22","Machakos"],["KE-23","Makueni"],["KE-24","Mandera"],["KE-25","Marsabit"],["KE-26","Meru"],["KE-27","Migori"],["KE-28","Mombasa"],["KE-29","Murang'a"],["KE-30","Nairobi City"],["KE-31","Nakuru"],["KE-32","Nandi"],["KE-33","Narok"],["KE-34","Nyamira"],["KE-35","Nyandarua"],["KE-36","Nyeri"],["KE-37","Samburu"],["KE-38","Siaya"],["KE-39","Taita/Taveta"],["KE-40","Tana River"],["KE-41","Tharaka-Nithi"],["KE-42","Trans Nzoia"],["KE-43","Turkana"],["KE-44","Uasin Gishu"],["KE-45","Vihiga"],["KE-46","Wajir"],["KE-47","West Pokot"]],"KG":[["KG-B","Batken"],["KG-GB","Bishkek Shaary"],["KG-C","Chuyskaya oblast'"],["KG-J","Dzhalal-Abadskaya oblast'"],["KG-GO","Gorod Osh"],["KG-Y","Issyk-Kul'skaja oblast'"],["KG-N","Naryn"],["KG-O","Osh"],["KG-T","Talas"]],"KH":[["KH-2","Baat Dambang"],["KH-1","Banteay Mean Choăy"],["KH-23","Kaeb"],["KH-3","Kampong Chaam"],["KH-4","Kampong Chhnang"],["KH-5","Kampong Spueu"],["KH-6","Kampong Thum"],["KH-7","Kampot"],["KH-8","Kandaal"],["KH-9","Kaoh Kong"],["KH-10","Kracheh"],["KH-11","Mondol Kiri"],["KH-22","Otdar Mean Chey"],["KH-24","Pailin"],["KH-12","Phnom Penh"],["KH-15","Pousaat"],["KH-18","Preah Sihanouk"],["KH-13","Preah Vihear"],["KH-14","Prey Veaeng"],["KH-16","Rotanak Kiri"],["KH-17","Siem Reab"],["KH-19","Stoĕng Trêng"],["KH-20","Svaay Rieng"],["KH-21","Taakaev"],["KH-25","Tbong Khmum"]],"KI":[["KI-G","Gilbert Islands"],["KI-L","Line Islands"],["KI-P","Phoenix Islands"]],"KM":[["KM-A","Anjouan"],["KM-G","Grande Comore"],["KM-M","Mohéli"]],"KN":[["KN-N","Nevis"],["KN-K","Saint Kitts"]],"KP":[["KP-04","Chagang-do"],["KP-09","Hamgyǒng-bukto"],["KP-08","Hamgyǒng-namdo"],["KP-06","Hwanghae-bukto"],["KP-05","Hwanghae-namdo"],["KP-15","Kaeseong"],["KP-07","Kangweonto"],["KP-14","Nampho"],["KP-03","P'yǒngan-bukto"],["KP-02","P'yǒngan-namdo"],["KP-01","P'yǒngyang"],["KP-13","Raseon"],["KP-10","Ryanggang-do"]],"KR":[["KR-26","Busan-gwangyeoksi"],["KR-43","Chungcheongbuk-do"],["KR-44","Chungcheongnam-do"],["KR-27","Daegu-gwangyeoksi"],["KR-30","Daejeon-gwangyeoksi"],["KR-42","Gangwon-teukbyeoljachido"],["KR-29","Gwangju-gwangyeoksi"],["KR-41","Gyeonggi-do"],["KR-47","Gyeongsangbuk-do"],["KR-48","Gyeongsangnam-do"],["KR-28","Incheon-gwangyeoksi"],["KR-49","Jeju-teukbyeoljachido"],["KR-45","Jeollabuk-do"],["KR-46","Jeollanam-do"],["KR-50","Sejong"],["KR-11","Seoul-teukbyeolsi"],["KR-31","Ulsan-gwangyeoksi"]],"KW":[["KW-AH","Al Aḩmadī"],["KW-FA","Al Farwānīyah"],["KW-JA","Al Jahrā’"],["KW-KU","Al ‘Āşimah"],["KW-MU","Mubārak al Kabīr"],["KW-HA","Ḩawallī"]],"KZ":[["KZ-10","Abajskaja oblast’"],["KZ-11","Akmolinskaja oblast'"],["KZ-15","Aktjubinskaja oblast'"],["KZ-19","Almatinskaja oblast'"],["KZ-75","Almaty"],["KZ-71","Astana"],["KZ-23","Atyrauskaja oblast'"],["KZ-27","Batys Qazaqstan oblysy"],["KZ-35","Karagandinskaja oblast'"],["KZ-39","Kostanajskaja oblast'"],["KZ-43","Kyzylordinskaja oblast'"],["KZ-47","Mangghystaū oblysy"],["KZ-55","Pavlodar oblysy"],["KZ-59","Severo-Kazahstanskaja oblast'"],["KZ-63","Shyghys Qazaqstan oblysy"],["KZ-79","Shymkent"],["KZ-61","Turkestankaya oblast'"],["KZ-62","Ulytauskaja oblast’"],["KZ-31","Zhambyl oblysy"],["KZ-33","Zhetisū oblysy"]],"LA":[["LA-AT","Attapu"],["LA-BK","Bokèo"],["LA-BL","Bolikhamxai"],["LA-CH","Champasak"],["LA-HO","Houaphan"],["LA-KH","Khammouan"],["LA-LM","Louang Namtha"],["LA-LP","Louangphabang"],["LA-OU","Oudômxai"],["LA-PH","Phôngsali"],["LA-SL","Salavan"],["LA-SV","Savannakhét"],["LA-VI","Viangchan"],["LA-VT","Viangchan"],["LA-XA","Xaignabouli"],["LA-XS","Xaisômboun"],["LA-XI","Xiangkhouang"],["LA-XE","Xékong"]],"LB":[["LB-AK","Aakkâr"],["LB-BI","Al Biqā‘"],["LB-JA","Al Janūb"],["LB-NA","An Nabaţīyah"],["LB-AS","Ash Shimāl"],["LB-BH","Baalbek-Hermel"],["LB-BA","Bayrūt"],["LB-JL","Jabal Lubnān"]],"LC":[["LC-01","Anse la Raye"],["LC-12","Canaries"],["LC-02","Castries"],["LC-03","Choiseul"],["LC-05","Dennery"],["LC-06","Gros Islet"],["LC-07","Laborie"],["LC-08","Micoud"],["LC-10","Soufrière"],["LC-11","Vieux Fort"]],"LI":[["LI-01","Balzers"],["LI-02","Eschen"],["LI-03","Gamprin"],["LI-04","Mauren"],["LI-05","Planken"],["LI-06","Ruggell"],["LI-07","Schaan"],["LI-08","Schellenberg"],["LI-09","Triesen"],["LI-10","Triesenberg"],["LI-11","Vaduz"]],"LK":[["LK-2","Central Province"],["LK-5","Eastern Province"],["LK-7","North Central Province"],["LK-6","North Western Province"],["LK-4","Northern Province"],["LK-9","Sabaragamuwa Province"],["LK-3","Southern Province"],["LK-8","Uva Province"],["LK-1","Western Province"]],"LR":[["LR-BM","Bomi"],["LR-BG","Bong"],["LR-GP","Gbarpolu"],["LR-GB","Grand Bassa"],["LR-CM","Grand Cape Mount"],["LR-GG","Grand Gedeh"],["LR-GK","Grand Kru"],["LR-LO","Lofa"],["LR-MG","Margibi"],["LR-MY","Maryland"],["LR-MO","Montserrado"],["LR-NI","Nimba"],["LR-RI","River Cess"],["LR-RG","River Gee"],["LR-SI","Sinoe"]],"LS":[["LS-D","Berea"],["LS-B","Botha-Bothe"],["LS-C","Leribe"],["LS-E","Mafeteng"],["LS-A","Maseru"],["LS-F","Mohale's Hoek"],["LS-J","Mokhotlong"],["LS-H","Qacha's Nek"],["LS-G","Quthing"],["LS-K","Thaba-Tseka"]],"LT":[["LT-AL","Alytaus apskritis"],["LT-KU","Kauno apskritis"],["LT-KL","Klaipėdos apskritis"],["LT-MR","Marijampolės apskritis"],["LT-PN","Panevėžio apskritis"],["LT-TA","Tauragės apskritis"],["LT-TE","Telšių apskritis"],["LT-UT","Utenos apskritis"],["LT-VL","Vilniaus apskritis"],["LT-SA","Šiaulių apskritis"]],"LU":[["LU-CA","Capellen"],["LU-CL","Clervaux"],["LU-DI","Diekirch"],["LU-EC","Echternach"],["LU-ES","Esch-sur-Alzette"],["LU-GR","Grevenmacher"],["LU-LU","Luxembourg"],["LU-ME","Mersch"],["LU-RD","Redange"],["LU-RM","Remich"],["LU-VD","Vianden"],["LU-WI","Wiltz"]],"LV":[["LV-002","Aizkraukles novads"],["LV-007","Alūksnes novads"],["LV-111","Augšdaugavas novads"],["LV-015","Balvu novads"],["LV-016","Bauskas novads"],["LV-022","Cēsu novads"],["LV-DGV","Daugavpils"],["LV-112","Dienvidkurzemes Novads"],["LV-026","Dobeles novads"],["LV-033","Gulbenes novads"],["LV-JEL","Jelgava"],["LV-041","Jelgavas novads"],["LV-042","Jēkabpils novads"],["LV-JUR","Jūrmala"],["LV-047","Krāslavas novads"],["LV-050","Kuldīgas novads"],["LV-LPX","Liepāja"],["LV-054","Limbažu novads"],["LV-058","Ludzas novads"],["LV-056","Līvānu novads"],["LV-059","Madonas novads"],["LV-062","Mārupes novads"],["LV-067","Ogres novads"],["LV-068","Olaines novads"],["LV-073","Preiļu novads"],["LV-080","Ropažu novads"],["LV-REZ","Rēzekne"],["LV-077","Rēzeknes novads"],["LV-RIX","Rīga"],["LV-087","Salaspils novads"],["LV-088","Saldus novads"],["LV-089","Saulkrastu novads"],["LV-091","Siguldas novads"],["LV-094","Smiltenes novads"],["LV-097","Talsu novads"],["LV-099","Tukuma novads"],["LV-101","Valkas novads"],["LV-113","Valmieras Novads"],["LV-102","Varakļānu novads"],["LV-VEN","Ventspils"],["LV-106","Ventspils novads"],["LV-011","Ādažu novads"],["LV-052","Ķekavas novads"]],"LY":[["LY-BU","Al Buţnān"],["LY-JA","Al Jabal al Akhḑar"],["LY-JG","Al Jabal al Gharbī"],["LY-JI","Al Jafārah"],["LY-JU","Al Jufrah"],["LY-KF","Al Kufrah"],["LY-MJ","Al Marj"],["LY-MB","Al Marqab"],["LY-WA","Al Wāḩāt"],["LY-NQ","An Nuqāţ al Khams"],["LY-ZA","Az Zāwiyah"],["LY-BA","Banghāzī"],["LY-DR","Darnah"],["LY-GT","Ghāt"],["LY-MI","Mişrātah"],["LY-MQ","Murzuq"],["LY-NL","Nālūt"],["LY-SB","Sabhā"],["LY-SR","Surt"],["LY-WD","Wādī al Ḩayāt"],["LY-WS","Wādī ash Shāţi’"],["LY-TB","Ţarābulus"]],"MA":[["MA-05","Béni Mellal-Khénifra"],["MA-06","Casablanca-Settat"],["MA-12","Dakhla-Oued Ed-Dahab (EH)"],["MA-08","Drâa-Tafilalet"],["MA-03","Fès-Meknès"],["MA-10","Guelmim-Oued Noun (EH-partial)"],["MA-02","L'Oriental"],["MA-11","Laâyoune-Sakia El Hamra (EH-partial)"],["MA-07","Marrakech-Safi"],["MA-04","Rabat-Salé-Kénitra"],["MA-09","Souss-Massa"],["MA-01","Tanger-Tétouan-Al Hoceïma"]],"MC":[["MC-FO","Fontvieille"],["MC-JE","Jardin Exotique"],["MC-CL","La Colle"],["MC-CO","La Condamine"],["MC-GA","La Gare"],["MC-SO","La Source"],["MC-LA","Larvotto"],["MC-MA","Malbousquet"],["MC-MO","Monaco-Ville"],["MC-MG","Moneghetti"],["MC-MC","Monte-Carlo"],["MC-MU","Moulins"],["MC-PH","Port-Hercule"],["MC-SR","Saint-Roman"],["MC-SD","Sainte-Dévote"],["MC-SP","Spélugues"],["MC-VR","Vallon de la Rousse"]],"MD":[["MD-AN","Anenii Noi"],["MD-BS","Basarabeasca"],["MD-BD","Bender [Tighina]"],["MD-BR","Briceni"],["MD-BA","Bălți"],["MD-CA","Cahul"],["MD-CT","Cantemir"],["MD-CU","Chișinău"],["MD-CM","Cimișlia"],["MD-CR","Criuleni"],["MD-CL","Călărași"],["MD-CS","Căușeni"],["MD-DO","Dondușeni"],["MD-DR","Drochia"],["MD-DU","Dubăsari"],["MD-ED","Edineț"],["MD-FL","Florești"],["MD-FA","Fălești"],["MD-GL","Glodeni"],["MD-GA","Găgăuzia, Unitatea teritorială autonomă (UTAG)"],["MD-HI","Hîncești"],["MD-IA","Ialoveni"],["MD-LE","Leova"],["MD-NI","Nisporeni"],["MD-OC","Ocnița"],["MD-OR","Orhei"],["MD-RE","Rezina"],["MD-RI","Rîșcani"],["MD-SO","Soroca"],["MD-ST","Strășeni"],["MD-SN","Stînga Nistrului, unitatea teritorială din"],["MD-SI","Sîngerei"],["MD-TA","Taraclia"],["MD-TE","Telenești"],["MD-UN","Ungheni"],["MD-SD","Șoldănești"],["MD-SV","Ștefan Vodă"]],"ME":[["ME-01","Andrijevica"],["ME-02","Bar"],["ME-03","Berane"],["ME-04","Bijelo Polje"],["ME-05","Budva"],["ME-06","Cetinje"],["ME-07","Danilovgrad"],["ME-22","Gusinje"],["ME-08","Herceg-Novi"],["ME-09","Kolašin"],["ME-10","Kotor"],["ME-11","Mojkovac"],["ME-12","Nikšić"],["ME-23","Petnjica"],["ME-13","Plav"],["ME-14","Pljevlja"],["ME-15","Plužine"],["ME-16","Podgorica"],["ME-17","Rožaje"],["ME-19","Tivat"],["ME-24","Tuzi"],["ME-20","Ulcinj"],["ME-25","Zeta"],["ME-18","Šavnik"],["ME-21","Žabljak"]],"MG":[["MG-T","Antananarivo"],["MG-D","Antsiranana"],["MG-F","Fianarantsoa"],["MG-M","Mahajanga"],["MG-A","Toamasina"],["MG-U","Toliara"]],"MH":[["MH-L","Ralik chain"],["MH-T","Ratak chain"]],"MK":[["MK-801","Aerodrom †"],["MK-802","Aračinovo"],["MK-201","Berovo"],["MK-501","Bitola"],["MK-401","Bogdanci"],["MK-601","Bogovinje"],["MK-402","Bosilovo"],["MK-602","Brvenica"],["MK-803","Butel †"],["MK-313","Centar Župa"],["MK-814","Centar †"],["MK-303","Debar"],["MK-304","Debrca"],["MK-203","Delčevo"],["MK-502","Demir Hisar"],["MK-103","Demir Kapija"],["MK-406","Dojran"],["MK-503","Dolneni"],["MK-804","Gazi Baba †"],["MK-405","Gevgelija"],["MK-805","Gjorče Petrov †"],["MK-604","Gostivar"],["MK-102","Gradsko"],["MK-807","Ilinden"],["MK-606","Jegunovce"],["MK-205","Karbinci"],["MK-808","Karpoš †"],["MK-104","Kavadarci"],["MK-809","Kisela Voda †"],["MK-307","Kičevo"],["MK-407","Konče"],["MK-206","Kočani"],["MK-701","Kratovo"],["MK-702","Kriva Palanka"],["MK-504","Krivogaštani"],["MK-505","Kruševo"],["MK-703","Kumanovo"],["MK-704","Lipkovo"],["MK-105","Lozovo"],["MK-207","Makedonska Kamenica"],["MK-308","Makedonski Brod"],["MK-607","Mavrovo i Rostuše"],["MK-506","Mogila"],["MK-106","Negotino"],["MK-507","Novaci"],["MK-408","Novo Selo"],["MK-310","Ohrid"],["MK-208","Pehčevo"],["MK-810","Petrovec"],["MK-311","Plasnica"],["MK-508","Prilep"],["MK-209","Probištip"],["MK-409","Radoviš"],["MK-705","Rankovce"],["MK-509","Resen"],["MK-107","Rosoman"],["MK-811","Saraj †"],["MK-812","Sopište"],["MK-706","Staro Nagoričane"],["MK-312","Struga"],["MK-410","Strumica"],["MK-813","Studeničani"],["MK-108","Sveti Nikole"],["MK-608","Tearce"],["MK-609","Tetovo"],["MK-403","Valandovo"],["MK-404","Vasilevo"],["MK-101","Veles"],["MK-301","Vevčani"],["MK-202","Vinica"],["MK-603","Vrapčište"],["MK-806","Zelenikovo"],["MK-204","Zrnovci"],["MK-815","Čair †"],["MK-109","Čaška"],["MK-210","Češinovo-Obleševo"],["MK-816","Čučer-Sandevo"],["MK-211","Štip"],["MK-817","Šuto Orizari †"],["MK-605","Želino"]],"ML":[["ML-BKO","Bamako"],["ML-7","Gao"],["ML-1","Kayes"],["ML-8","Kidal"],["ML-2","Koulikoro"],["ML-5","Mopti"],["ML-9","Ménaka"],["ML-3","Sikasso"],["ML-4","Ségou"],["ML-10","Taoudénit"],["ML-6","Tombouctou"]],"MM":[["MM-07","Ayeyarwady"],["MM-02","Bago"],["MM-14","Chin"],["MM-11","Kachin"],["MM-12","Kayah"],["MM-13","Kayin"],["MM-03","Magway"],["MM-04","Mandalay"],["MM-15","Mon"],["MM-18","Nay Pyi Taw"],["MM-16","Rakhine"],["MM-01","Sagaing"],["MM-17","Shan"],["MM-05","Tanintharyi"],["MM-06","Yangon"]],"MN":[["MN-073","Arhangay"],["MN-071","Bayan-Ölgiy"],["MN-069","Bayanhongor"],["MN-067","Bulgan"],["MN-037","Darhan uul"],["MN-061","Dornod"],["MN-063","Dornogovĭ"],["MN-059","Dundgovĭ"],["MN-057","Dzavhan"],["MN-065","Govĭ-Altay"],["MN-064","Govĭ-Sümber"],["MN-039","Hentiy"],["MN-043","Hovd"],["MN-041","Hövsgöl"],["MN-035","Orhon"],["MN-049","Selenge"],["MN-051","Sühbaatar"],["MN-047","Töv"],["MN-1","Ulaanbaatar"],["MN-046","Uvs"],["MN-053","Ömnögovĭ"],["MN-055","Övörhangay"]],"MR":[["MR-07","Adrar"],["MR-03","Assaba"],["MR-05","Brakna"],["MR-08","Dakhlet Nouâdhibou"],["MR-04","Gorgol"],["MR-10","Guidimaka"],["MR-01","Hodh ech Chargui"],["MR-02","Hodh el Gharbi"],["MR-12","Inchiri"],["MR-14","Nouakchott Nord"],["MR-13","Nouakchott Ouest"],["MR-15","Nouakchott Sud"],["MR-09","Tagant"],["MR-11","Tiris Zemmour"],["MR-06","Trarza"]],"MT":[["MT-01","Attard"],["MT-02","Balzan"],["MT-03","Birgu"],["MT-04","Birkirkara"],["MT-05","Birżebbuġa"],["MT-06","Bormla"],["MT-07","Dingli"],["MT-08","Fgura"],["MT-09","Floriana"],["MT-10","Fontana"],["MT-11","Gudja"],["MT-13","Għajnsielem"],["MT-14","Għarb"],["MT-15","Għargħur"],["MT-16","Għasri"],["MT-17","Għaxaq"],["MT-12","Gżira"],["MT-19","Iklin"],["MT-20","Isla"],["MT-21","Kalkara"],["MT-22","Kerċem"],["MT-23","Kirkop"],["MT-24","Lija"],["MT-25","Luqa"],["MT-26","Marsa"],["MT-27","Marsaskala"],["MT-28","Marsaxlokk"],["MT-29","Mdina"],["MT-30","Mellieħa"],["MT-32","Mosta"],["MT-33","Mqabba"],["MT-34","Msida"],["MT-35","Mtarfa"],["MT-36","Munxar"],["MT-31","Mġarr"],["MT-37","Nadur"],["MT-38","Naxxar"],["MT-39","Paola"],["MT-40","Pembroke"],["MT-41","Pietà"],["MT-42","Qala"],["MT-43","Qormi"],["MT-44","Qrendi"],["MT-45","Rabat Gozo"],["MT-46","Rabat Malta"],["MT-47","Safi"],["MT-49","Saint John"],["MT-48","Saint Julian's"],["MT-50","Saint Lawrence"],["MT-53","Saint Lucia's"],["MT-51","Saint Paul's Bay"],["MT-52","Sannat"],["MT-54","Santa Venera"],["MT-55","Siġġiewi"],["MT-56","Sliema"],["MT-57","Swieqi"],["MT-58","Ta' Xbiex"],["MT-59","Tarxien"],["MT-60","Valletta"],["MT-61","Xagħra"],["MT-62","Xewkija"],["MT-63","Xgħajra"],["MT-18","Ħamrun"],["MT-64","Żabbar"],["MT-65","Żebbuġ Gozo"],["MT-66","Żebbuġ Malta"],["MT-67","Żejtun"],["MT-68","Żurrieq"]],"MU":[["MU-AG","Agalega Islands"],["MU-BL","Black River"],["MU-CC","Cargados Carajos Shoals"],["MU-FL","Flacq"],["MU-GP","Grand Port"],["MU-MO","Moka"],["MU-PA","Pamplemousses"],["MU-PW","Plaines Wilhems"],["MU-PL","Port Louis"],["MU-RR","Rivière du Rempart"],["MU-RO","Rodrigues Island"],["MU-SA","Savanne"]],"MV":[["MV-01","Addu City"],["MV-03","Faadhippolhu"],["MV-04","Felidhu Atoll"],["MV-29","Fuvammulah"],["MV-05","Hahdhunmathi"],["MV-08","Kolhumadulu"],["MV-MLE","Male"],["MV-26","Male Atoll"],["MV-12","Mulaku Atoll"],["MV-02","North Ari Atoll"],["MV-27","North Huvadhu Atoll"],["MV-13","North Maalhosmadulu"],["MV-24","North Miladhunmadulu"],["MV-14","North Nilandhe Atoll"],["MV-07","North Thiladhunmathi"],["MV-00","South Ari Atoll"],["MV-28","South Huvadhu Atoll"],["MV-20","South Maalhosmadulu"],["MV-25","South Miladhunmadulu"],["MV-17","South Nilandhe Atoll"],["MV-23","South Thiladhunmathi"]],"MW":[["MW-C","Central Region"],["MW-N","Northern Region"],["MW-S","Southern Region"]],"MX":[["MX-AGU","Aguascalientes"],["MX-BCN","Baja California"],["MX-BCS","Baja California Sur"],["MX-CAM","Campeche"],["MX-CHP","Chiapas"],["MX-CHH","Chihuahua"],["MX-CMX","Ciudad de México"],["MX-COA","Coahuila de Zaragoza"],["MX-COL","Colima"],["MX-DUR","Durango"],["MX-GUA","Guanajuato"],["MX-GRO","Guerrero"],["MX-HID","Hidalgo"],["MX-JAL","Jalisco"],["MX-MIC","Michoacán de Ocampo"],["MX-MOR","Morelos"],["MX-MEX","México"],["MX-NAY","Nayarit"],["MX-NLE","Nuevo León"],["MX-OAX","Oaxaca"],["MX-PUE","Puebla"],["MX-QUE","Querétaro"],["MX-ROO","Quintana Roo"],["MX-SLP","San Luis Potosí"],["MX-SIN","Sinaloa"],["MX-SON","Sonora"],["MX-TAB","Tabasco"],["MX-TAM","Tamaulipas"],["MX-TLA","Tlaxcala"],["MX-VER","Veracruz de Ignacio de la Llave"],["MX-YUC","Yucatán"],["MX-ZAC","Zacatecas"]],"MY":[["MY-01","Johor"],["MY-02","Kedah"],["MY-03","Kelantan"],["MY-04","Melaka"],["MY-05","Negeri Sembilan"],["MY-06","Pahang"],["MY-08","Perak"],["MY-09","Perlis"],["MY-07","Pulau Pinang"],["MY-12","Sabah"],["MY-13","Sarawak"],["MY-10","Selangor"],["MY-11","Terengganu"],["MY-14","Wilayah Persekutuan Kuala Lumpur"],["MY-15","Wilayah Persekutuan Labuan"],["MY-16","Wilayah Persekutuan Putrajaya"]],"MZ":[["MZ-P","Cabo Delgado"],["MZ-G","Gaza"],["MZ-I","Inhambane"],["MZ-B","Manica"],["MZ-L","Maputo"],["MZ-MPM","Maputo"],["MZ-N","Nampula"],["MZ-A","Niassa"],["MZ-S","Sofala"],["MZ-T","Tete"],["MZ-Q","Zambézia"]],"NA":[["NA-KA","//Karas"],["NA-ER","Erongo"],["NA-HA","Hardap"],["NA-KE","Kavango East"],["NA-KW","Kavango West"],["NA-KH","Khomas"],["NA-KU","Kunene"],["NA-OW","Ohangwena"],["NA-OH","Omaheke"],["NA-OS","Omusati"],["NA-ON","Oshana"],["NA-OT","Oshikoto"],["NA-OD","Otjozondjupa"],["NA-CA","Zambezi"]],"NE":[["NE-1","Agadez"],["NE-2","Diffa"],["NE-3","Dosso"],["NE-4","Maradi"],["NE-8","Niamey"],["NE-5","Tahoua"],["NE-6","Tillabéri"],["NE-7","Zinder"]],"NG":[["NG-AB","Abia"],["NG-FC","Abuja Federal Capital Territory"],["NG-AD","Adamawa"],["NG-AK","Akwa Ibom"],["NG-AN","Anambra"],["NG-BA","Bauchi"],["NG-BY","Bayelsa"],["NG-BE","Benue"],["NG-BO","Borno"],["NG-CR","Cross River"],["NG-DE","Delta"],["NG-EB","Ebonyi"],["NG-ED","Edo"],["NG-EK","Ekiti"],["NG-EN","Enugu"],["NG-GO","Gombe"],["NG-IM","Imo"],["NG-JI","Jigawa"],["NG-KD","Kaduna"],["NG-KN","Kano"],["NG-KT","Katsina"],["NG-KE","Kebbi"],["NG-KO","Kogi"],["NG-KW","Kwara"],["NG-LA","Lagos"],["NG-NA","Nasarawa"],["NG-NI","Niger"],["NG-OG","Ogun"],["NG-ON","Ondo"],["NG-OS","Osun"],["NG-OY","Oyo"],["NG-PL","Plateau"],["NG-RI","Rivers"],["NG-SO","Sokoto"],["NG-TA","Taraba"],["NG-YO","Yobe"],["NG-ZA","Zamfara"]],"NI":[["NI-BO","Boaco"],["NI-CA","Carazo"],["NI-CI","Chinandega"],["NI-CO","Chontales"],["NI-AN","Costa Caribe Norte"],["NI-AS","Costa Caribe Sur"],["NI-ES","Estelí"],["NI-GR","Granada"],["NI-JI","Jinotega"],["NI-LE","León"],["NI-MD","Madriz"],["NI-MN","Managua"],["NI-MS","Masaya"],["NI-MT","Matagalpa"],["NI-NS","Nueva Segovia"],["NI-RI","Rivas"],["NI-SJ","Río San Juan"]],"NL":[["NL-AW","Aruba"],["NL-BQ1","Bonaire"],["NL-CW","Curaçao"],["NL-DR","Drenthe"],["NL-FL","Flevoland"],["NL-FR","Fryslân"],["NL-GE","Gelderland"],["NL-GR","Groningen"],["NL-LI","Limburg"],["NL-NB","Noord-Brabant"],["NL-NH","Noord-Holland"],["NL-OV","Overijssel"],["NL-BQ2","Saba"],["NL-BQ3","Sint Eustatius"],["NL-SX","Sint Maarten"],["NL-UT","Utrecht"],["NL-ZE","Zeeland"],["NL-ZH","Zuid-Holland"]],"NO":[["NO-42","Agder"],["NO-34","Innlandet"],["NO-22","Jan Mayen (Arctic Region)"],["NO-15","Møre og Romsdal"],["NO-18","Nordland"],["NO-03","Oslo"],["NO-11","Rogaland"],["NO-54","Romssa ja Finnmárkku"],["NO-21","Svalbard (Arctic Region)"],["NO-50","Trööndelage"],["NO-38","Vestfold og Telemark"],["NO-46","Vestland"],["NO-30","Viken"]],"NP":[["NP-P3","Bagmati"],["NP-P4","Gandaki"],["NP-P6","Karnali"],["NP-P1","Koshi"],["NP-P5","Lumbini"],["NP-P2","Madhesh"],["NP-P7","Sudurpashchim"]],"NR":[["NR-01","Aiwo"],["NR-02","Anabar"],["NR-03","Anetan"],["NR-04","Anibare"],["NR-05","Baitsi"],["NR-06","Boe"],["NR-07","Buada"],["NR-08","Denigomodu"],["NR-09","Ewa"],["NR-10","Ijuw"],["NR-11","Meneng"],["NR-12","Nibok"],["NR-13","Uaboe"],["NR-14","Yaren"]],"NZ":[["NZ-AUK","Auckland"],["NZ-BOP","Bay of Plenty"],["NZ-CAN","Canterbury"],["NZ-CIT","Chatham Islands Territory"],["NZ-GIS","Gisborne"],["NZ-WGN","Greater Wellington"],["NZ-HKB","Hawke's Bay"],["NZ-MWT","Manawatū-Whanganui"],["NZ-MBH","Marlborough"],["NZ-NSN","Nelson"],["NZ-NTL","Northland"],["NZ-OTA","Otago"],["NZ-STL","Southland"],["NZ-TKI","Taranaki"],["NZ-TAS","Tasman"],["NZ-WKO","Waikato"],["NZ-WTC","West Coast"]],"OM":[["OM-DA","Ad Dākhilīyah"],["OM-BU","Al Buraymī"],["OM-WU","Al Wusţá"],["OM-ZA","Az̧ Z̧āhirah"],["OM-BJ","Janūb al Bāţinah"],["OM-SJ","Janūb ash Sharqīyah"],["OM-MA","Masqaţ"],["OM-MU","Musandam"],["OM-BS","Shamāl al Bāţinah"],["OM-SS","Shamāl ash Sharqīyah"],["OM-ZU","Z̧ufār"]],"PA":[["PA-1","Bocas del Toro"],["PA-4","Chiriquí"],["PA-2","Coclé"],["PA-3","Colón"],["PA-5","Darién"],["PA-EM","Emberá"],["PA-KY","Guna Yala"],["PA-6","Herrera"],["PA-7","Los Santos"],["PA-NT","Naso Tjër Di"],["PA-NB","Ngäbe-Buglé"],["PA-8","Panamá"],["PA-10","Panamá Oeste"],["PA-9","Veraguas"]],"PE":[["PE-AMA","Amarumayu"],["PE-ANC","Ancash"],["PE-APU","Apurimaq"],["PE-ARE","Arequipa"],["PE-AYA","Ayacucho"],["PE-CAJ","Cajamarca"],["PE-CUS","Cusco"],["PE-CAL","El Callao"],["PE-HUV","Huancavelica"],["PE-JUN","Hunin"],["PE-HUC","Huánuco"],["PE-ICA","Ica"],["PE-LAL","La Libertad"],["PE-LAM","Lambayeque"],["PE-LIM","Lima"],["PE-LMA","Lima hatun llaqta"],["PE-LOR","Loreto"],["PE-MDD","Madre de Dios"],["PE-MOQ","Moquegua"],["PE-PAS","Pasco"],["PE-PIU","Piura"],["PE-PUN","Puno"],["PE-SAM","San Martin"],["PE-TAC","Tacna"],["PE-TUM","Tumbes"],["PE-UCA","Ucayali"]],"PG":[["PG-NSB","Bougainville"],["PG-CPM","Central"],["PG-CPK","Chimbu"],["PG-EBR","East New Britain"],["PG-ESW","East Sepik"],["PG-EHG","Eastern Highlands"],["PG-EPW","Enga"],["PG-GPK","Gulf"],["PG-HLA","Hela"],["PG-JWK","Jiwaka"],["PG-MPM","Madang"],["PG-MRL","Manus"],["PG-MBA","Milne Bay"],["PG-MPL","Morobe"],["PG-NCD","National Capital District (Port Moresby)"],["PG-NIK","New Ireland"],["PG-NPP","Northern"],["PG-SHM","Southern Highlands"],["PG-WBK","West New Britain"],["PG-SAN","West Sepik"],["PG-WPD","Western"],["PG-WHM","Western Highlands"]],"PH":[["PH-14","Autonomous Region in Muslim Mindanao (ARMM)"],["PH-05","Bicol (Region V)"],["PH-02","Cagayan Valley (Region II)"],["PH-40","Calabarzon (Region IV-A)"],["PH-13","Caraga (Region XIII)"],["PH-03","Central Luzon (Region III)"],["PH-07","Central Visayas (Region VII)"],["PH-15","Cordillera Administrative Region (CAR)"],["PH-11","Davao (Region XI)"],["PH-08","Eastern Visayas (Region VIII)"],["PH-01","Ilocos (Region I)"],["PH-41","Mimaropa (Region IV-B)"],["PH-00","National Capital Region"],["PH-10","Northern Mindanao (Region X)"],["PH-12","Soccsksargen (Region XII)"],["PH-06","Western Visayas (Region VI)"],["PH-09","Zamboanga Peninsula (Region IX)"]],"PK":[["PK-JK","Azad Jammu and Kashmir"],["PK-BA","Balochistan"],["PK-GB","Gilgit-Baltistan"],["PK-IS","Islamabad"],["PK-KP","Khyber Pakhtunkhwa"],["PK-PB","Punjab"],["PK-SD","Sindh"]],"PL":[["PL-02","Dolnośląskie"],["PL-04","Kujawsko-Pomorskie"],["PL-06","Lubelskie"],["PL-08","Lubuskie"],["PL-14","Mazowieckie"],["PL-12","Małopolskie"],["PL-16","Opolskie"],["PL-18","Podkarpackie"],["PL-20","Podlaskie"],["PL-22","Pomorskie"],["PL-28","Warmińsko-Mazurskie"],["PL-30","Wielkopolskie"],["PL-32","Zachodniopomorskie"],["PL-10","Łódzkie"],["PL-24","Śląskie"],["PL-26","Świętokrzyskie"]],"PS":[["PS-BTH","Bethlehem"],["PS-DEB","Deir El Balah"],["PS-GZA","Gaza"],["PS-HBN","Hebron"],["PS-JEN","Jenin"],["PS-JRH","Jericho and Al Aghwar"],["PS-JEM","Jerusalem"],["PS-KYS","Khan Yunis"],["PS-NBS","Nablus"],["PS-NGZ","North Gaza"],["PS-QQA","Qalqilya"],["PS-RFH","Rafah"],["PS-RBH","Ramallah"],["PS-SLT","Salfit"],["PS-TBS","Tubas"],["PS-TKM","Tulkarm"]],"PT":[["PT-01","Aveiro"],["PT-02","Beja"],["PT-03","Braga"],["PT-04","Bragança"],["PT-05","Castelo Branco"],["PT-06","Coimbra"],["PT-08","Faro"],["PT-09","Guarda"],["PT-10","Leiria"],["PT-11","Lisboa"],["PT-12","Portalegre"],["PT-13","Porto"],["PT-30","Região Autónoma da Madeira"],["PT-20","Região Autónoma dos Açores"],["PT-14","Santarém"],["PT-15","Setúbal"],["PT-16","Viana do Castelo"],["PT-17","Vila Real"],["PT-18","Viseu"],["PT-07","Évora"]],"PW":[["PW-002","Aimeliik"],["PW-004","Airai"],["PW-010","Angaur"],["PW-050","Hatohobei"],["PW-100","Kayangel"],["PW-150","Koror"],["PW-212","Melekeok"],["PW-214","Ngaraard"],["PW-218","Ngarchelong"],["PW-222","Ngardmau"],["PW-224","Ngatpang"],["PW-226","Ngchesar"],["PW-227","Ngeremlengui"],["PW-228","Ngiwal"],["PW-350","Peleliu"],["PW-370","Sonsorol"]],"PY":[["PY-16","Alto Paraguay"],["PY-10","Alto Paraná"],["PY-13","Amambay"],["PY-ASU","Asunción"],["PY-19","Boquerón"],["PY-5","Caaguazú"],["PY-6","Caazapá"],["PY-14","Canindeyú"],["PY-11","Central"],["PY-1","Concepción"],["PY-3","Cordillera"],["PY-4","Guairá"],["PY-7","Itapúa"],["PY-8","Misiones"],["PY-9","Paraguarí"],["PY-15","Presidente Hayes"],["PY-2","San Pedro"],["PY-12","Ñeembucú"]],"QA":[["QA-DA","Ad Dawḩah"],["QA-KH","Al Khawr wa adh Dhakhīrah"],["QA-WA","Al Wakrah"],["QA-RA","Ar Rayyān"],["QA-MS","Ash Shamāl"],["QA-SH","Ash Shīḩānīyah"],["QA-ZA","Az̧ Z̧a‘āyin"],["QA-US","Umm Şalāl"]],"RO":[["RO-AB","Alba"],["RO-AR","Arad"],["RO-AG","Argeș"],["RO-BC","Bacău"],["RO-BH","Bihor"],["RO-BN","Bistrița-Năsăud"],["RO-BT","Botoșani"],["RO-BV","Brașov"],["RO-BR","Brăila"],["RO-B","București"],["RO-BZ","Buzău"],["RO-CS","Caraș-Severin"],["RO-CJ","Cluj"],["RO-CT","Constanța"],["RO-CV","Covasna"],["RO-CL","Călărași"],["RO-DJ","Dolj"],["RO-DB","Dâmbovița"],["RO-GL","Galați"],["RO-GR","Giurgiu"],["RO-GJ","Gorj"],["RO-HR","Harghita"],["RO-HD","Hunedoara"],["RO-IL","Ialomița"],["RO-IS","Iași"],["RO-IF","Ilfov"],["RO-MM","Maramureș"],["RO-MH","Mehedinți"],["RO-MS","Mureș"],["RO-NT","Neamț"],["RO-OT","Olt"],["RO-PH","Prahova"],["RO-SM","Satu Mare"],["RO-SB","Sibiu"],["RO-SV","Suceava"],["RO-SJ","Sălaj"],["RO-TR","Teleorman"],["RO-TM","Timiș"],["RO-TL","Tulcea"],["RO-VS","Vaslui"],["RO-VN","Vrancea"],["RO-VL","Vâlcea"]],"RS":[["RS-00","Beograd"],["RS-14","Borski okrug"],["RS-11","Braničevski okrug"],["RS-23","Jablanički okrug"],["RS-09","Kolubarski okrug"],["RS-KM","Kosovo-Metohija"],["RS-08","Mačvanski okrug"],["RS-17","Moravički okrug"],["RS-20","Nišavski okrug"],["RS-22","Pirotski okrug"],["RS-10","Podunavski okrug"],["RS-13","Pomoravski okrug"],["RS-24","Pčinjski okrug"],["RS-19","Rasinski okrug"],["RS-18","Raški okrug"],["RS-21","Toplički okrug"],["RS-VO","Vojvodina"],["RS-15","Zaječarski okrug"],["RS-16","Zlatiborski okrug"],["RS-12","Šumadijski okrug"]],"RU":[["RU-AD","Adygeja, Respublika"],["RU-AL","Altaj, Respublika"],["RU-ALT","Altajskij kraj"],["RU-AMU","Amurskaja oblast'"],["RU-ARK","Arhangel'skaja oblast'"],["RU-AST","Astrahanskaja oblast'"],["RU-BA","Bashkortostan, Respublika"],["RU-BEL","Belgorodskaja oblast'"],["RU-BRY","Brjanskaja oblast'"],["RU-BU","Burjatija, Respublika"],["RU-CE","Chechenskaya Respublika"],["RU-CHE","Chelyabinskaya oblast'"],["RU-CHU","Chukotskiy avtonomnyy okrug"],["RU-CU","Chuvashskaya Respublika"],["RU-DA","Dagestan, Respublika"],["RU-YEV","Evrejskaja avtonomnaja oblast'"],["RU-KHA","Habarovskij kraj"],["RU-KK","Hakasija, Respublika"],["RU-KHM","Hanty-Mansijskij avtonomnyj okrug"],["RU-IN","Ingushetiya, Respublika"],["RU-IRK","Irkutskaja oblast'"],["RU-IVA","Ivanovskaja oblast'"],["RU-YAN","Jamalo-Neneckij avtonomnyj okrug"],["RU-YAR","Jaroslavskaja oblast'"],["RU-KB","Kabardino-Balkarskaja Respublika"],["RU-KGD","Kaliningradskaja oblast'"],["RU-KL","Kalmykija, Respublika"],["RU-KLU","Kaluzhskaya oblast'"],["RU-KAM","Kamchatskiy kray"],["RU-KC","Karachayevo-Cherkesskaya Respublika"],["RU-KR","Karelija, Respublika"],["RU-KEM","Kemerovskaja oblast'"],["RU-KIR","Kirovskaja oblast'"],["RU-KO","Komi, Respublika"],["RU-KOS","Kostromskaja oblast'"],["RU-KDA","Krasnodarskij kraj"],["RU-KYA","Krasnojarskij kraj"],["RU-KGN","Kurganskaja oblast'"],["RU-KRS","Kurskaja oblast'"],["RU-LEN","Leningradskaja oblast'"],["RU-LIP","Lipeckaja oblast'"],["RU-MAG","Magadanskaja oblast'"],["RU-ME","Marij Èl, Respublika"],["RU-MO","Mordovija, Respublika"],["RU-MOS","Moskovskaja oblast'"],["RU-MOW","Moskva"],["RU-MUR","Murmanskaja oblast'"],["RU-NEN","Neneckij avtonomnyj okrug"],["RU-NIZ","Nizhegorodskaya oblast'"],["RU-NGR","Novgorodskaja oblast'"],["RU-NVS","Novosibirskaja oblast'"],["RU-OMS","Omskaja oblast'"],["RU-ORE","Orenburgskaja oblast'"],["RU-ORL","Orlovskaja oblast'"],["RU-PNZ","Penzenskaja oblast'"],["RU-PER","Permskij kraj"],["RU-PRI","Primorskij kraj"],["RU-PSK","Pskovskaja oblast'"],["RU-RYA","Rjazanskaja oblast'"],["RU-ROS","Rostovskaja oblast'"],["RU-SA","Saha, Respublika"],["RU-SAK","Sahalinskaja oblast'"],["RU-SAM","Samarskaja oblast'"],["RU-SPE","Sankt-Peterburg"],["RU-SAR","Saratovskaja oblast'"],["RU-SE","Severnaja Osetija, Respublika"],["RU-SMO","Smolenskaja oblast'"],["RU-STA","Stavropol'skij kraj"],["RU-SVE","Sverdlovskaja oblast'"],["RU-TAM","Tambovskaja oblast'"],["RU-TA","Tatarstan, Respublika"],["RU-TYU","Tjumenskaja oblast'"],["RU-TOM","Tomskaja oblast'"],["RU-TUL","Tul'skaja oblast'"],["RU-TVE","Tverskaja oblast'"],["RU-TY","Tyva, Respublika"],["RU-UD","Udmurtskaja Respublika"],["RU-ULY","Ul'janovskaja oblast'"],["RU-VLA","Vladimirskaja oblast'"],["RU-VGG","Volgogradskaja oblast'"],["RU-VLG","Vologodskaja oblast'"],["RU-VOR","Voronezhskaya oblast'"],["RU-ZAB","Zabajkal'skij kraj"]],"RW":[["RW-01","City of Kigali"],["RW-02","Eastern"],["RW-03","Northern"],["RW-05","Southern"],["RW-04","Western"]],"SA":[["SA-14","'Asīr"],["SA-11","Al Bāḩah"],["SA-12","Al Jawf"],["SA-03","Al Madīnah al Munawwarah"],["SA-05","Al Qaşīm"],["SA-08","Al Ḩudūd ash Shamālīyah"],["SA-01","Ar Riyāḑ"],["SA-04","Ash Sharqīyah"],["SA-09","Jāzān"],["SA-02","Makkah al Mukarramah"],["SA-10","Najrān"],["SA-07","Tabūk"],["SA-06","Ḩā'il"]],"SB":[["SB-CT","Capital Territory (Honiara)"],["SB-CE","Central"],["SB-CH","Choiseul"],["SB-GU","Guadalcanal"],["SB-IS","Isabel"],["SB-MK","Makira-Ulawa"],["SB-ML","Malaita"],["SB-RB","Rennell and Bellona"],["SB-TE","Temotu"],["SB-WE","Western"]],"SC":[["SC-02","Anse Boileau"],["SC-03","Anse Etoile"],["SC-05","Anse Royale"],["SC-01","Anse aux Pins"],["SC-04","Au Cap"],["SC-06","Baie Lazare"],["SC-07","Baie Sainte Anne"],["SC-08","Beau Vallon"],["SC-09","Bel Air"],["SC-10","Bel Ombre"],["SC-11","Cascade"],["SC-16","English River"],["SC-12","Glacis"],["SC-13","Grand Anse Mahe"],["SC-14","Grand Anse Praslin"],["SC-26","Ile Perseverance I"],["SC-27","Ile Perseverance II"],["SC-15","La Digue"],["SC-24","Les Mamelles"],["SC-17","Mont Buxton"],["SC-18","Mont Fleuri"],["SC-19","Plaisance"],["SC-20","Pointe Larue"],["SC-21","Port Glaud"],["SC-25","Roche Caiman"],["SC-22","Saint Louis"],["SC-23","Takamaka"]],"SD":[["SD-NB","Blue Nile"],["SD-DC","Central Darfur"],["SD-DE","East Darfur"],["SD-GD","Gedaref"],["SD-GZ","Gezira"],["SD-KA","Kassala"],["SD-KH","Khartoum"],["SD-DN","North Darfur"],["SD-KN","North Kordofan"],["SD-NO","Northern"],["SD-RS","Red Sea"],["SD-NR","River Nile"],["SD-SI","Sennar"],["SD-DS","South Darfur"],["SD-KS","South Kordofan"],["SD-DW","West Darfur"],["SD-GK","West Kordofan"],["SD-NW","White Nile"]],"SE":[["SE-K","Blekinge län [SE-10]"],["SE-W","Dalarnas län [SE-20]"],["SE-I","Gotlands län [SE-09]"],["SE-X","Gävleborgs län [SE-21]"],["SE-N","Hallands län [SE-13]"],["SE-Z","Jämtlands län [SE-23]"],["SE-F","Jönköpings län [SE-06]"],["SE-H","Kalmar län [SE-08]"],["SE-G","Kronobergs län [SE-07]"],["SE-BD","Norrbottens län [SE-25]"],["SE-M","Skåne län [SE-12]"],["SE-AB","Stockholms län [SE-01]"],["SE-D","Södermanlands län [SE-04]"],["SE-C","Uppsala län [SE-03]"],["SE-S","Värmlands län [SE-17]"],["SE-AC","Västerbottens län [SE-24]"],["SE-Y","Västernorrlands län [SE-22]"],["SE-U","Västmanlands län [SE-19]"],["SE-O","Västra Götalands län [SE-14]"],["SE-T","Örebro län [SE-18]"],["SE-E","Östergötlands län [SE-05]"]],"SG":[["SG-01","Central Singapore"],["SG-02","North East"],["SG-03","North West"],["SG-04","South East"],["SG-05","South West"]],"SH":[["SH-AC","Ascension"],["SH-HL","Saint Helena"],["SH-TA","Tristan da Cunha"]],"SI":[["SI-001","Ajdovščina"],["SI-213","Ankaran"],["SI-195","Apače"],["SI-002","Beltinci"],["SI-148","Benedikt"],["SI-149","Bistrica ob Sotli"],["SI-003","Bled"],["SI-150","Bloke"],["SI-004","Bohinj"],["SI-005","Borovnica"],["SI-006","Bovec"],["SI-151","Braslovče"],["SI-007","Brda"],["SI-008","Brezovica"],["SI-009","Brežice"],["SI-152","Cankova"],["SI-011","Celje"],["SI-012","Cerklje na Gorenjskem"],["SI-013","Cerknica"],["SI-014","Cerkno"],["SI-153","Cerkvenjak"],["SI-196","Cirkulane"],["SI-018","Destrnik"],["SI-019","Divača"],["SI-154","Dobje"],["SI-020","Dobrepolje"],["SI-155","Dobrna"],["SI-021","Dobrova-Polhov Gradec"],["SI-156","Dobrovnik"],["SI-022","Dol pri Ljubljani"],["SI-157","Dolenjske Toplice"],["SI-023","Domžale"],["SI-024","Dornava"],["SI-025","Dravograd"],["SI-026","Duplek"],["SI-027","Gorenja vas-Poljane"],["SI-028","Gorišnica"],["SI-207","Gorje"],["SI-029","Gornja Radgona"],["SI-030","Gornji Grad"],["SI-031","Gornji Petrovci"],["SI-158","Grad"],["SI-032","Grosuplje"],["SI-159","Hajdina"],["SI-161","Hodoš"],["SI-162","Horjul"],["SI-160","Hoče-Slivnica"],["SI-034","Hrastnik"],["SI-035","Hrpelje-Kozina"],["SI-036","Idrija"],["SI-037","Ig"],["SI-038","Ilirska Bistrica"],["SI-039","Ivančna Gorica"],["SI-040","Izola"],["SI-041","Jesenice"],["SI-163","Jezersko"],["SI-042","Juršinci"],["SI-043","Kamnik"],["SI-044","Kanal ob Soči"],["SI-045","Kidričevo"],["SI-046","Kobarid"],["SI-047","Kobilje"],["SI-049","Komen"],["SI-164","Komenda"],["SI-050","Koper"],["SI-197","Kostanjevica na Krki"],["SI-165","Kostel"],["SI-051","Kozje"],["SI-048","Kočevje"],["SI-052","Kranj"],["SI-053","Kranjska Gora"],["SI-166","Križevci"],["SI-054","Krško"],["SI-055","Kungota"],["SI-056","Kuzma"],["SI-057","Laško"],["SI-058","Lenart"],["SI-059","Lendava"],["SI-060","Litija"],["SI-061","Ljubljana"],["SI-062","Ljubno"],["SI-063","Ljutomer"],["SI-208","Log-Dragomer"],["SI-064","Logatec"],["SI-167","Lovrenc na Pohorju"],["SI-065","Loška dolina"],["SI-066","Loški Potok"],["SI-068","Lukovica"],["SI-067","Luče"],["SI-069","Majšperk"],["SI-198","Makole"],["SI-070","Maribor"],["SI-168","Markovci"],["SI-071","Medvode"],["SI-072","Mengeš"],["SI-073","Metlika"],["SI-074","Mežica"],["SI-169","Miklavž na Dravskem polju"],["SI-075","Miren-Kostanjevica"],["SI-212","Mirna"],["SI-170","Mirna Peč"],["SI-076","Mislinja"],["SI-199","Mokronog-Trebelno"],["SI-078","Moravske Toplice"],["SI-077","Moravče"],["SI-079","Mozirje"],["SI-080","Murska Sobota"],["SI-081","Muta"],["SI-082","Naklo"],["SI-083","Nazarje"],["SI-084","Nova Gorica"],["SI-085","Novo Mesto"],["SI-086","Odranci"],["SI-171","Oplotnica"],["SI-087","Ormož"],["SI-088","Osilnica"],["SI-089","Pesnica"],["SI-090","Piran"],["SI-091","Pivka"],["SI-172","Podlehnik"],["SI-093","Podvelka"],["SI-092","Podčetrtek"],["SI-200","Poljčane"],["SI-173","Polzela"],["SI-094","Postojna"],["SI-174","Prebold"],["SI-095","Preddvor"],["SI-175","Prevalje"],["SI-096","Ptuj"],["SI-097","Puconci"],["SI-100","Radenci"],["SI-099","Radeče"],["SI-101","Radlje ob Dravi"],["SI-102","Radovljica"],["SI-103","Ravne na Koroškem"],["SI-176","Razkrižje"],["SI-098","Rače-Fram"],["SI-201","Renče-Vogrsko"],["SI-209","Rečica ob Savinji"],["SI-104","Ribnica"],["SI-177","Ribnica na Pohorju"],["SI-107","Rogatec"],["SI-106","Rogaška Slatina"],["SI-105","Rogašovci"],["SI-108","Ruše"],["SI-178","Selnica ob Dravi"],["SI-109","Semič"],["SI-110","Sevnica"],["SI-111","Sežana"],["SI-112","Slovenj Gradec"],["SI-113","Slovenska Bistrica"],["SI-114","Slovenske Konjice"],["SI-179","Sodražica"],["SI-180","Solčava"],["SI-202","Središče ob Dravi"],["SI-115","Starše"],["SI-203","Straža"],["SI-181","Sveta Ana"],["SI-204","Sveta Trojica v Slovenskih goricah"],["SI-182","Sveti Andraž v Slovenskih goricah"],["SI-116","Sveti Jurij ob Ščavnici"],["SI-210","Sveti Jurij v Slovenskih goricah"],["SI-205","Sveti Tomaž"],["SI-184","Tabor"],["SI-010","Tišina"],["SI-128","Tolmin"],["SI-129","Trbovlje"],["SI-130","Trebnje"],["SI-185","Trnovska Vas"],["SI-186","Trzin"],["SI-131","Tržič"],["SI-132","Turnišče"],["SI-133","Velenje"],["SI-187","Velika Polana"],["SI-134","Velike Lašče"],["SI-188","Veržej"],["SI-135","Videm"],["SI-136","Vipava"],["SI-137","Vitanje"],["SI-138","Vodice"],["SI-139","Vojnik"],["SI-189","Vransko"],["SI-140","Vrhnika"],["SI-141","Vuzenica"],["SI-142","Zagorje ob Savi"],["SI-143","Zavrč"],["SI-144","Zreče"],["SI-015","Črenšovci"],["SI-016","Črna na Koroškem"],["SI-017","Črnomelj"],["SI-033","Šalovci"],["SI-183","Šempeter-Vrtojba"],["SI-118","Šentilj"],["SI-119","Šentjernej"],["SI-120","Šentjur"],["SI-211","Šentrupert"],["SI-117","Šenčur"],["SI-121","Škocjan"],["SI-122","Škofja Loka"],["SI-123","Škofljica"],["SI-124","Šmarje pri Jelšah"],["SI-206","Šmarješke Toplice"],["SI-125","Šmartno ob Paki"],["SI-194","Šmartno pri Litiji"],["SI-126","Šoštanj"],["SI-127","Štore"],["SI-190","Žalec"],["SI-146","Železniki"],["SI-191","Žetale"],["SI-147","Žiri"],["SI-192","Žirovnica"],["SI-193","Žužemberk"]],"SK":[["SK-BC","Banskobystrický kraj"],["SK-BL","Bratislavský kraj"],["SK-KI","Košický kraj"],["SK-NI","Nitriansky kraj"],["SK-PV","Prešovský kraj"],["SK-TC","Trenčiansky kraj"],["SK-TA","Trnavský kraj"],["SK-ZI","Žilinský kraj"]],"SL":[["SL-E","Eastern"],["SL-NW","North Western"],["SL-N","Northern"],["SL-S","Southern"],["SL-W","Western Area (Freetown)"]],"SM":[["SM-01","Acquaviva"],["SM-06","Borgo Maggiore"],["SM-02","Chiesanuova"],["SM-07","Città di San Marino"],["SM-03","Domagnano"],["SM-04","Faetano"],["SM-05","Fiorentino"],["SM-08","Montegiardino"],["SM-09","Serravalle"]],"SN":[["SN-DK","Dakar"],["SN-DB","Diourbel"],["SN-FK","Fatick"],["SN-KA","Kaffrine"],["SN-KL","Kaolack"],["SN-KD","Kolda"],["SN-KE","Kédougou"],["SN-LG","Louga"],["SN-MT","Matam"],["SN-SL","Saint-Louis"],["SN-SE","Sédhiou"],["SN-TC","Tambacounda"],["SN-TH","Thiès"],["SN-ZG","Ziguinchor"]],"SO":[["SO-AW","Awdal"],["SO-BK","Bakool"],["SO-BN","Banaadir"],["SO-BR","Bari"],["SO-BY","Bay"],["SO-GA","Galguduud"],["SO-GE","Gedo"],["SO-HI","Hiiraan"],["SO-JD","Jubbada Dhexe"],["SO-JH","Jubbada Hoose"],["SO-MU","Mudug"],["SO-NU","Nugaal"],["SO-SA","Sanaag"],["SO-SD","Shabeellaha Dhexe"],["SO-SH","Shabeellaha Hoose"],["SO-SO","Sool"],["SO-TO","Togdheer"],["SO-WO","Woqooyi Galbeed"]],"SR":[["SR-BR","Brokopondo"],["SR-CM","Commewijne"],["SR-CR","Coronie"],["SR-MA","Marowijne"],["SR-NI","Nickerie"],["SR-PR","Para"],["SR-PM","Paramaribo"],["SR-SA","Saramacca"],["SR-SI","Sipaliwini"],["SR-WA","Wanica"]],"SS":[["SS-EC","Central Equatoria"],["SS-EE","Eastern Equatoria"],["SS-JG","Jonglei"],["SS-LK","Lakes"],["SS-BN","Northern Bahr el Ghazal"],["SS-UY","Unity"],["SS-NU","Upper Nile"],["SS-WR","Warrap"],["SS-BW","Western Bahr el Ghazal"],["SS-EW","Western Equatoria"]],"ST":[["ST-02","Cantagalo"],["ST-03","Caué"],["ST-04","Lembá"],["ST-05","Lobata"],["ST-06","Mé-Zóchi"],["ST-P","Príncipe"],["ST-01","Água Grande"]],"SV":[["SV-AH","Ahuachapán"],["SV-CA","Cabañas"],["SV-CH","Chalatenango"],["SV-CU","Cuscatlán"],["SV-LI","La Libertad"],["SV-PA","La Paz"],["SV-UN","La Unión"],["SV-MO","Morazán"],["SV-SM","San Miguel"],["SV-SS","San Salvador"],["SV-SV","San Vicente"],["SV-SA","Santa Ana"],["SV-SO","Sonsonate"],["SV-US","Usulután"]],"SY":[["SY-LA","Al Lādhiqīyah"],["SY-QU","Al Qunayţirah"],["SY-HA","Al Ḩasakah"],["SY-RA","Ar Raqqah"],["SY-SU","As Suwaydā'"],["SY-DR","Dar'ā"],["SY-DY","Dayr az Zawr"],["SY-DI","Dimashq"],["SY-ID","Idlib"],["SY-RD","Rīf Dimashq"],["SY-TA","Ţarţūs"],["SY-HL","Ḩalab"],["SY-HM","Ḩamāh"],["SY-HI","Ḩimş"]],"SZ":[["SZ-HH","Hhohho"],["SZ-LU","Lubombo"],["SZ-MA","Manzini"],["SZ-SH","Shiselweni"]],"TD":[["TD-BG","Bahr el Ghazal"],["TD-BA","Batha"],["TD-BO","Borkou"],["TD-CB","Chari-Baguirmi"],["TD-EE","Ennedi-Est"],["TD-EO","Ennedi-Ouest"],["TD-GR","Guéra"],["TD-HL","Hadjer Lamis"],["TD-KA","Kanem"],["TD-LC","Lac"],["TD-LO","Logone-Occidental"],["TD-LR","Logone-Oriental"],["TD-MA","Mandoul"],["TD-ME","Mayo-Kebbi-Est"],["TD-MO","Mayo-Kebbi-Ouest"],["TD-MC","Moyen-Chari"],["TD-OD","Ouaddaï"],["TD-SA","Salamat"],["TD-SI","Sila"],["TD-TA","Tandjilé"],["TD-TI","Tibesti"],["TD-ND","Ville de Ndjamena"],["TD-WF","Wadi Fira"]],"TG":[["TG-C","Centrale"],["TG-K","Kara"],["TG-M","Maritime (Région)"],["TG-P","Plateaux"],["TG-S","Savanes"]],"TH":[["TH-37","Amnat Charoen"],["TH-15","Ang Thong"],["TH-38","Bueng Kan"],["TH-31","Buri Ram"],["TH-24","Chachoengsao"],["TH-18","Chai Nat"],["TH-36","Chaiyaphum"],["TH-22","Chanthaburi"],["TH-50","Chiang Mai"],["TH-57","Chiang Rai"],["TH-20","Chon Buri"],["TH-86","Chumphon"],["TH-46","Kalasin"],["TH-62","Kamphaeng Phet"],["TH-71","Kanchanaburi"],["TH-40","Khon Kaen"],["TH-81","Krabi"],["TH-10","Krung Thep Maha Nakhon"],["TH-52","Lampang"],["TH-51","Lamphun"],["TH-42","Loei"],["TH-16","Lop Buri"],["TH-58","Mae Hong Son"],["TH-44","Maha Sarakham"],["TH-49","Mukdahan"],["TH-26","Nakhon Nayok"],["TH-73","Nakhon Pathom"],["TH-48","Nakhon Phanom"],["TH-30","Nakhon Ratchasima"],["TH-60","Nakhon Sawan"],["TH-80","Nakhon Si Thammarat"],["TH-55","Nan"],["TH-96","Narathiwat"],["TH-39","Nong Bua Lam Phu"],["TH-43","Nong Khai"],["TH-12","Nonthaburi"],["TH-13","Pathum Thani"],["TH-94","Pattani"],["TH-82","Phangnga"],["TH-93","Phatthalung"],["TH-S","Phatthaya"],["TH-56","Phayao"],["TH-67","Phetchabun"],["TH-76","Phetchaburi"],["TH-66","Phichit"],["TH-65","Phitsanulok"],["TH-14","Phra Nakhon Si Ayutthaya"],["TH-54","Phrae"],["TH-83","Phuket"],["TH-25","Prachin Buri"],["TH-77","Prachuap Khiri Khan"],["TH-85","Ranong"],["TH-70","Ratchaburi"],["TH-21","Rayong"],["TH-45","Roi Et"],["TH-27","Sa Kaeo"],["TH-47","Sakon Nakhon"],["TH-11","Samut Prakan"],["TH-74","Samut Sakhon"],["TH-75","Samut Songkhram"],["TH-19","Saraburi"],["TH-91","Satun"],["TH-33","Si Sa Ket"],["TH-17","Sing Buri"],["TH-90","Songkhla"],["TH-64","Sukhothai"],["TH-72","Suphan Buri"],["TH-84","Surat Thani"],["TH-32","Surin"],["TH-63","Tak"],["TH-92","Trang"],["TH-23","Trat"],["TH-34","Ubon Ratchathani"],["TH-41","Udon Thani"],["TH-61","Uthai Thani"],["TH-53","Uttaradit"],["TH-95","Yala"],["TH-35","Yasothon"]],"TJ":[["TJ-DU","Dushanbe"],["TJ-KT","Khatlon"],["TJ-GB","Kŭhistoni Badakhshon"],["TJ-SU","Sughd"],["TJ-RA","nohiyahoi tobei jumhurí"]],"TL":[["TL-AL","Aileu"],["TL-AN","Ainaro"],["TL-BA","Baucau"],["TL-BO","Bobonaro"],["TL-CO","Cova Lima"],["TL-DI","Díli"],["TL-ER","Ermera"],["TL-LA","Lautein"],["TL-LI","Likisá"],["TL-MT","Manatuto"],["TL-MF","Manufahi"],["TL-OE","Oekusi-Ambenu"],["TL-VI","Vikeke"]],"TM":[["TM-A","Ahal"],["TM-S","Aşgabat"],["TM-B","Balkan"],["TM-D","Daşoguz"],["TM-L","Lebap"],["TM-M","Mary"]],"TN":[["TN-13","Ben Arous"],["TN-23","Bizerte"],["TN-31","Béja"],["TN-81","Gabès"],["TN-71","Gafsa"],["TN-32","Jendouba"],["TN-41","Kairouan"],["TN-42","Kasserine"],["TN-73","Kébili"],["TN-12","L'Ariana"],["TN-14","La Manouba"],["TN-33","Le Kef"],["TN-53","Mahdia"],["TN-52","Monastir"],["TN-82","Médenine"],["TN-21","Nabeul"],["TN-61","Sfax"],["TN-43","Sidi Bouzid"],["TN-34","Siliana"],["TN-51","Sousse"],["TN-83","Tataouine"],["TN-72","Tozeur"],["TN-11","Tunis"],["TN-22","Zaghouan"]],"TO":[["TO-01","'Eua"],["TO-02","Ha'apai"],["TO-03","Niuas"],["TO-04","Tongatapu"],["TO-05","Vava'u"]],"TR":[["TR-01","Adana"],["TR-02","Adıyaman"],["TR-03","Afyonkarahisar"],["TR-68","Aksaray"],["TR-05","Amasya"],["TR-06","Ankara"],["TR-07","Antalya"],["TR-75","Ardahan"],["TR-08","Artvin"],["TR-09","Aydın"],["TR-04","Ağrı"],["TR-10","Balıkesir"],["TR-74","Bartın"],["TR-72","Batman"],["TR-69","Bayburt"],["TR-11","Bilecik"],["TR-12","Bingöl"],["TR-13","Bitlis"],["TR-14","Bolu"],["TR-15","Burdur"],["TR-16","Bursa"],["TR-20","Denizli"],["TR-21","Diyarbakır"],["TR-81","Düzce"],["TR-22","Edirne"],["TR-23","Elazığ"],["TR-24","Erzincan"],["TR-25","Erzurum"],["TR-26","Eskişehir"],["TR-27","Gaziantep"],["TR-28","Giresun"],["TR-29","Gümüşhane"],["TR-30","Hakkâri"],["TR-31","Hatay"],["TR-32","Isparta"],["TR-76","Iğdır"],["TR-46","Kahramanmaraş"],["TR-78","Karabük"],["TR-70","Karaman"],["TR-36","Kars"],["TR-37","Kastamonu"],["TR-38","Kayseri"],["TR-79","Kilis"],["TR-41","Kocaeli"],["TR-42","Konya"],["TR-43","Kütahya"],["TR-39","Kırklareli"],["TR-71","Kırıkkale"],["TR-40","Kırşehir"],["TR-44","Malatya"],["TR-45","Manisa"],["TR-47","Mardin"],["TR-33","Mersin"],["TR-48","Muğla"],["TR-49","Muş"],["TR-50","Nevşehir"],["TR-51","Niğde"],["TR-52","Ordu"],["TR-80","Osmaniye"],["TR-53","Rize"],["TR-54","Sakarya"],["TR-55","Samsun"],["TR-56","Siirt"],["TR-57","Sinop"],["TR-58","Sivas"],["TR-59","Tekirdağ"],["TR-60","Tokat"],["TR-61","Trabzon"],["TR-62","Tunceli"],["TR-64","Uşak"],["TR-65","Van"],["TR-77","Yalova"],["TR-66","Yozgat"],["TR-67","Zonguldak"],["TR-17","Çanakkale"],["TR-18","Çankırı"],["TR-19","Çorum"],["TR-34","İstanbul"],["TR-35","İzmir"],["TR-63","Şanlıurfa"],["TR-73","Şırnak"]],"TT":[["TT-ARI","Arima"],["TT-CHA","Chaguanas"],["TT-CTT","Couva-Tabaquite-Talparo"],["TT-DMN","Diego Martin"],["TT-MRC","Mayaro-Rio Claro"],["TT-PED","Penal-Debe"],["TT-PTF","Point Fortin"],["TT-POS","Port of Spain"],["TT-PRT","Princes Town"],["TT-SFO","San Fernando"],["TT-SJL","San Juan-Laventille"],["TT-SGE","Sangre Grande"],["TT-SIP","Siparia"],["TT-TOB","Tobago"],["TT-TUP","Tunapuna-Piarco"]],"TV":[["TV-FUN","Funafuti"],["TV-NMG","Nanumaga"],["TV-NMA","Nanumea"],["TV-NIT","Niutao"],["TV-NUI","Nui"],["TV-NKF","Nukufetau"],["TV-NKL","Nukulaelae"],["TV-VAI","Vaitupu"]],"TW":[["TW-CHA","Changhua"],["TW-CYI","Chiayi"],["TW-CYQ","Chiayi"],["TW-HSQ","Hsinchu"],["TW-HSZ","Hsinchu"],["TW-HUA","Hualien"],["TW-KHH","Kaohsiung"],["TW-KEE","Keelung"],["TW-KIN","Kinmen"],["TW-LIE","Lienchiang"],["TW-MIA","Miaoli"],["TW-NAN","Nantou"],["TW-NWT","New Taipei"],["TW-PEN","Penghu"],["TW-PIF","Pingtung"],["TW-TXG","Taichung"],["TW-TNN","Tainan"],["TW-TPE","Taipei"],["TW-TTT","Taitung"],["TW-TAO","Taoyuan"],["TW-ILA","Yilan"],["TW-YUN","Yunlin"]],"TZ":[["TZ-01","Arusha"],["TZ-19","Coast"],["TZ-02","Dar es Salaam"],["TZ-03","Dodoma"],["TZ-27","Geita"],["TZ-04","Iringa"],["TZ-05","Kagera"],["TZ-28","Katavi"],["TZ-08","Kigoma"],["TZ-09","Kilimanjaro"],["TZ-12","Lindi"],["TZ-26","Manyara"],["TZ-13","Mara"],["TZ-14","Mbeya"],["TZ-16","Morogoro"],["TZ-17","Mtwara"],["TZ-18","Mwanza"],["TZ-29","Njombe"],["TZ-06","Pemba North"],["TZ-10","Pemba South"],["TZ-20","Rukwa"],["TZ-21","Ruvuma"],["TZ-22","Shinyanga"],["TZ-30","Simiyu"],["TZ-23","Singida"],["TZ-31","Songwe"],["TZ-24","Tabora"],["TZ-25","Tanga"],["TZ-07","Zanzibar North"],["TZ-11","Zanzibar South"],["TZ-15","Zanzibar West"]],"UA":[["UA-43","Avtonomna Respublika Krym"],["UA-71","Cherkaska oblast"],["UA-74","Chernihivska oblast"],["UA-77","Chernivetska oblast"],["UA-12","Dnipropetrovska oblast"],["UA-14","Donetska oblast"],["UA-26","Ivano-Frankivska oblast"],["UA-63","Kharkivska oblast"],["UA-65","Khersonska oblast"],["UA-68","Khmelnytska oblast"],["UA-35","Kirovohradska oblast"],["UA-30","Kyiv"],["UA-32","Kyivska oblast"],["UA-09","Luhanska oblast"],["UA-46","Lvivska oblast"],["UA-48","Mykolaivska oblast"],["UA-51","Odeska oblast"],["UA-53","Poltavska oblast"],["UA-56","Rivnenska oblast"],["UA-40","Sevastopol"],["UA-59","Sumska oblast"],["UA-61","Ternopilska oblast"],["UA-05","Vinnytska oblast"],["UA-07","Volynska oblast"],["UA-21","Zakarpatska oblast"],["UA-23","Zaporizka oblast"],["UA-18","Zhytomyrska oblast"]],"UG":[["UG-C","Central"],["UG-E","Eastern"],["UG-N","Northern"],["UG-W","Western"]],"UM":[["UM-81","Baker Island"],["UM-84","Howland Island"],["UM-86","Jarvis Island"],["UM-67","Johnston Atoll"],["UM-89","Kingman Reef"],["UM-71","Midway Islands"],["UM-76","Navassa Island"],["UM-95","Palmyra Atoll"],["UM-79","Wake Island"]],"US":[["US-AL","Alabama"],["US-AK","Alaska"],["US-AS","American Samoa"],["US-AZ","Arizona"],["US-AR","Arkansas"],["US-CA","California"],["US-CO","Colorado"],["US-CT","Connecticut"],["US-DE","Delaware"],["US-DC","District of Columbia"],["US-FL","Florida"],["US-GA","Georgia"],["US-GU","Guam"],["US-HI","Hawaii"],["US-ID","Idaho"],["US-IL","Illinois"],["US-IN","Indiana"],["US-IA","Iowa"],["US-KS","Kansas"],["US-KY","Kentucky"],["US-LA","Louisiana"],["US-ME","Maine"],["US-MD","Maryland"],["US-MA","Massachusetts"],["US-MI","Michigan"],["US-MN","Minnesota"],["US-MS","Mississippi"],["US-MO","Missouri"],["US-MT","Montana"],["US-NE","Nebraska"],["US-NV","Nevada"],["US-NH","New Hampshire"],["US-NJ","New Jersey"],["US-NM","New Mexico"],["US-NY","New York"],["US-NC","North Carolina"],["US-ND","North Dakota"],["US-MP","Northern Mariana Islands"],["US-OH","Ohio"],["US-OK","Oklahoma"],["US-OR","Oregon"],["US-PA","Pennsylvania"],["US-PR","Puerto Rico"],["US-RI","Rhode Island"],["US-SC","South Carolina"],["US-SD","South Dakota"],["US-TN","Tennessee"],["US-TX","Texas"],["US-UM","United States Minor Outlying Islands"],["US-UT","Utah"],["US-VT","Vermont"],["US-VI","Virgin Islands, U.S."],["US-VA","Virginia"],["US-WA","Washington"],["US-WV","West Virginia"],["US-WI","Wisconsin"],["US-WY","Wyoming"]],"UY":[["UY-AR","Artigas"],["UY-CA","Canelones"],["UY-CL","Cerro Largo"],["UY-CO","Colonia"],["UY-DU","Durazno"],["UY-FS","Flores"],["UY-FD","Florida"],["UY-LA","Lavalleja"],["UY-MA","Maldonado"],["UY-MO","Montevideo"],["UY-PA","Paysandú"],["UY-RV","Rivera"],["UY-RO","Rocha"],["UY-RN","Río Negro"],["UY-SA","Salto"],["UY-SJ","San José"],["UY-SO","Soriano"],["UY-TA","Tacuarembó"],["UY-TT","Treinta y Tres"]],"UZ":[["UZ-AN","Andijon"],["UZ-BU","Buxoro"],["UZ-FA","Farg‘ona"],["UZ-JI","Jizzax"],["UZ-NG","Namangan"],["UZ-NW","Navoiy"],["UZ-QA","Qashqadaryo"],["UZ-QR","Qoraqalpog‘iston Respublikasi"],["UZ-SA","Samarqand"],["UZ-SI","Sirdaryo"],["UZ-SU","Surxondaryo"],["UZ-TK","Toshkent"],["UZ-TO","Toshkent"],["UZ-XO","Xorazm"]],"VC":[["VC-01","Charlotte"],["VC-06","Grenadines"],["VC-02","Saint Andrew"],["VC-03","Saint David"],["VC-04","Saint George"],["VC-05","Saint Patrick"]],"VE":[["VE-Z","Amazonas"],["VE-B","Anzoátegui"],["VE-C","Apure"],["VE-D","Aragua"],["VE-E","Barinas"],["VE-F","Bolívar"],["VE-G","Carabobo"],["VE-H","Cojedes"],["VE-Y","Delta Amacuro"],["VE-W","Dependencias Federales"],["VE-A","Distrito Capital"],["VE-I","Falcón"],["VE-J","Guárico"],["VE-X","La Guaira"],["VE-K","Lara"],["VE-M","Miranda"],["VE-N","Monagas"],["VE-L","Mérida"],["VE-O","Nueva Esparta"],["VE-P","Portuguesa"],["VE-R","Sucre"],["VE-T","Trujillo"],["VE-S","Táchira"],["VE-U","Yaracuy"],["VE-V","Zulia"]],"VN":[["VN-44","An Giang"],["VN-43","Bà Rịa - Vũng Tàu"],["VN-57","Bình Dương"],["VN-58","Bình Phước"],["VN-40","Bình Thuận"],["VN-31","Bình Định"],["VN-55","Bạc Liêu"],["VN-54","Bắc Giang"],["VN-53","Bắc Kạn"],["VN-56","Bắc Ninh"],["VN-50","Bến Tre"],["VN-04","Cao Bằng"],["VN-59","Cà Mau"],["VN-CT","Cần Thơ"],["VN-30","Gia Lai"],["VN-03","Hà Giang"],["VN-63","Hà Nam"],["VN-HN","Hà Nội"],["VN-23","Hà Tĩnh"],["VN-14","Hòa Bình"],["VN-66","Hưng Yên"],["VN-61","Hải Dương"],["VN-HP","Hải Phòng"],["VN-73","Hậu Giang"],["VN-SG","Hồ Chí Minh"],["VN-34","Khánh Hòa"],["VN-47","Kiến Giang"],["VN-28","Kon Tum"],["VN-01","Lai Châu"],["VN-41","Long An"],["VN-02","Lào Cai"],["VN-35","Lâm Đồng"],["VN-09","Lạng Sơn"],["VN-67","Nam Định"],["VN-22","Nghệ An"],["VN-18","Ninh Bình"],["VN-36","Ninh Thuận"],["VN-68","Phú Thọ"],["VN-32","Phú Yên"],["VN-24","Quảng Bình"],["VN-27","Quảng Nam"],["VN-29","Quảng Ngãi"],["VN-13","Quảng Ninh"],["VN-25","Quảng Trị"],["VN-52","Sóc Trăng"],["VN-05","Sơn La"],["VN-21","Thanh Hóa"],["VN-20","Thái Bình"],["VN-69","Thái Nguyên"],["VN-26","Thừa Thiên-Huế"],["VN-46","Tiền Giang"],["VN-51","Trà Vinh"],["VN-07","Tuyên Quang"],["VN-37","Tây Ninh"],["VN-49","Vĩnh Long"],["VN-70","Vĩnh Phúc"],["VN-06","Yên Bái"],["VN-71","Điện Biên"],["VN-DN","Đà Nẵng"],["VN-33","Đắk Lắk"],["VN-72","Đắk Nông"],["VN-39","Đồng Nai"],["VN-45","Đồng Tháp"]],"VU":[["VU-MAP","Malampa"],["VU-PAM","Pénama"],["VU-SAM","Sanma"],["VU-SEE","Shéfa"],["VU-TAE","Taféa"],["VU-TOB","Torba"]],"WF":[["WF-AL","Alo"],["WF-SG","Sigave"],["WF-UV","Uvea"]],"WS":[["WS-AA","A'ana"],["WS-AL","Aiga-i-le-Tai"],["WS-AT","Atua"],["WS-FA","Fa'asaleleaga"],["WS-GE","Gaga'emauga"],["WS-GI","Gagaifomauga"],["WS-PA","Palauli"],["WS-SA","Satupa'itea"],["WS-TU","Tuamasaga"],["WS-VF","Va'a-o-Fonoti"],["WS-VS","Vaisigano"]],"YE":[["YE-AB","Abyan"],["YE-BA","Al Bayḑā’"],["YE-JA","Al Jawf"],["YE-MR","Al Mahrah"],["YE-MW","Al Maḩwīt"],["YE-HU","Al Ḩudaydah"],["YE-SA","Amānat al ‘Āşimah [city]"],["YE-SU","Arkhabīl Suquţrá"],["YE-DA","Aḑ Ḑāli‘"],["YE-DH","Dhamār"],["YE-IB","Ibb"],["YE-LA","Laḩij"],["YE-MA","Ma’rib"],["YE-RA","Raymah"],["YE-SH","Shabwah"],["YE-TA","Tāʻizz"],["YE-SN","Şanʻā’"],["YE-SD","Şāʻdah"],["YE-HJ","Ḩajjah"],["YE-HD","Ḩaḑramawt"],["YE-AD","‘Adan"],["YE-AM","‘Amrān"]],"ZA":[["ZA-EC","Eastern Cape"],["ZA-FS","Free State"],["ZA-GP","Gauteng"],["ZA-KZN","Kwazulu-Natal"],["ZA-LP","Limpopo"],["ZA-MP","Mpumalanga"],["ZA-NW","North-West"],["ZA-NC","Northern Cape"],["ZA-WC","Western Cape"]],"ZM":[["ZM-02","Central"],["ZM-08","Copperbelt"],["ZM-03","Eastern"],["ZM-04","Luapula"],["ZM-09","Lusaka"],["ZM-10","Muchinga"],["ZM-06","North-Western"],["ZM-05","Northern"],["ZM-07","Southern"],["ZM-01","Western"]],"ZW":[["ZW-BU","Bulawayo"],["ZW-HA","Harare"],["ZW-MA","Manicaland"],["ZW-MC","Mashonaland Central"],["ZW-ME","Mashonaland East"],["ZW-MW","Mashonaland West"],["ZW-MV","Masvingo"],["ZW-MN","Matabeleland North"],["ZW-MS","Matabeleland South"],["ZW-MI","Midlands"]]}};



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
  const [kpiTab, setKpiTab] = useState<PathId>("campus");

  const currentPath =
    AMBASSADOR_PATHS.find((p) => p.id === activePath) ?? AMBASSADOR_PATHS[0];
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
