import React from "react";
import type { Metadata } from "next";
import {
  SolutionPageTemplate,
  type SolutionPageConfig,
} from "@/components/solutions/SolutionPageTemplate";

export const metadata: Metadata = {
  title: "Government & Public Sector",
  description:
    "Issue tamper-proof certificates, licences and civic registries that citizens and institutions can verify, with controlled deployments that keep sensitive citizen data protected.",
};

const GOVERNMENT_PUBLIC_SECTOR_CONFIG: SolutionPageConfig = {
  heroTitleWhite: "VERIFIABLE",
  heroTitleMuted: "PUBLIC",
  heroTitleAccent: "RECORDS.",
  heroSubtitle:
    "Issue tamper-proof certificates, licences and civic registries that citizens and institutions can verify, with controlled deployments that keep sensitive citizen data protected.",
  heroPrimaryCta: "Contact sales",
  heroSecondaryCta: "Security & compliance",
  heroImage: "/images/government/hero-india-gate.webp",
  stats: [
    { label: "RECORDS", value: "QR", sublabel: "public verification" },
    { label: "COST", value: "~0.001", sublabel: "MSTC per transaction" },
    { label: "CONSENSUS", value: "PoSA", sublabel: "deterministic finality" },
    { label: "AUDIT", value: "MST Scan", sublabel: "transparent records" },
  ],
  capabilitiesTitleTop: "PUBLIC TRUST,",
  capabilitiesTitleAccent: "PROVABLE BY DESIGN.",
  capabilities: [
    {
      num: "01",
      title: "Tamper-proof public records",
      description:
        "Anchor certificates, licences and registry entries on chain, so any later change is detectable and the official record stays intact.",
      image: "/images/government/cap-public-records-archive.webp",
      ctaLabel: "Explore Tamper-proof public records",
    },
    {
      num: "02",
      title: "Citizen identity and certificates",
      description:
        "Issue digital certificates that citizens can present and departments, banks or employers can verify with a simple QR scan.",
      image: "/images/government/cap-citizen-certificates.webp",
      ctaLabel: "Explore Citizen identity and certificates",
    },
    {
      num: "03",
      title: "Transparent disbursement",
      description:
        "Record grant and welfare disbursements on chain, giving departments and auditors a clear trail from approval to recipient.",
      image: "/images/government/cap-public-disbursement.webp",
      ctaLabel: "Explore Transparent disbursement",
    },
    {
      num: "04",
      title: "Land and registry integrity",
      description:
        "Keep land titles and civic registries consistent and traceable, with a signed history of every update.",
      image: "/images/government/cap-land-registry.webp",
      ctaLabel: "Explore Land and registry integrity",
    },
  ],
  replaceDeployWithEngage: true,
  caseStudiesTitleTop: "BUILT FOR",
  caseStudiesTitleAccent: "PUBLIC SERVICES.",
  caseStudies: [
    {
      eyebrow: "USE CASE · DOCUMENT VERIFICATION",
      title: "ProofEasy",
      description:
        "ProofEasy anchors documents on chain and verifies them with a QR scan.",
      image: "/images/government/card-proofeasy-documents.webp",
      tags: ["Tamper proof records", "QR verification"],
      ctaLabel: "Explore ProofEasy",
    },
    {
      eyebrow: "USE CASE · LAND RECORDS",
      title: "Land records",
      description:
        "Keep land titles and registry updates immutable and traceable, with provenance anyone authorised can check.",
      image: "/images/government/card-land-records.webp",
      tags: ["Immutable title", "Provenance"],
      ctaLabel: "Request Demo",
    },
    {
      eyebrow: "USE CASE · CIVIC CREDENTIALS",
      title: "On-chain certificates",
      description:
        "Issue licences and civic certificates that citizens and institutions can verify in seconds.",
      image: "/images/government/card-civic-certificates.webp",
      tags: ["Issuer-signed", "Instant checks"],
      ctaLabel: "Request Demo",
    },
  ],
  complianceTitleTop: "CERTIFIED",
  complianceTitleAccent: "AND AUDITED.",
  complianceMeta: "ISO/IEC/SOC STANDARDS & PROTOCOL VERIFICATION",
  complianceItems: [
    {
      title: "ISO 9001",
      badge: "CERTIFIED",
      description: "2015 · Quality Management Systems",
    },
    {
      title: "ISO/IEC 27001",
      badge: "CERTIFIED",
      description: "2022 · Information Security Management",
    },
    {
      title: "ISO/IEC 20000-1",
      badge: "CERTIFIED",
      description: "2018 · IT Service Management",
    },
    {
      title: "ISO/IEC 42001",
      badge: "CERTIFIED",
      description: "2023 · AI Management Systems",
    },
    {
      title: "SOC 2",
      badge: "PLANNED",
      description: "Enterprise Security & Availability Controls",
    },
    {
      title: "QuillAudits",
      badge: "AUDITED",
      description: "Smart Contract & Protocol Security Audit · 07-2026",
    },
  ],
  engageTitleTop: "FROM IDEA TO",
  engageTitleAccent: "PRODUCTION.",
  engagePhases: [
    {
      num: "01",
      title: "Discovery",
      description:
        "Map your records, citizen services, data controls and stakeholders with our solutions team.",
      footerTag: "ARCHITECTURE BLUEPRINT",
    },
    {
      num: "02",
      title: "Proof of concept",
      description: "A working prototype on MST testnet in weeks.",
      footerTag: "TESTNET PROTOTYPE",
    },
    {
      num: "03",
      title: "Pilot",
      description:
        "Run with real users and departmental data under agreed success criteria.",
      footerTag: "PRODUCTION READINESS REVIEW",
    },
    {
      num: "04",
      title: "Production",
      description: "Go live with monitoring, support and a clear upgrade path.",
      footerTag: "MAINNET / CONSORTIUM LAUNCH",
    },
  ],
  contactTitleTop: "DEPLOY YOUR",
  contactTitleAccent: "PUBLIC SECTOR USE CASE.",
  contactSubtitle:
    "Connect with the Masterstroke Technosoft engineering team in Pune to scope public records, citizen certificate or hybrid Layer 1 pilots for your department.",
  contactLocation: "Pune, India · Public Sector Architecture",
  contactExploreLabel: "EXPLORE LIVE PROJECTS",
  contactNamePlaceholder: "Mahendra Dhomase",
  contactEmailPlaceholder: "team@company.com",
  contactUseCaseLabel: "Primary Use Case",
  contactUseCasePlaceholder:
    "Land Records, Citizen Certificates, Welfare Disbursement...",
  contactSubmitLabel: "Submit Public Sector Inquiry",
};

export default function GovernmentPublicSectorPage() {
  return <SolutionPageTemplate config={GOVERNMENT_PUBLIC_SECTOR_CONFIG} />;
}
