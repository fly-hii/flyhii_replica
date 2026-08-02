"use client";

import SolutionTemplate from "@/components/SolutionTemplate";

const pageData = {
  "brand": "Flyhii",
  "vertical": "Recruitment",
  "primaryBuyers": "Talent Acquisition Leaders, HR Directors, CHROs",
  "hero": {
    "headline": "From sourcing to screening to *signed offer*",
    "subhead": "Win top talent faster than the competition. Flyhii's Recruitment Agent automates sourcing, candidate screening, and complex scheduling—empowering TA Leaders to focus on closing, not coordinating.",
    "ctaSoft": "Book a demo",
    "ctaDirect": "Hire Faster →",
    "trustBadges": [
      "SOC 2",
      "GDPR",
      "Fair-Hiring Compliant",
      "EEO Aligned",
      "Data Retention"
    ]
  },
  "socialProof": {
    "subhead": "Scaling teams for the world's fastest-growing companies."
  },
  "whyUs": {
    "headline": "*Unbiased* at every layer",
    "paragraph": "Standard recruiting tools introduce bias and friction. Flyhii provides a governed, fair-hiring platform that standardizes evaluation and ensures an exceptional candidate experience.",
    "cardA": {
      "heading": "Every touchpoint, one platform",
      "description": "Unify outreach, screening, and calendar logistics. Replace fragmented point solutions with one intelligent workflow."
    },
    "cardB": {
      "heading": "Auditable fairness",
      "description": "Every screening decision is logged against objective criteria. Ensure compliance with fair-hiring laws through complete traceability."
    },
    "statNumber": "70%",
    "statLabel": "reduction in average time-to-hire across technical roles."
  },
  "capabilities": [
    {
      "name": "Intelligent Sourcing",
      "color": "#00e5ff",
      "introSentence": "Find Hidden Talent",
      "headline": "Scan professional networks and internal ATS databases to surface high-potential passive candidates.",
      "description": "The agent crafts hyper-personalized outreach sequences that drive replies.",
      "features": [
        "Deep Search",
        "Personalized Outreach",
        "ATS Sync",
        "Reply Tracking"
      ]
    },
    {
      "name": "Automated Screening",
      "color": "#00e5ff",
      "introSentence": "Evaluate Without Bias",
      "headline": "Deploy conversational agents to conduct initial assessments 24/7.",
      "description": "Candidates are evaluated objectively on skills and experience, generating ranked shortlists with concrete justifications.",
      "features": [
        "24/7 Chat/Voice",
        "Objective Scoring",
        "Skill Validation",
        "Justified Rankings"
      ]
    },
    {
      "name": "Seamless Scheduling",
      "color": "#00e5ff",
      "introSentence": "Eliminate the Back-and-Forth",
      "headline": "Instantly coordinate across candidate availability and multi-interviewer panels.",
      "description": "The agent handles rescheduling, timezone math, and calendar invites autonomously. Measure drop-off rates effortlessly.",
      "features": [
        "Panel Coordination",
        "Timezone Math",
        "Auto-Rescheduling",
        "ATS Integration"
      ]
    }
  ],
  "transition": {
    "headline": "Built for the CHRO. Designed for the Recruiter.",
    "subhead": "Compliance and candidate experience must go hand-in-hand. Flyhii gives leadership the fair-hiring audit trails they need, and recruiters the automation they deserve."
  },
  "caseStudy": {
    "headline": "40 hours saved per recruiter every month",
    "tags": [
      "Tech Enterprise",
      "Hyper-growth",
      "5,000+ Employees"
    ],
    "stats": [
      {
        "value": "70%",
        "label": "Faster Hires"
      },
      {
        "value": "40hrs",
        "label": "Saved/mo"
      },
      {
        "value": "95%",
        "label": "CSAT"
      },
      {
        "value": "Zero",
        "label": "Bias Flags"
      }
    ],
    "problem": "A hyper-growth enterprise was losing engineering candidates to competitors due to a 4-week screening and scheduling bottleneck.",
    "intervention": "They deployed Flyhii's Recruitment Agent to handle all initial technical screens and panel scheduling autonomously.",
    "outcome": "Time-to-offer dropped to 8 days, candidate satisfaction soared, and recruiters refocused entirely on closing top choices."
  },
  "testimonial": {
    "quote": "Flyhii took the logistical nightmare out of high-volume hiring. Our recruiters are finally acting as strategic advisors, and our candidate experience is *flawless*.",
    "attribution": "VP of Talent Acquisition, Global Fintech Scale-up"
  },
  "platformSection": {
    "headline": "The proprietary infrastructure behind every successful hire",
    "paragraph": "Flyhii is powered by four unified layers: the Intelligence Layer for AI processing, the Integration Hub for connections, the Security Core for compliance, and the Workflow Engine for execution.",
    "features": [
      {
        "name": "Intelligence Layer",
        "description": "Unbiased semantic matching and conversational AI."
      },
      {
        "name": "Integration Hub",
        "description": "Deep integrations with Workday, Greenhouse, and Lever."
      },
      {
        "name": "Security Core",
        "description": "Strict data retention and PII protection."
      },
      {
        "name": "Workflow Engine",
        "description": "Automated follow-ups and calendar sync."
      }
    ]
  },
  "complianceSection": {
    "eyebrow": "HR-GRADE COMPLIANCE",
    "headline": "What your Legal and HR Ops teams will ask for",
    "paragraph": "Candidate data is heavily regulated. We automatically enforce data retention limits, anonymize PII where required, and maintain logs for EEO audits.",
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
        "name": "Fair-Hiring/EEO",
        "status": "Aligned"
      },
      {
        "name": "Data-Retention",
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
      "type": "Playbook",
      "title": "The Zero-Bias Hiring Process.",
      "description": "Structuring AI for fairness.",
      "cta": "Get Playbook"
    },
    {
      "type": "Report",
      "title": "2024 Candidate Experience Benchmarks.",
      "description": "",
      "cta": "Download Report"
    },
    {
      "type": "Whitepaper",
      "title": "Integrating AI with your ATS.",
      "description": "A technical guide.",
      "cta": "Read Whitepaper"
    }
  ],
  "finalCta": {
    "headline": "From sourcing to *signed offer*",
    "paragraph": "Stop losing candidates to slow processes. Deploy Flyhii today and see automated, compliant hiring workflows live in week 1.",
    "ctaSoft": "Book a demo",
    "ctaDirect": "Hire Faster →",
    "fineprint": "Pilot programs available. Connects to your ATS in minutes."
  }
};

export default function Page() {
  return <SolutionTemplate pageData={pageData} />;
}
