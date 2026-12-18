import React from "react";
import type { Metadata } from "next";
import {
  SolutionPageTemplate,
  type SolutionPageConfig,
} from "@/components/solutions/SolutionPageTemplate";

export const metadata: Metadata = {
  title: "Education & Academics",
  description:
    "Issue tamper-proof degrees and certificates with ProofEasy, train students on real Web3 projects with Masterstroke Academy, and run buildathons on MST Chain.",
};

const EDUCATION_ACADEMICS_CONFIG: SolutionPageConfig = {
  heroTitleWhite: "CERTIFICATES",
  heroTitleMuted: "ANYONE CAN",
  heroTitleAccent: "VERIFY.",
  heroSubtitle:
    "Issue tamper-proof degrees and certificates with ProofEasy, train students on real Web3 projects with Masterstroke Academy, and run buildathons on MST Chain.",
  heroPrimaryCta: "Contact sales",
  heroSecondaryCta: "Security & compliance",
  heroImage: "/images/education/hero-students-coding.webp",
  stats: [
    { label: "VERIFY", value: "QR", sublabel: "instant checks" },
    { label: "COST", value: "~0.001", sublabel: "MSTC per transaction" },
    { label: "COMPATIBLE", value: "EVM", sublabel: "Chain ID 4646" },
    { label: "AUDIT", value: "MST Scan", sublabel: "transparent records" },
  ],
  capabilitiesTitleTop: "CREDENTIALS ANYONE",
  capabilitiesTitleAccent: "CAN TRUST.",
  capabilities: [
    {
      num: "01",
      title: "Tamper-proof degrees",
      description:
        "Issue degrees and certificates with ProofEasy, anchored on chain so they cannot be altered or forged after issue.",
      image: "/images/education/cap-tamper-proof-degrees.webp",
      ctaLabel: "Explore Tamper-proof degrees",
    },
    {
      num: "02",
      title: "Instant verification",
      description:
        "Employers and institutions verify a certificate with a QR scan, without contacting the issuing university or college.",
      image: "/images/education/cap-instant-verification.webp",
      ctaLabel: "Explore Instant verification",
    },
    {
      num: "03",
      title: "Real Web3 skills",
      description:
        "Train students on real Web3 projects with Masterstroke Academy, and run campus MST Buildathons on MST Chain.",
      image: "/images/education/cap-web3-skills-buildathon.webp",
      ctaLabel: "Explore Real Web3 skills",
    },
    {
      num: "04",
      title: "Transcripts and micro-credentials",
      description:
        "Record transcripts and micro-credentials so universities, colleges and employers can confirm skills that ship.",
      image: "/images/education/cap-transcripts-library.webp",
      ctaLabel: "Explore Transcripts and micro-credentials",
    },
  ],
  replaceDeployWithEngage: true,
  caseStudiesTitleTop: "BUILT FOR",
  caseStudiesTitleAccent: "EDUCATION.",
  caseStudies: [
    {
      eyebrow: "PRODUCT · DOCUMENT VERIFICATION",
      title: "ProofEasy",
      description:
        "ProofEasy anchors documents on chain and verifies them with a QR scan.",
      image: "/images/education/card-proofeasy-lecture.webp",
      tags: ["Tamper proof records", "QR verification"],
      ctaLabel: "Explore ProofEasy",
    },
    {
      eyebrow: "USE CASE · EDUCATION CREDENTIALS",
      title: "Education credentials",
      description:
        "On chain certificates that employers and institutions can verify in seconds.",
      image: "/images/education/card-education-credentials.webp",
      tags: ["Issuer-signed", "Instant checks"],
      ctaLabel: "Request Demo",
    },
    {
      eyebrow: "PROGRAMME · SKILLS & BUILDATHONS",
      title: "Masterstroke Academy",
      description:
        "Train students on real Web3 projects with Masterstroke Academy, and run buildathons on MST Chain.",
      image: "/images/education/card-masterstroke-academy.webp",
      tags: ["Real projects", "Campus buildathons"],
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
        "Map your credential types, student records, verifiers and stakeholders with our solutions team.",
      footerTag: "ARCHITECTURE BLUEPRINT",
    },
    {
      num: "02",
      title: "Proof of concept",
      description: "A working credential prototype on MST testnet in weeks.",
      footerTag: "TESTNET PROTOTYPE",
    },
    {
      num: "03",
      title: "Pilot",
      description:
        "Issue with real students and employers under agreed success criteria.",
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
  contactTitleAccent: "EDUCATION USE CASE.",
  contactSubtitle:
    "Connect with the Masterstroke Technosoft engineering team in Pune to scope credential, transcript or campus buildathon pilots for your institution.",
  contactLocation: "Pune, India · Education Architecture",
  contactExploreLabel: "EXPLORE LIVE PROJECTS",
  contactNamePlaceholder: "Mahendra Dhomase",
  contactEmailPlaceholder: "team@company.com",
  contactUseCaseLabel: "Primary Use Case",
  contactUseCasePlaceholder:
    "Degree Certificates, Transcripts, Micro-credentials...",
  contactSubmitLabel: "Submit Education Inquiry",
};

export default function EducationAcademicsPage() {
  return <SolutionPageTemplate config={EDUCATION_ACADEMICS_CONFIG} />;
}
