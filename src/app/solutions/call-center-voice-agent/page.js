"use client";

import SolutionTemplate from "@/components/SolutionTemplate";

const pageData = {
  "brand": "Flyhii",
  "vertical": "Call Center",
  "primaryBuyers": "VP of Customer Success, Contact Center Directors",
  "hero": {
    "headline": "From first contact to resolution to *retention*",
    "subhead": "Never put a customer on hold again. Flyhii's Voice Agent automates omnichannel support, triaging and resolving issues instantly—empowering Contact Center Directors to scale operations without sacrificing quality.",
    "ctaSoft": "Book a demo",
    "ctaDirect": "Hear It Live →",
    "trustBadges": [
      "SOC 2",
      "PCI-DSS",
      "GDPR",
      "Call-Recording Consent",
      "HIPAA Aligned"
    ]
  },
  "socialProof": {
    "subhead": "Delivering flawless customer experiences globally."
  },
  "whyUs": {
    "headline": "*Empathetic* at every layer",
    "paragraph": "Standard IVRs frustrate customers. Flyhii provides a natural, governed conversational AI that understands intent, manages context, and respects strict privacy standards.",
    "cardA": {
      "heading": "Every channel, one platform",
      "description": "Unify voice, web chat, and email support. Context follows the customer everywhere."
    },
    "cardB": {
      "heading": "Secure payment handling",
      "description": "Safely process transactions over voice with full PCI-DSS compliance and secure redaction."
    },
    "statNumber": "40%",
    "statLabel": "of Tier 1 calls resolved without human intervention."
  },
  "capabilities": [
    {
      "name": "Natural Voice Triage",
      "color": "#00e5ff",
      "introSentence": "Speak Naturally",
      "headline": "Customers speak in full sentences, and the agent understands.",
      "description": "It handles FAQs, account updates, and basic troubleshooting with sub-second latency and human-like empathy.",
      "features": [
        "Sub-second Latency",
        "Intent Recognition",
        "Multi-language",
        "Sentiment Tracking"
      ]
    },
    {
      "name": "Omnichannel Context",
      "color": "#00e5ff",
      "introSentence": "Seamless Handoffs",
      "headline": "When a human is needed, the handoff is instant.",
      "description": "The agent passes complete context and transcript history to the live representative, eliminating the need for customers to repeat themselves.",
      "features": [
        "Zero Repetition",
        "CRM Sync",
        "Live Transcripts",
        "Skill-based Routing"
      ]
    },
    {
      "name": "Real-time Agent Assist",
      "color": "#00e5ff",
      "introSentence": "Supercharge Human Reps",
      "headline": "During live calls, the system listens and silently feeds human agents the right knowledge base articles, compliance scripts, and next-best actions.",
      "description": "Measure AHT drops immediately.",
      "features": [
        "Live Prompts",
        "Auto-Notes",
        "Compliance Checks",
        "AHT Reduction"
      ]
    }
  ],
  "transition": {
    "headline": "Built for the Support Director. Designed for the Live Agent.",
    "subhead": "Efficiency and empathy are no longer trade-offs. Flyhii gives leadership the metrics they demand, and live agents the contextual support they need."
  },
  "caseStudy": {
    "headline": "30-second drop in Average Handle Time",
    "tags": [
      "Retail Enterprise",
      "Global Support",
      "1M+ Calls/mo"
    ],
    "stats": [
      {
        "value": "40%",
        "label": "Deflection"
      },
      {
        "value": "30s",
        "label": "AHT Drop"
      },
      {
        "value": "24/7",
        "label": "Support"
      },
      {
        "value": "PCI",
        "label": "Compliant"
      }
    ],
    "problem": "A global retailer faced massive seasonal call spikes, leading to 20-minute hold times and plummeted CSAT scores.",
    "intervention": "They deployed Flyhii's Voice Agent to handle all order-status and return inquiries across voice and chat.",
    "outcome": "Hold times vanished. 40% of volume was fully automated, and human agents handled complex issues 30 seconds faster thanks to live assist."
  },
  "testimonial": {
    "quote": "Flyhii completely transformed our contact center. Our customers get instant answers, and our human agents feel *supported rather than overwhelmed*.",
    "attribution": "VP of Customer Success, National E-Commerce Brand"
  },
  "platformSection": {
    "headline": "The proprietary infrastructure behind every resolved ticket",
    "paragraph": "Flyhii is powered by four unified layers: the Intelligence Layer for AI processing, the Integration Hub for connections, the Security Core for compliance, and the Workflow Engine for execution.",
    "features": [
      {
        "name": "Intelligence Layer",
        "description": "Advanced speech-to-text and sentiment analysis."
      },
      {
        "name": "Integration Hub",
        "description": "Native integrations with Zendesk, Salesforce, and Genesys."
      },
      {
        "name": "Security Core",
        "description": "Audio redaction and secure payment processing."
      },
      {
        "name": "Workflow Engine",
        "description": "Complex call routing and fallback logic."
      }
    ]
  },
  "complianceSection": {
    "eyebrow": "ENTERPRISE-GRADE COMPLIANCE",
    "headline": "What your Risk and Legal teams will ask for",
    "paragraph": "We ensure every interaction respects local laws. Automated call-recording consent handling and real-time PII redaction keep you safe.",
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
        "name": "Call-Recording",
        "status": "Ready"
      },
      {
        "name": "HIPAA",
        "status": "Aligned"
      }
    ]
  },
  "resources": [
    {
      "type": "Whitepaper",
      "title": "The Future of Voice AI.",
      "description": "Moving beyond the IVR.",
      "cta": "Read Whitepaper"
    },
    {
      "type": "Playbook",
      "title": "Deflection without Frustration.",
      "description": "",
      "cta": "Get Playbook"
    },
    {
      "type": "Report",
      "title": "2024 Contact Center Automation Metrics.",
      "description": "",
      "cta": "Download Report"
    }
  ],
  "finalCta": {
    "headline": "From first contact to *retention*",
    "paragraph": "Stop making your customers wait. Deploy Flyhii today and see intelligent, compliant omnichannel support live in week 1.",
    "ctaSoft": "Book a demo",
    "ctaDirect": "Hear It Live →",
    "fineprint": "Pilot programs available with zero impact to your existing IVR."
  }
};

export default function Page() {
  return <SolutionTemplate pageData={pageData} />;
}
