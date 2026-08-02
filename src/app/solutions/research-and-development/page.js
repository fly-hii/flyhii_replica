"use client";

import SolutionTemplate from "@/components/SolutionTemplate";

const pageData = {
  "brand": "Flyhii",
  "vertical": "Research & Development",
  "primaryBuyers": "Head of R&D, Chief Innovation Officers, Lead Data Scientists",
  "hero": {
    "headline": "From hypothesis to model to *prototype*",
    "subhead": "Accelerate your innovation pipeline. Flyhii's R&D platform automates literature discovery, data modeling, and simulation—empowering Innovation Officers to move from concept to creation faster and more securely.",
    "ctaSoft": "Book a demo",
    "ctaDirect": "Accelerate R&D →",
    "trustBadges": [
      "SOC 2",
      "IP Protection",
      "Data Provenance",
      "End-to-End Encryption",
      "Private Tenant"
    ]
  },
  "socialProof": {
    "subhead": "Powering breakthroughs for the world's leading research teams."
  },
  "whyUs": {
    "headline": "*Proprietary* at every layer",
    "paragraph": "Public AI models leak your most valuable asset: your IP. Flyhii provides a secure, walled-garden intelligence platform that accelerates research without compromising your proprietary data.",
    "cardA": {
      "heading": "Every experiment, one platform",
      "description": "Unify literature review, experimental data, and simulation results in one searchable knowledge base."
    },
    "cardB": {
      "heading": "Absolute IP protection",
      "description": "Your data and models remain entirely within your private tenant. Zero cross-training on your discoveries."
    },
    "statNumber": "40%",
    "statLabel": "reduction in the concept-to-prototype lifecycle."
  },
  "capabilities": [
    {
      "name": "Literature Discovery",
      "color": "#00e5ff",
      "introSentence": "Synthesize the Science",
      "headline": "The agent scans millions of academic papers, patents, and internal documents overnight.",
      "description": "It extracts methodologies and synthesizes findings into actionable executive summaries.",
      "features": [
        "Deep Scanning",
        "Patent Analysis",
        "Synthesis",
        "Citation Tracking"
      ]
    },
    {
      "name": "Rapid Data Modeling",
      "color": "#00e5ff",
      "introSentence": "Turn Data into Models",
      "headline": "Upload raw experimental data and let the agent automatically clean, normalize, and generate baseline predictive models.",
      "description": "Focus your data scientists on refinement, not plumbing.",
      "features": [
        "Auto-Cleaning",
        "Baseline Generation",
        "Feature Engineering",
        "Version Control"
      ]
    },
    {
      "name": "Prototype Simulation",
      "color": "#00e5ff",
      "introSentence": "Test Virtually",
      "headline": "Run thousands of virtual scenarios using your generated models before committing to physical prototyping.",
      "description": "Identify optimal parameters and edge-case failures instantly.",
      "features": [
        "Scenario Running",
        "Parameter Optimization",
        "Failure Prediction",
        "Visual Outputs"
      ]
    }
  ],
  "transition": {
    "headline": "Built for the Chief Innovation Officer. Designed for the Data Scientist.",
    "subhead": "Innovation requires both boundless exploration and strict IP security. Flyhii gives leadership airtight data protection, and scientists the tools to iterate 10x faster."
  },
  "caseStudy": {
    "headline": "40% faster time-to-prototype",
    "tags": [
      "Global Manufacturing",
      "Materials R&D",
      "500+ Researchers"
    ],
    "stats": [
      {
        "value": "40%",
        "label": "Faster Delivery"
      },
      {
        "value": "10x",
        "label": "Lit Review"
      },
      {
        "value": "100%",
        "label": "Secure"
      },
      {
        "value": "6-Month",
        "label": "ROI"
      }
    ],
    "problem": "A global manufacturer spent months manually reviewing patents and cleaning experimental data before they could even begin modeling a new composite material.",
    "intervention": "They deployed Flyhii's R&D System to automate literature synthesis and baseline model generation.",
    "outcome": "The team moved from hypothesis to physical prototype 40% faster, securing a major patent ahead of competitors."
  },
  "testimonial": {
    "quote": "Flyhii didn't just give us a tool; it gave us a *force multiplier* for our entire lab. We synthesize more data in a weekend than we used to in a quarter.",
    "attribution": "Head of R&D, Fortune 500 Materials Firm"
  },
  "platformSection": {
    "headline": "The proprietary infrastructure behind every breakthrough",
    "paragraph": "Flyhii is powered by four unified layers: the Intelligence Layer for AI processing, the Integration Hub for connections, the Security Core for compliance, and the Workflow Engine for execution.",
    "features": [
      {
        "name": "Intelligence Layer",
        "description": "Deep learning models and semantic search."
      },
      {
        "name": "Integration Hub",
        "description": "Connections to academic databases and lab equipment."
      },
      {
        "name": "Security Core",
        "description": "IP protection and data-provenance tracking."
      },
      {
        "name": "Workflow Engine",
        "description": "Automated experiment logging and reporting."
      }
    ]
  },
  "complianceSection": {
    "eyebrow": "LAB-GRADE COMPLIANCE",
    "headline": "What your Chief Legal Officer will ask for",
    "paragraph": "Your discoveries are protected by strict data boundaries. We provide comprehensive data-provenance tracking to support your patent applications.",
    "certs": [
      {
        "name": "IP/Data Provenance",
        "status": "Ready"
      },
      {
        "name": "SOC 2 Type II",
        "status": "Ready"
      },
      {
        "name": "GDPR",
        "status": "Ready"
      },
      {
        "name": "Private Tenant",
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
      "title": "AI in the Modern Lab.",
      "description": "",
      "cta": "Read Whitepaper"
    },
    {
      "type": "Playbook",
      "title": "Securing Proprietary Models.",
      "description": "A guide for R&D.",
      "cta": "Get Playbook"
    },
    {
      "type": "Report",
      "title": "2024 Innovation Acceleration Metrics.",
      "description": "",
      "cta": "Download Report"
    }
  ],
  "finalCta": {
    "headline": "From hypothesis to model to *prototype*",
    "paragraph": "Stop wasting time on manual data prep. Deploy Flyhii today and see secure, accelerated research live in week 1.",
    "ctaSoft": "Book a demo",
    "ctaDirect": "Accelerate R&D →",
    "fineprint": "Pilot programs available with strict NDA and IP protections."
  }
};

export default function Page() {
  return <SolutionTemplate pageData={pageData} />;
}
