"use client";

import SolutionTemplate from "@/components/SolutionTemplate";

const pageData = {
  "brand": "Flyhii",
  "vertical": "Real Estate",
  "primaryBuyers": "Portfolio Managers, VP of Operations, Asset Managers",
  "hero": {
    "headline": "From valuation to management to *return*",
    "subhead": "Maximize the value of your portfolio. Flyhii's Real Estate platform automates valuations, predictive maintenance, and tenant communications—empowering Portfolio Managers to increase yield securely.",
    "ctaSoft": "Book a demo",
    "ctaDirect": "Optimize Portfolio →",
    "trustBadges": [
      "SOC 2",
      "Fair-Housing Compliant",
      "GDPR",
      "Data Privacy",
      "End-to-End Encryption"
    ]
  },
  "socialProof": {
    "subhead": "Managing millions of square feet for top portfolios."
  },
  "whyUs": {
    "headline": "*Profitable* at every layer",
    "paragraph": "Fragmented property tech leads to data silos and lost revenue. Flyhii provides a unified, intelligent platform that optimizes both asset value and tenant experience while maintaining strict compliance.",
    "cardA": {
      "heading": "Every property, one platform",
      "description": "Unify IoT sensors, tenant portals, and financial models into a single operational dashboard."
    },
    "cardB": {
      "heading": "Compliant operations",
      "description": "Automated tenant communications and valuations strictly adhere to fair-housing regulations."
    },
    "statNumber": "30%",
    "statLabel": "reduction in emergency maintenance expenditures."
  },
  "capabilities": [
    {
      "name": "Automated Valuation",
      "color": "#00e5ff",
      "introSentence": "Price with Precision",
      "headline": "The engine ingests local comps, macroeconomic trends, and zoning data to generate highly accurate property valuations and rental yield forecasts in real-time.",
      "description": "",
      "features": [
        "Comps Integration",
        "Yield Forecasting",
        "Trend Analysis",
        "Custom Models"
      ]
    },
    {
      "name": "Smart Maintenance",
      "color": "#00e5ff",
      "introSentence": "Predict the Breakdowns",
      "headline": "Connect to existing IoT building sensors.",
      "description": "The platform analyzes HVAC, plumbing, and electrical data to predict failures, automatically dispatching vendors before tenants even notice.",
      "features": [
        "IoT Sync",
        "Vendor Dispatch",
        "Energy Optimization",
        "Failure Alerts"
      ]
    },
    {
      "name": "Tenant Communications",
      "color": "#00e5ff",
      "introSentence": "Automate the Everyday",
      "headline": "Deploy 24/7 conversational agents to handle maintenance tickets, lease renewal questions, and payment reminders.",
      "description": "Improve tenant satisfaction while drastically reducing property manager workload.",
      "features": [
        "24/7 Support",
        "Ticket Routing",
        "Auto-Reminders",
        "Omnichannel"
      ]
    }
  ],
  "transition": {
    "headline": "Built for the Asset Manager. Designed for the Property Manager.",
    "subhead": "Yield and tenant satisfaction should grow together. Flyhii gives leadership the financial visibility they need, and property managers the automation they crave."
  },
  "caseStudy": {
    "headline": "30% reduction in maintenance costs",
    "tags": [
      "Commercial REIT",
      "Multi-family",
      "10,000+ Units"
    ],
    "stats": [
      {
        "value": "30%",
        "label": "Cost Drop"
      },
      {
        "value": "20%",
        "label": "Faster Turns"
      },
      {
        "value": "99%",
        "label": "Up-time"
      },
      {
        "value": "90-Day",
        "label": "Rollout"
      }
    ],
    "problem": "A commercial REIT suffered from unpredictable emergency maintenance costs and overwhelmed property managers.",
    "intervention": "They deployed Flyhii's Real Estate System to integrate IoT data for predictive maintenance and automate tenant ticketing.",
    "outcome": "Emergency repairs plummeted, vendor costs dropped by 30%, and property managers reclaimed 15 hours a week previously spent on dispatching."
  },
  "testimonial": {
    "quote": "Flyhii completely changed how we manage our assets. We no longer react to problems; we *predict and prevent them*. The ROI was obvious within the first quarter.",
    "attribution": "VP of Operations, National Real Estate Trust"
  },
  "platformSection": {
    "headline": "The proprietary infrastructure behind every optimized property",
    "paragraph": "Flyhii is powered by four unified layers: the Intelligence Layer for AI processing, the Integration Hub for connections, the Security Core for compliance, and the Workflow Engine for execution.",
    "features": [
      {
        "name": "Intelligence Layer",
        "description": "Predictive modeling and natural language processing."
      },
      {
        "name": "Integration Hub",
        "description": "Native integrations with Yardi, RealPage, and IoT gateways."
      },
      {
        "name": "Security Core",
        "description": "Tenant PII protection and fair-housing compliance."
      },
      {
        "name": "Workflow Engine",
        "description": "Vendor dispatch and automated messaging."
      }
    ]
  },
  "complianceSection": {
    "eyebrow": "PROPERTY-GRADE COMPLIANCE",
    "headline": "What your Legal and Risk teams will ask for",
    "paragraph": "We protect tenant privacy and ensure that all automated communications and valuations comply strictly with fair-housing and anti-discrimination laws.",
    "certs": [
      {
        "name": "Fair-Housing Laws",
        "status": "Aligned"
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
        "name": "Tenant PII Privacy",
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
      "title": "The Smart Building Playbook.",
      "description": "",
      "cta": "Read Whitepaper"
    },
    {
      "type": "Playbook",
      "title": "Automating Tenant Relations safely.",
      "description": "",
      "cta": "Get Playbook"
    },
    {
      "type": "Report",
      "title": "2024 PropTech Automation ROI.",
      "description": "",
      "cta": "Download Report"
    }
  ],
  "finalCta": {
    "headline": "From valuation to management to *return*",
    "paragraph": "Stop wasting money on reactive maintenance. Deploy Flyhii today and see intelligent, compliant property operations live in week 1.",
    "ctaSoft": "Book a demo",
    "ctaDirect": "Optimize Portfolio →",
    "fineprint": "Pilot programs available. Integrates with your existing property management software."
  }
};

export default function Page() {
  return <SolutionTemplate pageData={pageData} />;
}
