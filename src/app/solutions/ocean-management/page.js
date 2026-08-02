"use client";

import SolutionTemplate from "@/components/SolutionTemplate";

const pageData = {
  "brand": "Flyhii",
  "vertical": "Ocean Management",
  "primaryBuyers": "Port Directors, Maritime Operations Heads, Logistics VPs",
  "hero": {
    "headline": "From berth to cargo to *clearance*",
    "subhead": "Eliminate port congestion and manual paperwork. Flyhii's Ocean Management platform automates berth scheduling, cargo tracking, and customs prep—empowering Port Directors to run predictable, compliant operations.",
    "ctaSoft": "Book a demo",
    "ctaDirect": "Clear Cargo Faster →",
    "trustBadges": [
      "SOC 2",
      "IMO Cyber-Risk Aligned",
      "GDPR",
      "Data Isolation",
      "Audit Trails"
    ]
  },
  "socialProof": {
    "subhead": "Powering operations for major ports and shipping lines."
  },
  "whyUs": {
    "headline": "*Synchronized* at every layer",
    "paragraph": "Maritime logistics is plagued by siloed data. Flyhii provides a governed, real-time platform that unifies operations while adhering to strict international maritime guidelines.",
    "cardA": {
      "heading": "Every terminal, one platform",
      "description": "Unify vessel tracking, yard management, and customs data. A single source of truth for all stakeholders."
    },
    "cardB": {
      "heading": "Secure maritime data",
      "description": "Protect sensitive cargo manifests and shipping routes with end-to-end encryption."
    },
    "statNumber": "35%",
    "statLabel": "reduction in average vessel wait times at anchorage."
  },
  "capabilities": [
    {
      "name": "Berth Scheduling",
      "color": "#00e5ff",
      "introSentence": "Sequence Autonomously",
      "headline": "Predict vessel arrivals based on AIS data and weather patterns.",
      "description": "The system dynamically assigns berths and cranes to minimize turnaround time and avoid demurrage fees.",
      "features": [
        "AIS Data Sync",
        "Dynamic Sequencing",
        "Weather Impact",
        "Demurrage Reduction"
      ]
    },
    {
      "name": "Cargo Tracking",
      "color": "#00e5ff",
      "introSentence": "Pinpoint Every Container",
      "headline": "Gain real-time visibility into container status from ship to yard to gate.",
      "description": "Automated alerts notify stakeholders of delays, inspections, or temperature deviations in reefers.",
      "features": [
        "Yard Visibility",
        "Reefer Monitoring",
        "Gate Integration",
        "Delay Alerts"
      ]
    },
    {
      "name": "Customs Clearance Prep",
      "color": "#00e5ff",
      "introSentence": "Clear Faster",
      "headline": "Automatically extract data from Bills of Lading and commercial invoices to pre-fill customs declarations.",
      "description": "Identify missing documentation before the vessel even docks.",
      "features": [
        "BoL Parsing",
        "Auto-Declaration",
        "Compliance Checks",
        "Fast-Track Clearance"
      ]
    }
  ],
  "transition": {
    "headline": "Built for the Port Director. Designed for the Terminal Operator.",
    "subhead": "Scale and security are non-negotiable. Flyhii gives leadership the macro visibility they need, and terminal operators the micro-decisions they rely on."
  },
  "caseStudy": {
    "headline": "12-hour faster customs clearance",
    "tags": [
      "Major Port Authority",
      "Maritime",
      "2M+ TEUs/year"
    ],
    "stats": [
      {
        "value": "35%",
        "label": "Less Wait Time"
      },
      {
        "value": "12hr",
        "label": "Faster Clearance"
      },
      {
        "value": "Zero",
        "label": "Data Breaches"
      },
      {
        "value": "60-Day",
        "label": "Rollout"
      }
    ],
    "problem": "A major port authority struggled with manual customs document processing, causing yard congestion and delayed freight release.",
    "intervention": "They deployed Flyhii's Ocean Management system to auto-parse inbound manifests and pre-clear containers.",
    "outcome": "Clearance times dropped by 12 hours on average, drastically reducing yard dwell times and increasing overall port throughput."
  },
  "testimonial": {
    "quote": "Flyhii didn't just digitize our paperwork; it brought *perfect synchronization* to our entire terminal. We now process more cargo with fewer delays than ever.",
    "attribution": "Head of Operations, Top 10 Global Port"
  },
  "platformSection": {
    "headline": "The proprietary infrastructure behind every cleared container",
    "paragraph": "Flyhii is powered by four unified layers: the Intelligence Layer for AI processing, the Integration Hub for connections, the Security Core for compliance, and the Workflow Engine for execution.",
    "features": [
      {
        "name": "Intelligence Layer",
        "description": "Predictive ETA modeling and document parsing."
      },
      {
        "name": "Integration Hub",
        "description": "Connections to AIS providers, TOS, and customs portals."
      },
      {
        "name": "Security Core",
        "description": "IMO cyber-risk compliance and data protection."
      },
      {
        "name": "Workflow Engine",
        "description": "Automated stakeholder notifications."
      }
    ]
  },
  "complianceSection": {
    "eyebrow": "MARITIME-GRADE COMPLIANCE",
    "headline": "What your Chief Security Officer will ask for",
    "paragraph": "We adhere strictly to international maritime cybersecurity guidelines to protect your operational technology and data.",
    "certs": [
      {
        "name": "IMO Cyber-Risk",
        "status": "Aligned"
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
        "name": "ISO 27001",
        "status": "In flight"
      },
      {
        "name": "Trade Compliance",
        "status": "Ready"
      }
    ]
  },
  "resources": [
    {
      "type": "Whitepaper",
      "title": "AI in the Container Terminal.",
      "description": "",
      "cta": "Read Whitepaper"
    },
    {
      "type": "Playbook",
      "title": "Automating Customs Prep.",
      "description": "A guide to faster release.",
      "cta": "Get Playbook"
    },
    {
      "type": "Report",
      "title": "2024 Port Operations Benchmarks.",
      "description": "",
      "cta": "Download Report"
    }
  ],
  "finalCta": {
    "headline": "From berth to cargo to *clearance*",
    "paragraph": "Stop letting congestion slow you down. Deploy Flyhii today and see synchronized, compliant maritime operations live in week 1.",
    "ctaSoft": "Book a demo",
    "ctaDirect": "Clear Cargo Faster →",
    "fineprint": "Pilot programs available. Integrates with your existing TOS."
  }
};

export default function Page() {
  return <SolutionTemplate pageData={pageData} />;
}
