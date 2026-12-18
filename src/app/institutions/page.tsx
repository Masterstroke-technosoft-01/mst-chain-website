import React from "react";
import type { Metadata } from "next";
import {
  SolutionPageTemplate,
  type SolutionPageConfig,
} from "@/components/solutions/SolutionPageTemplate";

export const metadata: Metadata = {
  title: "Institutions",
  description:
    "Issue tokenized real world assets, fractional property shares and institutional instruments with clear, auditable ownership, settled on a PoSA network with deterministic finality.",
};

const INSTITUTIONS_CONFIG: SolutionPageConfig = {
  heroTitleWhite: "AUDITABLE",
  heroTitleMuted: "INSTITUTIONAL",
  heroTitleAccent: "SETTLEMENT.",
  heroSubtitle:
    "Issue tokenized real world assets, fractional property shares and institutional instruments with clear, auditable ownership, settled on a PoSA network with deterministic finality.",
  heroPrimaryCta: "Contact sales",
  heroSecondaryCta: "Security & compliance",
  heroImage: "/images/institutions/hero-financial-district.webp",
  stats: [
    { label: "SETTLEMENT", value: "PoSA", sublabel: "deterministic finality" },
    { label: "COST", value: "~0.001", sublabel: "MSTC per transaction" },
    { label: "COMPATIBLE", value: "EVM", sublabel: "Chain ID 4646" },
    { label: "AUDIT", value: "MST Scan", sublabel: "transparent records" },
  ],
  capabilitiesTitleTop: "TRUST BUILT",
  capabilitiesTitleAccent: "INTO EVERY RECORD.",
  capabilities: [
    {
      num: "01",
      title: "Auditable ownership",
      description:
        "Record issuance, ownership and transfers on chain, so every institutional instrument has a clear history that counterparties and auditors can check.",
      image: "/images/institutions/cap-auditable-ownership.webp",
      ctaLabel: "Explore Auditable ownership",
    },
    {
      num: "02",
      title: "Compliance-ready transparency",
      description:
        "Give compliance and risk teams a consistent, timestamped record of what happened and when, without relying on disconnected internal spreadsheets.",
      image: "/images/institutions/cap-compliance-transparency.webp",
      ctaLabel: "Explore Compliance-ready transparency",
    },
    {
      num: "03",
      title: "Permissioned and hybrid workflows",
      description:
        "Keep sensitive institutional workflows in controlled environments, and settle to the public PoSA Layer 1 when you need deterministic finality.",
      image: "/images/institutions/cap-permissioned-workflows.webp",
      ctaLabel: "Explore Permissioned and hybrid workflows",
    },
    {
      num: "04",
      title: "Predictable costs",
      description:
        "Fees around 0.001 MSTC keep settlement costs low and predictable, from a handful of institutional transfers to high volumes.",
      image: "/images/institutions/cap-predictable-costs.webp",
      ctaLabel: "Explore Predictable costs",
    },
  ],
  replaceDeployWithEngage: true,
  caseStudiesTitleTop: "BUILT FOR",
  caseStudiesTitleAccent: "INSTITUTIONS.",
  caseStudies: [
    {
      eyebrow: "USE CASE · TOKENIZATION",
      title: "Real world assets",
      description:
        "Tokenize property shares and institutional instruments with clear, auditable ownership and deterministic finality.",
      image: "/images/institutions/card-real-world-assets.webp",
      tags: ["Fractional ownership", "Auditable records"],
      ctaLabel: "Request Demo",
    },
    {
      eyebrow: "USE CASE · DOCUMENT VERIFICATION",
      title: "ProofEasy",
      description:
        "ProofEasy anchors documents on chain and verifies them with a QR scan.",
      image: "/images/institutions/card-proofeasy-documents.webp",
      tags: ["Tamper proof records", "QR verification"],
      ctaLabel: "Explore ProofEasy",
    },
    {
      eyebrow: "USE CASE · PAYMENTS",
      title: "ChainPay",
      description:
        "ChainPay accepts crypto payments with ultra low fees for merchants.",
      image: "/images/institutions/card-chainpay-payments.webp",
      tags: ["Merchant gateway", "Fast settlement"],
      ctaLabel: "Explore ChainPay",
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
        "Map your instruments, settlement flows, controls and stakeholders with our solutions team.",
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
      description: "Run with real users and data under agreed success criteria.",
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
  contactTitleAccent: "INSTITUTIONAL USE CASE.",
  contactSubtitle:
    "Connect with the Masterstroke Technosoft engineering team in Pune to scope tokenization, settlement or hybrid Layer 1 pilots for your institution.",
  contactLocation: "Pune, India · Institutional Architecture",
  contactExploreLabel: "EXPLORE LIVE PROJECTS",
  contactNamePlaceholder: "Mahendra Dhomase",
  contactEmailPlaceholder: "team@company.com",
  contactUseCaseLabel: "Primary Use Case",
  contactUseCasePlaceholder:
    "RWA Tokenization, Institutional Settlement, Audit Trails...",
  contactSubmitLabel: "Submit Institutional Inquiry",
};

export default function InstitutionsPage() {
  return <SolutionPageTemplate config={INSTITUTIONS_CONFIG} />;
}
