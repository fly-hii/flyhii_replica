"use client";

import SolutionTemplate from "@/components/SolutionTemplate";

const pageData = {
  "brand": "Flyhii",
  "vertical": "ETL Pipelines",
  "primaryBuyers": "Data Engineers, CDOs, VP of Engineering",
  "hero": {
    "headline": "From raw data to clean pipeline to *trusted insight*",
    "subhead": "Stop wrestling with broken pipelines. Flyhii's ETL Pipeline Agent automates data extraction, transformation, and self-healing error resolution—built securely for Data Engineers and CDOs to scale operations without the busywork.",
    "ctaSoft": "Book a demo",
    "ctaDirect": "Try ETL Agent →",
    "trustBadges": [
      "SOC 2",
      "GDPR Compliant",
      "End-to-End Encryption",
      "Automated Audit Trails",
      "Role-Based Access"
    ]
  },
  "socialProof": {
    "subhead": "Powering data infrastructure for modern enterprises."
  },
  "whyUs": {
    "headline": "*Governed* at every layer",
    "paragraph": "Generic AI tools can't be trusted with your core data infrastructure. Flyhii provides a specialized, traceable pipeline agent that enforces strict data boundaries while automating the heavy lifting.",
    "cardA": {
      "heading": "Every workflow, one platform",
      "description": "Consolidate extraction, transformation, and loading into a single autonomous engine. No more stitching together disparate tools."
    },
    "cardB": {
      "heading": "Complete traceability",
      "description": "Audit every schema change and data movement with immutable logs. Trust your data from source to destination."
    },
    "statNumber": "45%",
    "statLabel": "reduction in manual pipeline maintenance tasks."
  },
  "capabilities": [
    {
      "name": "Automated Extraction",
      "color": "#00e5ff",
      "introSentence": "Extract Without Limits",
      "headline": "Connect to structured databases, messy CSVs, or unstructured PDFs instantly.",
      "description": "The agent parses and categorizes data streams without manual mapping. You retain full control over connection parameters.",
      "features": [
        "Any Data Format",
        "Zero-Prep Sync",
        "Auto-Discovery",
        "Secure Connections"
      ]
    },
    {
      "name": "Real-time Transformation",
      "color": "#00e5ff",
      "introSentence": "Clean Data on the Fly",
      "headline": "Apply complex formatting rules and business logic as data moves.",
      "description": "The system normalizes fields and deduplicates records in milliseconds. Every transformation is logged and measurable.",
      "features": [
        "Sub-second Latency",
        "Custom Logic",
        "Auto-Normalization",
        "Deduplication"
      ]
    },
    {
      "name": "Lineage Tracking",
      "color": "#00e5ff",
      "introSentence": "Trace Every Byte",
      "headline": "Generate complete visual maps of data provenance automatically.",
      "description": "When errors occur, trace them back to the exact source instantly. Compliance and auditing become a one-click process.",
      "features": [
        "Visual Provenance",
        "Instant Audits",
        "Version History",
        "Impact Analysis"
      ]
    },
    {
      "name": "Error Resolution",
      "color": "#00e5ff",
      "introSentence": "Self-Healing Flows",
      "headline": "Detect schema drifts and format changes before they break downstream dashboards.",
      "description": "The agent automatically flags anomalies and applies corrective patches. Keep your data delivery SLAs intact.",
      "features": [
        "Auto-Correction",
        "Schema Drift Detection",
        "Alert Routing",
        "Zero Downtime"
      ]
    }
  ],
  "transition": {
    "headline": "Built for the strict CDO. Designed for the busy Data Engineer.",
    "subhead": "Governance and speed don't have to be at odds. Flyhii gives leadership the oversight they demand, and engineering the automation they crave."
  },
  "caseStudy": {
    "headline": "10x faster data integration",
    "tags": [
      "Enterprise SaaS",
      "Data Engineering",
      "High Volume"
    ],
    "stats": [
      {
        "value": "10x",
        "label": "Speed"
      },
      {
        "value": "99.9%",
        "label": "Uptime"
      },
      {
        "value": "0",
        "label": "Data Loss"
      },
      {
        "value": "14-Day",
        "label": "Deployment"
      }
    ],
    "problem": "A leading SaaS provider spent 40 hours a week manually fixing broken data pipelines and mapping new client sources.",
    "intervention": "They deployed Flyhii's ETL Agent to autonomously handle schema drift and standardize client data ingestion.",
    "outcome": "Engineering time spent on maintenance dropped to near zero, unlocking resources for core product development."
  },
  "testimonial": {
    "quote": "Flyhii didn't just speed up our pipelines; it gave us *absolute confidence* in our data accuracy. The automated lineage tracking alone saved us weeks of audit prep.",
    "attribution": "VP of Engineering, Global Logistics Provider"
  },
  "platformSection": {
    "headline": "The proprietary infrastructure behind every automated pipeline",
    "paragraph": "Flyhii is powered by four unified layers: the Intelligence Layer for AI processing, the Integration Hub for connections, the Security Core for compliance, and the Workflow Engine for execution.",
    "features": [
      {
        "name": "Intelligence Layer",
        "description": "Context-aware parsing and schema mapping."
      },
      {
        "name": "Integration Hub",
        "description": "200+ native connectors with secure protocols."
      },
      {
        "name": "Security Core",
        "description": "Enterprise-grade encryption and access controls."
      },
      {
        "name": "Workflow Engine",
        "description": "Resilient orchestration and scheduling."
      }
    ]
  },
  "complianceSection": {
    "eyebrow": "ENTERPRISE-GRADE COMPLIANCE",
    "headline": "What your CISO and Compliance Officers will ask for",
    "paragraph": "Your data never trains our core models. Every pipeline execution is isolated within your secure tenant and logged for immutable auditing.",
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
        "name": "Data-lineage tracking",
        "status": "Ready"
      },
      {
        "name": "HIPAA",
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
      "title": "Build Self-Healing Pipelines.",
      "description": "A guide to modern ETL automation.",
      "cta": "Read Whitepaper"
    },
    {
      "type": "Playbook",
      "title": "The Data Engineer's Guide to AI.",
      "description": "Reclaiming 20 hours a week.",
      "cta": "Get Playbook"
    },
    {
      "type": "Report",
      "title": "2024 Data Infrastructure Trends.",
      "description": "How top CDOs are scaling.",
      "cta": "Download Report"
    }
  ],
  "finalCta": {
    "headline": "From raw data to *trusted insight*",
    "paragraph": "Stop maintaining pipelines and start leveraging your data. Deploy Flyhii today and see automated, governed data flows live in week 1.",
    "ctaSoft": "Book a demo",
    "ctaDirect": "Try ETL Agent →",
    "fineprint": "Pilot programs available with full technical support and zero risk."
  }
};

export default function Page() {
  return <SolutionTemplate pageData={pageData} />;
}
