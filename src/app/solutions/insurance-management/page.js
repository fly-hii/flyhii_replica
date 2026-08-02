"use client";

import SolutionTemplate from "@/components/SolutionTemplate";

const pageData = {
  "brand": "Flyhii",
  "vertical": "Insurance Management",
  "primaryBuyers": "Chief Claims Officers, VP of Underwriting, Ops Directors",
  "hero": {
    "headline": "From claim to assessment to *payout*",
    "subhead": "Stop making policyholders wait. Flyhii's Insurance Management platform automates claims intake, risk assessment, and payout routing—empowering Claims Officers to scale operations while lowering risk exposure.",
    "ctaSoft": "Book a demo",
    "ctaDirect": "Automate Claims →",
    "trustBadges": [
      "SOC 2",
      "GDPR",
      "IRDAI Aligned",
      "Data Encryption",
      "Immutable Logs"
    ]
  },
  "socialProof": {
    "subhead": "Processing millions in claims for modern carriers."
  },
  "whyUs": {
    "headline": "*Precise* at every layer",
    "paragraph": "Legacy claims software relies on slow, manual data entry. Flyhii provides a governed, intelligent platform that extracts meaning from damage photos and documents in seconds, maintaining perfect auditability.",
    "cardA": {
      "heading": "Every policy, one platform",
      "description": "Unify underwriting, claims intake, and settlement in a single core workflow."
    },
    "cardB": {
      "heading": "Auditable decisions",
      "description": "Every auto-approved claim includes a clear, traceable logic path for regulatory review."
    },
    "statNumber": "50%",
    "statLabel": "reduction in average time-to-settlement for standard claims."
  },
  "capabilities": [
    {
      "name": "Automated Claims Intake",
      "color": "#00e5ff",
      "introSentence": "Intake Without Delay",
      "headline": "Customers submit photos and damage reports via any channel.",
      "description": "The agent uses computer vision and NLP to extract key details, instantly creating a structured claim file without human data entry.",
      "features": [
        "Image Parsing",
        "NLP Extraction",
        "Omnichannel FNOL",
        "Instant Structuring"
      ]
    },
    {
      "name": "AI Risk Assessment",
      "color": "#00e5ff",
      "introSentence": "Underwrite Smarter",
      "headline": "Analyze applicant data against vast historical datasets and third-party risk APIs.",
      "description": "The system generates comprehensive risk scores and pricing recommendations for underwriters in real-time.",
      "features": [
        "API Integration",
        "Predictive Scoring",
        "Pricing Models",
        "Fraud Flagging"
      ]
    },
    {
      "name": "Rapid Payout Routing",
      "color": "#00e5ff",
      "introSentence": "Settle in Seconds",
      "headline": "Define strict business rules for auto-adjudication.",
      "description": "Low-risk, standard claims are approved and routed for payment instantly, while edge cases are seamlessly handed off to senior adjusters.",
      "features": [
        "Auto-Adjudication",
        "Rule Engine",
        "Smart Routing",
        "Fast Settlement"
      ]
    }
  ],
  "transition": {
    "headline": "Built for the Chief Claims Officer. Designed for the Adjuster.",
    "subhead": "Speed and accuracy are no longer a trade-off. Flyhii gives leadership airtight risk controls, and adjusters the freedom to focus on complex, high-value cases."
  },
  "caseStudy": {
    "headline": "50% faster claims processing",
    "tags": [
      "National Carrier",
      "P&C Insurance",
      "2M+ Policies"
    ],
    "stats": [
      {
        "value": "50%",
        "label": "Faster Settlements"
      },
      {
        "value": "25%",
        "label": "Less Admin"
      },
      {
        "value": "Zero",
        "label": "Fraud Slips"
      },
      {
        "value": "60-Day",
        "label": "Rollout"
      }
    ],
    "problem": "A national P&C carrier was overwhelmed by a backlog of minor auto claims, resulting in poor customer satisfaction and high adjuster burnout.",
    "intervention": "They deployed Flyhii's Insurance System to auto-adjudicate low-impact collision claims using image analysis.",
    "outcome": "Settlement times dropped from weeks to days, CSAT scores surged, and adjusters refocused entirely on severe, complex claims."
  },
  "testimonial": {
    "quote": "Flyhii didn't just speed up our workflow; it gave us *unprecedented clarity* into our risk exposure. Our customers are thrilled, and our underwriters are empowered.",
    "attribution": "Chief Claims Officer, Top Tier Insurance Provider"
  },
  "platformSection": {
    "headline": "The proprietary infrastructure behind every settled claim",
    "paragraph": "Flyhii is powered by four unified layers: the Intelligence Layer for AI processing, the Integration Hub for connections, the Security Core for compliance, and the Workflow Engine for execution.",
    "features": [
      {
        "name": "Intelligence Layer",
        "description": "Computer vision for damage assessment and NLP."
      },
      {
        "name": "Integration Hub",
        "description": "Native integrations with Guidewire, Duck Creek, and CRM."
      },
      {
        "name": "Security Core",
        "description": "PII protection and strict data retention."
      },
      {
        "name": "Workflow Engine",
        "description": "Claims routing and automated communications."
      }
    ]
  },
  "complianceSection": {
    "eyebrow": "INSURANCE-GRADE COMPLIANCE",
    "headline": "What your Risk and Legal teams will ask for",
    "paragraph": "We ensure every automated decision is explainable and compliant with regional insurance regulations and data privacy laws.",
    "certs": [
      {
        "name": "SOC 2 Type II",
        "status": "Ready"
      },
      {
        "name": "GDPR & CCPA",
        "status": "Ready"
      },
      {
        "name": "IRDAI Guidelines",
        "status": "Aligned"
      },
      {
        "name": "Explainable AI Logs",
        "status": "Ready"
      },
      {
        "name": "ISO 27001",
        "status": "In flight"
      }
    ]
  },
  "resources": [
    {
      "type": "Whitepaper",
      "title": "The Future of Auto-Adjudication.",
      "description": "",
      "cta": "Read Whitepaper"
    },
    {
      "type": "Playbook",
      "title": "Modernizing the FNOL Experience.",
      "description": "",
      "cta": "Get Playbook"
    },
    {
      "type": "Report",
      "title": "2024 Claims Processing Benchmarks.",
      "description": "",
      "cta": "Download Report"
    }
  ],
  "finalCta": {
    "headline": "From claim to assessment to *payout*",
    "paragraph": "Stop making your policyholders wait. Deploy Flyhii today and see intelligent, compliant claims automation live in week 1.",
    "ctaSoft": "Book a demo",
    "ctaDirect": "Automate Claims →",
    "fineprint": "Pilot programs available. Connects to your existing core systems seamlessly."
  }
};

export default function Page() {
  return <SolutionTemplate pageData={pageData} />;
}
