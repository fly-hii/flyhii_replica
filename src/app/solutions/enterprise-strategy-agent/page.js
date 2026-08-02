"use client";

import SolutionTemplate from "@/components/SolutionTemplate";

const pageData = {
  "brand": "Flyhii",
  "vertical": "Enterprise Strategy",
  "primaryBuyers": "PE Partners, VC Analysts, Strategy Directors",
  "hero": {
    "headline": "From deal flow to diligence to *decision*",
    "subhead": "Equip your investment team with unmatched decision intelligence. Flyhii's Strategy Agent automates market discovery, financial diligence, and competitor tracking—delivering insights securely to PE Partners and Strategy Directors.",
    "ctaSoft": "Book a demo",
    "ctaDirect": "Start Screening →",
    "trustBadges": [
      "SOC 2",
      "NDA-Grade Security",
      "End-to-End Encryption",
      "Data Isolation",
      "GDPR"
    ]
  },
  "socialProof": {
    "subhead": "Powering intelligence for top-tier PE, VC, and Strategy teams."
  },
  "whyUs": {
    "headline": "*Confidential* at every layer",
    "paragraph": "Public AI tools leak your proprietary investment thesis. Flyhii provides a walled-garden intelligence platform that respects NDAs and strictly governs data access.",
    "cardA": {
      "heading": "Every market signal, one platform",
      "description": "Consolidate news, financial filings, and alternative data into a single, queryable truth source."
    },
    "cardB": {
      "heading": "Absolute data privacy",
      "description": "Your deal memos and proprietary models never leave your secure environment. Total traceability for every query."
    },
    "statNumber": "60%",
    "statLabel": "reduction in manual diligence time per target."
  },
  "capabilities": [
    {
      "name": "Market Discovery",
      "color": "#00e5ff",
      "introSentence": "Uncover Hidden Deals",
      "headline": "Scan global databases, news feeds, and private registries autonomously.",
      "description": "The agent surfaces high-fit targets based on your specific investment criteria. Never miss a market signal.",
      "features": [
        "Global Scanning",
        "Custom Criteria",
        "Real-time Alerts",
        "Signal Scoring"
      ]
    },
    {
      "name": "Automated Diligence",
      "color": "#00e5ff",
      "introSentence": "Accelerate the Deep Dive",
      "headline": "Upload VDR documents and let the agent extract key financial metrics, risk factors, and contract anomalies.",
      "description": "Summaries are generated in minutes, backed by precise source citations.",
      "features": [
        "VDR Integration",
        "Financial Parsing",
        "Risk Flagging",
        "Source Citations"
      ]
    },
    {
      "name": "Competitor Tracking",
      "color": "#00e5ff",
      "introSentence": "Monitor the Landscape",
      "headline": "Track pricing changes, executive moves, and product launches across your portfolio's competitors.",
      "description": "Receive synthesized executive briefs weekly. Decisions are driven by measurable market shifts.",
      "features": [
        "Price Tracking",
        "Exec Moves",
        "Weekly Briefs",
        "Sentiment Analysis"
      ]
    }
  ],
  "transition": {
    "headline": "Built for the Managing Partner. Designed for the Deal Analyst.",
    "subhead": "Strategic advantage requires both speed and security. Flyhii gives leadership airtight confidentiality, and analysts the tools to screen markets 3x faster."
  },
  "caseStudy": {
    "headline": "3x more deals screened per quarter",
    "tags": [
      "Private Equity",
      "Mid-Market",
      "$5B AUM"
    ],
    "stats": [
      {
        "value": "60%",
        "label": "Faster Diligence"
      },
      {
        "value": "3x",
        "label": "Deal Flow"
      },
      {
        "value": "100%",
        "label": "Secure"
      },
      {
        "value": "30-Day",
        "label": "ROI"
      }
    ],
    "problem": "A mid-market PE firm struggled to process the sheer volume of inbound CIMs.",
    "intervention": "They deployed Flyhii's Strategy Agent to auto-screen CIMs against their proprietary thesis.",
    "outcome": "The firm tripled their screening capacity without adding headcount, securing two proprietary deals ahead of the market."
  },
  "testimonial": {
    "quote": "Flyhii transformed our diligence process from a manual bottleneck into a *competitive weapon*. We now underwrite deals with unprecedented speed and zero security compromises.",
    "attribution": "Managing Partner, Top 50 Global PE Firm"
  },
  "platformSection": {
    "headline": "The proprietary infrastructure behind every strategic decision",
    "paragraph": "Flyhii is powered by four unified layers: the Intelligence Layer for AI processing, the Integration Hub for connections, the Security Core for compliance, and the Workflow Engine for execution.",
    "features": [
      {
        "name": "Intelligence Layer",
        "description": "Financial modeling and semantic analysis."
      },
      {
        "name": "Integration Hub",
        "description": "Connections to premium data providers and VDRs."
      },
      {
        "name": "Security Core",
        "description": "NDA-grade data isolation."
      },
      {
        "name": "Workflow Engine",
        "description": "Automated alerting and report generation."
      }
    ]
  },
  "complianceSection": {
    "eyebrow": "STRATEGY-GRADE COMPLIANCE",
    "headline": "What your Chief Compliance Officer will ask for",
    "paragraph": "Your thesis is your edge. We guarantee strict data boundaries—no cross-tenant leakage, no model training on your proprietary insights.",
    "certs": [
      {
        "name": "SOC 2 Type II",
        "status": "Ready"
      },
      {
        "name": "GDPR",
        "status": "Ready"
      },
      {
        "name": "NDA-Grade Isolation",
        "status": "Ready"
      },
      {
        "name": "ISO 27001",
        "status": "In flight"
      },
      {
        "name": "FINRA Guidelines",
        "status": "Aligned"
      }
    ]
  },
  "resources": [
    {
      "type": "Report",
      "title": "The AI-Augmented Deal Team.",
      "description": "Benchmarks for 2024.",
      "cta": "Read Report"
    },
    {
      "type": "Playbook",
      "title": "Automating Financial Diligence.",
      "description": "A step-by-step guide.",
      "cta": "Get Playbook"
    },
    {
      "type": "Whitepaper",
      "title": "Data Security in Modern PE.",
      "description": "Protecting the thesis.",
      "cta": "Download Whitepaper"
    }
  ],
  "finalCta": {
    "headline": "From deal flow to *decision*",
    "paragraph": "Stop drowning in documents and start closing deals. Deploy Flyhii today and see actionable intelligence live in week 1.",
    "ctaSoft": "Book a demo",
    "ctaDirect": "Start Screening →",
    "fineprint": "Pilot programs available with strict NDA protections."
  }
};

export default function Page() {
  return <SolutionTemplate pageData={pageData} />;
}
