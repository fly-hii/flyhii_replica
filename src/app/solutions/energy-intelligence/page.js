"use client";

import SolutionTemplate from "@/components/SolutionTemplate";

const pageData = {
  "brand": "Flyhii",
  "vertical": "Energy Intelligence",
  "primaryBuyers": "Grid Operators, VP of Strategy, Operations Directors",
  "hero": {
    "headline": "From demand signal to forecast to *dispatch*",
    "subhead": "Stabilize the grid of the future. Flyhii's Energy Intelligence platform automates demand forecasting, load balancing, and outage prediction—empowering Grid Operators to maintain reliability securely.",
    "ctaSoft": "Book a demo",
    "ctaDirect": "Stabilize the Grid →",
    "trustBadges": [
      "SOC 2",
      "NERC CIP Aligned",
      "GDPR",
      "Data Encryption",
      "Critical Infrastructure Ready"
    ]
  },
  "socialProof": {
    "subhead": "Powering the grid for forward-thinking utilities."
  },
  "whyUs": {
    "headline": "*Resilient* at every layer",
    "paragraph": "Managing modern energy grids requires split-second precision. Flyhii provides a governed, highly secure intelligence platform that integrates renewables seamlessly while protecting critical infrastructure.",
    "cardA": {
      "heading": "Every asset, one platform",
      "description": "Unify smart meters, weather APIs, and generation plant data into a single operational brain."
    },
    "cardB": {
      "heading": "Critical infrastructure security",
      "description": "Built to align with strict NERC CIP cybersecurity standards to protect the grid from external threats."
    },
    "statNumber": "20%",
    "statLabel": "improvement in day-ahead demand forecast accuracy."
  },
  "capabilities": [
    {
      "name": "Demand Forecasting",
      "color": "#00e5ff",
      "introSentence": "Predict the Spikes",
      "headline": "Ingest hyper-local weather data, smart meter telemetry, and historical usage patterns.",
      "description": "The agent generates highly accurate demand forecasts, allowing for optimized generation planning.",
      "features": [
        "Weather Integration",
        "Smart Meter Sync",
        "Predictive Modeling",
        "High Accuracy"
      ]
    },
    {
      "name": "Grid Optimization",
      "color": "#00e5ff",
      "introSentence": "Balance Autonomously",
      "headline": "Dynamically route and balance power loads across solar, wind, battery storage, and traditional generation.",
      "description": "The system responds to real-time fluctuations to maintain perfect grid frequency.",
      "features": [
        "Renewables Integration",
        "Real-time Balancing",
        "Frequency Control",
        "Cost Optimization"
      ]
    },
    {
      "name": "Outage Prediction",
      "color": "#00e5ff",
      "introSentence": "Prevent the Blackout",
      "headline": "Analyze sensor data from transformers and transmission lines to detect micro-anomalies.",
      "description": "Flag degrading infrastructure for preventative maintenance before catastrophic failure occurs.",
      "features": [
        "Sensor Parsing",
        "Anomaly Detection",
        "Auto-Dispatch",
        "Preventative Maintenance"
      ]
    }
  ],
  "transition": {
    "headline": "Built for the Strategy Director. Designed for the Grid Operator.",
    "subhead": "Reliability and sustainability must operate in lockstep. Flyhii gives leadership the macro forecasting they need, and operators the micro-adjustments they rely on."
  },
  "caseStudy": {
    "headline": "15% reduction in grid instability events",
    "tags": [
      "Regional Utility",
      "Power Generation",
      "2M+ Customers"
    ],
    "stats": [
      {
        "value": "15%",
        "label": "Greater Stability"
      },
      {
        "value": "20%",
        "label": "Better Forecasts"
      },
      {
        "value": "Zero",
        "label": "Cyber Incidents"
      },
      {
        "value": "6-Month",
        "label": "ROI"
      }
    ],
    "problem": "A regional utility struggled to balance a rapid influx of volatile solar and wind generation, leading to frequent frequency drops.",
    "intervention": "They deployed Flyhii's Energy System to automate load balancing and integrate hyper-local weather forecasts into daily planning.",
    "outcome": "The grid maintained perfect frequency, instability events dropped by 15%, and reliance on expensive peaker plants was significantly reduced."
  },
  "testimonial": {
    "quote": "Flyhii didn't just upgrade our software; it gave us *total control over the chaos* of modern renewables. Our forecasting is sharper, and our grid is undeniably more resilient.",
    "attribution": "VP of Grid Operations, Major North American Utility"
  },
  "platformSection": {
    "headline": "The proprietary infrastructure behind every stabilized watt",
    "paragraph": "Flyhii is powered by four unified layers: the Intelligence Layer for AI processing, the Integration Hub for connections, the Security Core for compliance, and the Workflow Engine for execution.",
    "features": [
      {
        "name": "Intelligence Layer",
        "description": "Advanced time-series forecasting and load balancing logic."
      },
      {
        "name": "Integration Hub",
        "description": "Native integrations with SCADA systems and weather APIs."
      },
      {
        "name": "Security Core",
        "description": "NERC CIP alignment and critical infrastructure protection."
      },
      {
        "name": "Workflow Engine",
        "description": "Automated dispatch and maintenance alerting."
      }
    ]
  },
  "complianceSection": {
    "eyebrow": "UTILITY-GRADE COMPLIANCE",
    "headline": "What your CISO and Regulators will ask for",
    "paragraph": "We understand the stakes of critical infrastructure. Our platform aligns with the highest cybersecurity standards for the energy sector.",
    "certs": [
      {
        "name": "NERC CIP",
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
        "name": "End-to-End Encryption",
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
      "title": "Integrating Renewables at Scale.",
      "description": "",
      "cta": "Read Whitepaper"
    },
    {
      "type": "Playbook",
      "title": "Preventative Maintenance for the Grid.",
      "description": "",
      "cta": "Get Playbook"
    },
    {
      "type": "Report",
      "title": "2024 Grid Automation Metrics.",
      "description": "",
      "cta": "Download Report"
    }
  ],
  "finalCta": {
    "headline": "From demand signal to forecast to *dispatch*",
    "paragraph": "Stop reacting to grid instability. Deploy Flyhii today and see intelligent, compliant energy operations live in week 1.",
    "ctaSoft": "Book a demo",
    "ctaDirect": "Stabilize the Grid →",
    "fineprint": "Pilot programs available. Deploys securely alongside your existing SCADA systems."
  }
};

export default function Page() {
  return <SolutionTemplate pageData={pageData} />;
}
