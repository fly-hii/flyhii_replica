"use client";

import SolutionTemplate from "@/components/SolutionTemplate";

const pageData = {
  "brand": "Flyhii",
  "vertical": "Fleet Management",
  "primaryBuyers": "Fleet Managers, VP of Logistics, Operations Directors",
  "hero": {
    "headline": "From dispatch to delivery to *on-time proof*",
    "subhead": "Turn your logistics network into a competitive advantage. Flyhii's Fleet System automates route optimization, dispatch, and maintenance tracking—empowering Fleet Managers to maximize utilization securely.",
    "ctaSoft": "Book a demo",
    "ctaDirect": "Optimize Routes →",
    "trustBadges": [
      "SOC 2",
      "Telematics Privacy",
      "GDPR",
      "ELD Compliant",
      "End-to-End Encryption"
    ]
  },
  "socialProof": {
    "subhead": "Routing millions of miles for top fleets globally."
  },
  "whyUs": {
    "headline": "*Optimized* at every layer",
    "paragraph": "Legacy routing tools are static and disconnected. Flyhii provides a living, governed intelligence platform that adapts to ground truth instantly while protecting driver privacy.",
    "cardA": {
      "heading": "Every vehicle, one platform",
      "description": "Unify telematics, driver apps, and dispatch dashboards. One single pane of glass for the entire network."
    },
    "cardB": {
      "heading": "Driver privacy first",
      "description": "Strict data boundaries ensure location and telematics data are used for logistics, not surveillance."
    },
    "statNumber": "20%",
    "statLabel": "average reduction in annual fuel consumption."
  },
  "capabilities": [
    {
      "name": "Dynamic Route Optimization",
      "color": "#00e5ff",
      "introSentence": "Beat the Traffic",
      "headline": "The engine processes real-time weather, traffic, and road closure data to adjust routes on the fly.",
      "description": "Drivers receive instant updates, ensuring minimal delays and measurable fuel savings.",
      "features": [
        "Live Traffic Sync",
        "Weather Routing",
        "Fuel Optimization",
        "Turn-by-Turn"
      ]
    },
    {
      "name": "Predictive Maintenance",
      "color": "#00e5ff",
      "introSentence": "Stop Breakdowns",
      "headline": "Analyze live telematics data to predict part failures before they happen.",
      "description": "Automatically schedule shop time during planned downtime. Keep your fleet on the road.",
      "features": [
        "Telematics Parsing",
        "Fault Prediction",
        "Auto-Scheduling",
        "Inventory Sync"
      ]
    },
    {
      "name": "Automated Dispatch",
      "color": "#00e5ff",
      "introSentence": "Match Instantly",
      "headline": "Automatically assign the right load to the right vehicle based on weight capacity, driver hours-of-service, and location.",
      "description": "Dispatch operations become frictionless and highly measurable.",
      "features": [
        "HOS Compliance",
        "Load Matching",
        "Instant Alerts",
        "Utilization Tracking"
      ]
    }
  ],
  "transition": {
    "headline": "Built for the Operations Director. Designed for the Driver.",
    "subhead": "Efficiency shouldn't come at the cost of driver sanity. Flyhii gives leadership total network visibility, and drivers the tools to complete routes painlessly."
  },
  "caseStudy": {
    "headline": "99% on-time delivery across 800 vehicles",
    "tags": [
      "National Carrier",
      "Freight",
      "800+ Trucks"
    ],
    "stats": [
      {
        "value": "20%",
        "label": "Fuel Saved"
      },
      {
        "value": "99%",
        "label": "On-time"
      },
      {
        "value": "Zero",
        "label": "Breakdowns"
      },
      {
        "value": "30-Day",
        "label": "Rollout"
      }
    ],
    "problem": "A national carrier struggled with static routing that led to late deliveries and excessive fuel burn during weather events.",
    "intervention": "They deployed Flyhii's Fleet System to handle dynamic routing and predictive maintenance across the entire fleet.",
    "outcome": "On-time rates hit 99%, fuel costs dropped dramatically, and preventative maintenance eliminated roadside breakdowns."
  },
  "testimonial": {
    "quote": "Flyhii didn't just give us a map; it gave us a *predictive brain* for our operations. We run tighter, leaner, and faster than ever before.",
    "attribution": "VP of Logistics, North American Freight Line"
  },
  "platformSection": {
    "headline": "The proprietary infrastructure behind every on-time delivery",
    "paragraph": "Flyhii is powered by four unified layers: the Intelligence Layer for AI processing, the Integration Hub for connections, the Security Core for compliance, and the Workflow Engine for execution.",
    "features": [
      {
        "name": "Intelligence Layer",
        "description": "Geospatial analysis and route optimization."
      },
      {
        "name": "Integration Hub",
        "description": "Connections to Geotab, Samsara, and OEM telematics."
      },
      {
        "name": "Security Core",
        "description": "Location data anonymization and privacy."
      },
      {
        "name": "Workflow Engine",
        "description": "Dispatch rules and driver notifications."
      }
    ]
  },
  "complianceSection": {
    "eyebrow": "LOGISTICS-GRADE COMPLIANCE",
    "headline": "What your Risk and Fleet Safety teams will ask for",
    "paragraph": "We secure driver data and ensure compliance with electronic logging regulations out of the box.",
    "certs": [
      {
        "name": "ELD/HOS",
        "status": "Aligned"
      },
      {
        "name": "Telematics Privacy",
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
        "name": "ISO 27001",
        "status": "In flight"
      }
    ]
  },
  "resources": [
    {
      "type": "Playbook",
      "title": "Modern Fleet Routing.",
      "description": "Moving beyond static plans.",
      "cta": "Get Playbook"
    },
    {
      "type": "Report",
      "title": "2024 Logistics Automation ROI.",
      "description": "",
      "cta": "Download Report"
    },
    {
      "type": "Field Guide",
      "title": "Predictive Maintenance Implementation.",
      "description": "",
      "cta": "Read Guide"
    }
  ],
  "finalCta": {
    "headline": "From dispatch to *on-time proof*",
    "paragraph": "Stop burning fuel on bad routes. Deploy Flyhii today and see intelligent, dynamic dispatch live in week 1.",
    "ctaSoft": "Book a demo",
    "ctaDirect": "Optimize Routes →",
    "fineprint": "Pilot programs available. Integrates with your existing telematics hardware."
  }
};

export default function Page() {
  return <SolutionTemplate pageData={pageData} />;
}
