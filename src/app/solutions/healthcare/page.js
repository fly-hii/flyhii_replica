"use client";

import SolutionTemplate from "@/components/SolutionTemplate";

const pageData = {
  "brand": "Flyhii",
  "vertical": "Healthcare",
  "primaryBuyers": "Chief Medical Officers, VP of Operations, R&D Directors",
  "hero": {
    "headline": "From discovery to delivery to *recovery*",
    "subhead": "Transform patient outcomes and operational efficiency. Flyhii's Healthcare platform accelerates R&D, secures supply chains, and automates patient triage—empowering Medical Officers to deliver care without compromise.",
    "ctaSoft": "Book a demo",
    "ctaDirect": "Transform Care →",
    "trustBadges": [
      "HIPAA Compliant",
      "SOC 2",
      "21 CFR Part 11",
      "GDPR",
      "PHI Protected"
    ]
  },
  "socialProof": {
    "subhead": "Powering innovation for top hospitals and life science firms."
  },
  "whyUs": {
    "headline": "*Compliant* at every layer",
    "paragraph": "In healthcare, generic AI is a massive liability. Flyhii provides a specialized, HIPAA-compliant intelligence platform that protects PHI while driving clinical and operational breakthroughs.",
    "cardA": {
      "heading": "Every operation, one platform",
      "description": "Unify clinical research data, supply chain metrics, and patient communications securely."
    },
    "cardB": {
      "heading": "Uncompromising PHI protection",
      "description": "Strict data boundaries ensure patient health information is never compromised or used to train public models."
    },
    "statNumber": "30%",
    "statLabel": "reduction in critical medical supply stockouts."
  },
  "capabilities": [
    {
      "name": "Discovery Acceleration",
      "color": "#00e5ff",
      "introSentence": "Accelerate Life Sciences",
      "headline": "Analyze vast datasets of genomic sequencing, clinical trial results, and literature.",
      "description": "The agent identifies patterns and potential drug targets, vastly reducing the early-stage discovery timeline.",
      "features": [
        "Genomic Analysis",
        "Trial Matching",
        "Data Synthesis",
        "Secure Processing"
      ]
    },
    {
      "name": "Supply Chain Resiliency",
      "color": "#00e5ff",
      "introSentence": "Never Run Out",
      "headline": "Predict supply shortages before they impact patient care.",
      "description": "The system analyzes usage rates, seasonal trends, and global supply chain data to automate procurement and optimize inventory.",
      "features": [
        "Predictive Ordering",
        "Usage Tracking",
        "Shortage Alerts",
        "Vendor Sync"
      ]
    },
    {
      "name": "Remote Care Triage",
      "color": "#00e5ff",
      "introSentence": "Route Patients Safely",
      "headline": "Deploy conversational agents to handle initial symptom collection and administrative questions.",
      "description": "The system safely routes patients to the appropriate clinical setting based on urgency, fully compliant with care protocols.",
      "features": [
        "Symptom Intake",
        "Clinical Routing",
        "24/7 Availability",
        "EHR Integration"
      ]
    }
  ],
  "transition": {
    "headline": "Built for the Chief Medical Officer. Designed for the Frontline.",
    "subhead": "Innovation in healthcare demands absolute security. Flyhii gives leadership airtight HIPAA compliance, and frontline staff the automation they need to focus on patients."
  },
  "caseStudy": {
    "headline": "30% reduction in critical supply stockouts",
    "tags": [
      "Regional Health System",
      "Hospital Network",
      "5,000+ Beds"
    ],
    "stats": [
      {
        "value": "30%",
        "label": "Fewer Stockouts"
      },
      {
        "value": "20%",
        "label": "Cost Savings"
      },
      {
        "value": "100%",
        "label": "HIPAA Secure"
      },
      {
        "value": "90-Day",
        "label": "Rollout"
      }
    ],
    "problem": "A regional health system struggled with volatile medical supply availability, leading to hoarded inventory and occasional critical shortages.",
    "intervention": "They deployed Flyhii's Healthcare System to connect EHR usage data directly to predictive procurement models.",
    "outcome": "Stockouts of critical items dropped by 30%, while overall inventory holding costs decreased by 20% due to optimized ordering."
  },
  "testimonial": {
    "quote": "Flyhii didn't just optimize our inventory; it fundamentally *secured our ability to deliver care*. The system predicts our needs before we even realize them.",
    "attribution": "VP of Operations, Regional Health Network"
  },
  "platformSection": {
    "headline": "The proprietary infrastructure behind every patient outcome",
    "paragraph": "Flyhii is powered by four unified layers: the Intelligence Layer for AI processing, the Integration Hub for connections, the Security Core for compliance, and the Workflow Engine for execution.",
    "features": [
      {
        "name": "Intelligence Layer",
        "description": "Clinical NLP and predictive modeling."
      },
      {
        "name": "Integration Hub",
        "description": "Deep integrations with Epic, Cerner, and ERPs."
      },
      {
        "name": "Security Core",
        "description": "Absolute PHI protection and HIPAA compliance."
      },
      {
        "name": "Workflow Engine",
        "description": "Secure patient messaging and procurement alerts."
      }
    ]
  },
  "complianceSection": {
    "eyebrow": "HEALTHCARE-GRADE COMPLIANCE",
    "headline": "What your CISO and Privacy Officers will ask for",
    "paragraph": "We protect PHI with military-grade encryption and adhere to strict regulatory frameworks for digital health records and clinical trials.",
    "certs": [
      {
        "name": "HIPAA",
        "status": "Ready"
      },
      {
        "name": "21 CFR Part 11",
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
        "name": "HITRUST",
        "status": "In flight"
      }
    ]
  },
  "resources": [
    {
      "type": "Whitepaper",
      "title": "AI in the Clinical Supply Chain.",
      "description": "",
      "cta": "Read Whitepaper"
    },
    {
      "type": "Playbook",
      "title": "Safe Patient Triage Automation.",
      "description": "",
      "cta": "Get Playbook"
    },
    {
      "type": "Report",
      "title": "2024 Digital Health Security Benchmarks.",
      "description": "",
      "cta": "Download Report"
    }
  ],
  "finalCta": {
    "headline": "From discovery to delivery to *recovery*",
    "paragraph": "Stop letting operational friction impact care. Deploy Flyhii today and see intelligent, compliant healthcare operations live in week 1.",
    "ctaSoft": "Book a demo",
    "ctaDirect": "Transform Care →",
    "fineprint": "Pilot programs available. Connects securely to your existing EHR."
  }
};

export default function Page() {
  return <SolutionTemplate pageData={pageData} />;
}
