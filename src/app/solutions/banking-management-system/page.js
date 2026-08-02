"use client";

import SolutionTemplate from "@/components/SolutionTemplate";

const pageData = {
  "brand": "Flyhii",
  "vertical": "Banking Management",
  "primaryBuyers": "Chief Risk Officers, VP of Fraud, Head of Digital Banking",
  "hero": {
    "headline": "From transaction to detection to *resolution*",
    "subhead": "Protect your institution and your customers. Flyhii's Banking Management system automates fraud detection, KYC/AML compliance, and dispute resolution—empowering Risk Officers to secure operations at scale.",
    "ctaSoft": "Book a demo",
    "ctaDirect": "Secure Transactions →",
    "trustBadges": [
      "PCI-DSS",
      "SOC 2",
      "GDPR",
      "AML Compliant",
      "End-to-End Encryption"
    ]
  },
  "socialProof": {
    "subhead": "Securing billions in transactions for modern banks."
  },
  "whyUs": {
    "headline": "*Secure* at every layer",
    "paragraph": "Standard fraud tools generate endless false positives. Flyhii provides a governed, precision intelligence platform that catches real threats while ensuring frictionless customer experiences.",
    "cardA": {
      "heading": "Every transaction, one platform",
      "description": "Unify fraud detection, compliance screening, and customer disputes into a single risk dashboard."
    },
    "cardB": {
      "heading": "Immutable auditability",
      "description": "Every flagged transaction and KYC decision is logged with concrete justification for regulatory review."
    },
    "statNumber": "80%",
    "statLabel": "reduction in false-positive fraud alerts."
  },
  "capabilities": [
    {
      "name": "Transaction Monitoring",
      "color": "#00e5ff",
      "introSentence": "Detect Anomalies Instantly",
      "headline": "Analyze spending patterns, geolocation, and device data in milliseconds.",
      "description": "The system blocks fraudulent transactions before they settle, learning continuously from new threat vectors.",
      "features": [
        "Real-time Blocking",
        "Behavioral Analysis",
        "Device Fingerprinting",
        "Threat Intelligence"
      ]
    },
    {
      "name": "Automated KYC/AML",
      "color": "#00e5ff",
      "introSentence": "Verify Without Friction",
      "headline": "Onboard customers in minutes, not days.",
      "description": "The agent extracts data from ID documents, runs biometric checks, and screens against global sanctions lists autonomously.",
      "features": [
        "Biometric Checks",
        "Sanctions Screening",
        "ID Parsing",
        "Instant Approvals"
      ]
    },
    {
      "name": "Dispute Resolution",
      "color": "#00e5ff",
      "introSentence": "Resolve Chargebacks Faster",
      "headline": "Automate the intake and investigation of customer disputes.",
      "description": "The system gathers transaction evidence and compiles dispute packages for card networks, reducing manual review time.",
      "features": [
        "Evidence Gathering",
        "Auto-Packaging",
        "Network Rules",
        "Fast Resolution"
      ]
    }
  ],
  "transition": {
    "headline": "Built for the Chief Risk Officer. Designed for the Fraud Analyst.",
    "subhead": "Security shouldn't mean slowing down business. Flyhii gives leadership airtight regulatory compliance, and analysts the context they need to investigate faster."
  },
  "caseStudy": {
    "headline": "80% reduction in false-positive alerts",
    "tags": [
      "Challenger Bank",
      "Fintech",
      "5M+ Customers"
    ],
    "stats": [
      {
        "value": "80%",
        "label": "Fewer False Positives"
      },
      {
        "value": "5-min",
        "label": "KYC"
      },
      {
        "value": "Zero",
        "label": "Fines"
      },
      {
        "value": "90-Day",
        "label": "ROI"
      }
    ],
    "problem": "A rapidly growing challenger bank was overwhelmed by a legacy rules engine that flagged legitimate transactions, causing high customer churn.",
    "intervention": "They deployed Flyhii's Banking System to replace static rules with behavioral AI for transaction monitoring.",
    "outcome": "False positives plummeted by 80%, fraud loss rates decreased, and customer satisfaction scores reached an all-time high."
  },
  "testimonial": {
    "quote": "Flyhii completely modernized our risk operations. We catch *actual fraud* instantly, and our analysts no longer waste their days chasing false alarms.",
    "attribution": "Chief Risk Officer, Top 50 Regional Bank"
  },
  "platformSection": {
    "headline": "The proprietary infrastructure behind every secure transaction",
    "paragraph": "Flyhii is powered by four unified layers: the Intelligence Layer for AI processing, the Integration Hub for connections, the Security Core for compliance, and the Workflow Engine for execution.",
    "features": [
      {
        "name": "Intelligence Layer",
        "description": "Advanced anomaly detection and computer vision."
      },
      {
        "name": "Integration Hub",
        "description": "Connections to card networks, credit bureaus, and watchlists."
      },
      {
        "name": "Security Core",
        "description": "PCI-DSS compliance and data encryption."
      },
      {
        "name": "Workflow Engine",
        "description": "Automated case creation and alerting."
      }
    ]
  },
  "complianceSection": {
    "eyebrow": "BANKING-GRADE COMPLIANCE",
    "headline": "What your Regulators and Auditors will ask for",
    "paragraph": "We maintain strict adherence to global financial regulations, ensuring your data is localized, encrypted, and fully auditable.",
    "certs": [
      {
        "name": "PCI-DSS",
        "status": "Ready"
      },
      {
        "name": "SOC 2 Type II",
        "status": "Ready"
      },
      {
        "name": "GDPR & CCPA",
        "status": "Ready"
      },
      {
        "name": "AML/KYC",
        "status": "Aligned"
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
      "title": "The Next Generation of Fraud Detection.",
      "description": "",
      "cta": "Read Whitepaper"
    },
    {
      "type": "Playbook",
      "title": "Automating the Dispute Lifecycle.",
      "description": "",
      "cta": "Get Playbook"
    },
    {
      "type": "Report",
      "title": "2024 Financial Crime Trends.",
      "description": "",
      "cta": "Download Report"
    }
  ],
  "finalCta": {
    "headline": "From transaction to detection to *resolution*",
    "paragraph": "Stop losing money to fraud and false positives. Deploy Flyhii today and see intelligent, compliant risk management live in week 1.",
    "ctaSoft": "Book a demo",
    "ctaDirect": "Secure Transactions →",
    "fineprint": "Pilot programs available. Deploys securely in your virtual private cloud."
  }
};

export default function Page() {
  return <SolutionTemplate pageData={pageData} />;
}
