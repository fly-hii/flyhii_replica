"use client";
import KickOffSection from "@/components/KickOffSection";


import ContactForm from "@/components/ContactForm";
import Header from "@/components/Header";
import { useState, useEffect, useRef } from "react";
import React from "react";

// Brand Colors — matching FlyHii website
const B = {
  orange: "#FE7A27",
  orangeD: "#E86A1A",
  orangeL: "#FF9854",
  navy: "#0F172A",
  navyM: "#1E293B",
  navyL: "#334155",
  bg: "#F8FAFC",
  white: "#FFFFFF",
  border: "#E2E8F0",
  text1: "#0F172A",
  text2: "#475569",
  text3: "#94A3B8",
  green: "#059669",
  greenBg: "#ECFDF5",
  amber: "#B45309",
  amberBg: "#FFFBEB",
  red: "#DC2626",
  redBg: "#FEF2F2",
  blue: "#2563EB",
  blueBg: "#EFF6FF",
};

const STATUS_COLOR = {
  Paid: { bg: B.greenBg, c: B.green },
  Approved: { bg: B.greenBg, c: B.green },
  Active: { bg: B.greenBg, c: B.green },
  Pending: { bg: B.amberBg, c: B.amber },
  Processing: { bg: B.amberBg, c: B.amber },
  Overdue: { bg: B.redBg, c: B.red },
  Rejected: { bg: B.redBg, c: B.red },
  Expired: { bg: "#F1F5F9", c: "#64748B" },
  Manual: { bg: B.blueBg, c: B.blue },
  Auto: { bg: B.blueBg, c: B.blue },
};

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   INDUSTRY DATA
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const INDUSTRIES = {
  invoice: {
    label: "Invoice Processing", icon: "bi-receipt",
    document: {
      type: "invoice",
      companyName: "TechSupply Co. Ltd.",
      companyAddr: "Plot 42, MIDC Industrial Area, Andheri East, Mumbai – 400 093",
      companyGST: "29AABCT3518Q1ZV",
      companyPhone: "+91 22 4891 7700",
      billTo: "Nexus Enterprises Pvt. Ltd.",
      billToAddr: "Level 12, Prestige Tower, MG Road, Bangalore – 560 001",
      sampleOrgRef: "29AABCN4521B1ZR",
      invoiceNo: "INV-2025-00847",
      invoiceDate: "28 July 2025",
      dueDate: "27 August 2025",
      poNo: "PO-2025-4421",
      paymentTerms: "Net 30 Days",
      lineItems: [
        { desc: "Cloud Server License (Annual)", hsn: "8523", qty: 2, rate: 28000, amt: 56000 },
        { desc: "API Integration Module", hsn: "8524", qty: 1, rate: 18500, amt: 18500 },
        { desc: "Support & Maintenance (Annual)", hsn: "9983", qty: 1, rate: 10000, amt: 10000 },
      ],
      subtotal: 84500,
      taxRate: 18,
      tax: 15210,
      total: 99710,
      bankName: "HDFC Bank Ltd.",
      accountNo: "50200098765432",
      ifsc: "HDFC0001234",
      fields: [
        { label: "Vendor Name", value: "TechSupply Co. Ltd." },
        { label: "Invoice No.", value: "INV-2025-00847" },
        { label: "Invoice Date", value: "28 Jul 2025" },
        { label: "Due Date", value: "27 Aug 2025" },
        { label: "GST Number", value: "29AABCT3518Q1ZV" },
        { label: "PO Number", value: "PO-2025-4421" },
        { label: "Subtotal", value: "â‚¹ 84,500.00" },
        { label: "Tax (18% GST)", value: "â‚¹ 15,210.00" },
        { label: "Total Due", value: "â‚¹ 99,710.00" },
      ],
    },
    tableHeaders: ["Invoice No.", "Vendor", "Date", "GST No.", "Subtotal", "Tax", "Total", "Status"],
    tableRows: [
      ["INV-2025-00847", "TechSupply Co.", "28 Jul 2025", "29AABCT3518Q1ZV", "â‚¹84,500", "â‚¹15,210", "â‚¹99,710", "Pending"],
      ["INV-2025-00841", "GlobalParts Ltd.", "22 Jul 2025", "27AAGCG1372K1ZG", "â‚¹42,000", "â‚¹7,560", "â‚¹49,560", "Paid"],
      ["INV-2025-00835", "DataEdge Pvt.", "18 Jul 2025", "33AALCD9615P1ZD", "â‚¹1,12,000", "â‚¹20,160", "â‚¹1,32,160", "Paid"],
      ["INV-2025-00829", "InfoSys Vendor", "10 Jul 2025", "06AAHCS8663B1ZG", "â‚¹65,500", "â‚¹11,790", "â‚¹77,290", "Overdue"],
      ["INV-2025-00820", "Vertex Solutions", "05 Jul 2025", "08AABCT3314R2ZB", "â‚¹28,400", "â‚¹5,112", "â‚¹33,512", "Paid"],
      ["INV-2025-00812", "Alpha Systems", "01 Jul 2025", "29AABCF4411Q1ZN", "â‚¹1,45,000", "â‚¹26,100", "â‚¹1,71,100", "Paid"],
      ["INV-2025-00805", "Nova Networks", "28 Jun 2025", "36AACCN8812L1ZC", "â‚¹95,200", "â‚¹17,136", "â‚¹1,12,336", "Paid"],
      ["INV-2025-00799", "Logix Corp", "20 Jun 2025", "07AACCL4119P1ZL", "â‚¹38,000", "â‚¹6,840", "â‚¹44,840", "Overdue"],
      ["INV-2025-00782", "MegaTech Ltd", "15 Jun 2025", "29AABCG8819Q1ZN", "â‚¹54,000", "â‚¹9,720", "â‚¹63,720", "Paid"],
      ["INV-2025-00770", "Synergy Inc", "10 Jun 2025", "33AACCS1112P1ZN", "â‚¹1,10,500", "â‚¹19,890", "â‚¹1,30,390", "Paid"],
    ],
    chartBars: [62, 78, 55, 90, 47, 85, 70, 95, 60, 82, 74, 99],
    chartTitle: "Monthly Invoice Volume",
  },
  medical: {
    label: "Medical Records", icon: "bi-clipboard2-pulse",
    document: {
      type: "medical",
      companyName: "Apollo Hospitals",
      companyAddr: "21, Greams Lane, Off Greams Road, Chennai – 600 006",
      companyGST: "33AABCA0123B1ZM",
      companyPhone: "+91 44 2829 0200",
      billTo: "Ramesh Kumar Sharma",
      billToAddr: "14/B, Saket Colony, Anna Nagar, Chennai – 600 040",
      sampleOrgRef: "Patient – Self",
      invoiceNo: "MRN-20250728-4892",
      invoiceDate: "28 July 2025",
      dueDate: "Admitted: 21 Jul 2025",
      poNo: "IP-CARD-B14",
      paymentTerms: "Cashless – Insurance",
      lineItems: [
        { desc: "ICU Charges (3 days)", hsn: "9993", qty: 3, rate: 18000, amt: 54000 },
        { desc: "Cardiac Catheterization", hsn: "9993", qty: 1, rate: 42000, amt: 42000 },
        { desc: "Medications & Lab Tests", hsn: "9993", qty: 1, rate: 28800, amt: 28800 },
      ],
      subtotal: 124800, taxRate: 0, tax: 0, total: 124800,
      bankName: "State Bank of India",
      accountNo: "38910067890123",
      ifsc: "SBIN0004321",
      fields: [
        { label: "Patient Name", value: "Ramesh Kumar Sharma" },
        { label: "MRN", value: "MRN-20250728-4892" },
        { label: "Diagnosis", value: "Acute MI (STEMI)" },
        { label: "Admission Date", value: "21 Jul 2025" },
        { label: "Discharge Date", value: "28 Jul 2025" },
        { label: "Ward / Bed", value: "Cardiology / B-14" },
        { label: "Treating Physician", value: "Dr. Priya Anand, MD" },
        { label: "Total Bill", value: "â‚¹ 1,24,800.00" },
        { label: "Insurance Claim", value: "Approved" },
      ],
    },
    tableHeaders: ["MRN", "Patient Name", "Diagnosis", "Admit Date", "Discharge", "Physician", "Total Bill", "Claim"],
    tableRows: [
      ["MRN-4892", "Ramesh Sharma", "Acute MI (STEMI)", "21 Jul 2025", "28 Jul 2025", "Dr. P. Anand", "â‚¹1,24,800", "Approved"],
      ["MRN-4891", "Sunita Verma", "Type 2 Diabetes", "20 Jul 2025", "25 Jul 2025", "Dr. K. Raju", "â‚¹48,200", "Pending"],
      ["MRN-4888", "Arjun Mehta", "Appendicitis", "19 Jul 2025", "23 Jul 2025", "Dr. R. Singh", "â‚¹82,500", "Approved"],
      ["MRN-4880", "Kavita Desai", "Fracture – Femur", "15 Jul 2025", "28 Jul 2025", "Dr. M. Gupta", "â‚¹96,000", "Approved"],
      ["MRN-4872", "Ravi Kumar", "Dengue Fever", "10 Jul 2025", "14 Jul 2025", "Dr. S. Nair", "â‚¹32,400", "Approved"],
      ["MRN-4865", "Pooja Joshi", "Typhoid", "05 Jul 2025", "10 Jul 2025", "Dr. K. Raju", "â‚¹28,500", "Rejected"],
      ["MRN-4859", "Anil Kapoor", "Kidney Stones", "01 Jul 2025", "04 Jul 2025", "Dr. P. Anand", "â‚¹75,000", "Approved"],
      ["MRN-4850", "Meera Reddy", "Asthma Attack", "28 Jun 2025", "02 Jul 2025", "Dr. R. Singh", "â‚¹42,800", "Pending"],
      ["MRN-4841", "Sanjay Dutt", "Hernia Repair", "20 Jun 2025", "25 Jun 2025", "Dr. M. Gupta", "â‚¹1,15,000", "Approved"],
      ["MRN-4835", "Anita Patel", "Viral Pneumonia", "15 Jun 2025", "22 Jun 2025", "Dr. S. Nair", "â‚¹88,200", "Approved"],
    ],
    chartBars: [45, 60, 52, 78, 65, 88, 72, 90, 55, 70, 68, 82],
    chartTitle: "Monthly Patient Admissions",
  },
  insurance: {
    label: "Insurance Claims", icon: "bi-shield-check",
    document: {
      type: "insurance",
      companyName: "Star Health & Allied Insurance Co.",
      companyAddr: "No.1, New Tank Street, Valluvar Kottam High Road, Chennai – 600 034",
      companyGST: "33AADCS6881J1ZO",
      companyPhone: "+91 44 6900 6900",
      billTo: "Priya Suresh Nair",
      billToAddr: "301, Silver Arch Apartments, Powai, Mumbai – 400 076",
      sampleOrgRef: "Policy No: HLT-2022-INM-44891",
      invoiceNo: "CLM-2025-HLT-77421",
      invoiceDate: "29 July 2025",
      dueDate: "Incident: 21 Jul 2025",
      poNo: "HLT-2022-INM-44891",
      paymentTerms: "Direct Settlement",
      lineItems: [
        { desc: "Room & Board Charges", hsn: "9971", qty: 7, rate: 5200, amt: 36400 },
        { desc: "Surgical Procedure", hsn: "9993", qty: 1, rate: 62000, amt: 62000 },
        { desc: "Post-Op Care & Meds", hsn: "9993", qty: 1, rate: 26400, amt: 26400 },
      ],
      subtotal: 124800, taxRate: 0, tax: 0, total: 124800,
      bankName: "ICICI Bank",
      accountNo: "123456789012",
      ifsc: "ICIC0001234",
      fields: [
        { label: "Policy Holder", value: "Priya Suresh Nair" },
        { label: "Policy Number", value: "HLT-2022-INM-44891" },
        { label: "Claim ID", value: "CLM-2025-HLT-77421" },
        { label: "Claim Type", value: "Hospitalization" },
        { label: "Hospital", value: "Apollo Hospitals, Chennai" },
        { label: "Claim Amount", value: "â‚¹ 1,24,800.00" },
        { label: "Deductible", value: "â‚¹ 10,000.00" },
        { label: "Approved Amount", value: "â‚¹ 1,14,800.00" },
        { label: "Claim Date", value: "29 Jul 2025" },
      ],
    },
    tableHeaders: ["Claim ID", "Policy Holder", "Policy No.", "Claim Type", "Claim Amount", "Deductible", "Approved", "Status"],
    tableRows: [
      ["DEMO-REC-01", "Priya Nair", "HLT-2022-44891", "Hospitalization", "â‚¹1,24,800", "â‚¹10,000", "â‚¹1,14,800", "Approved"],
      ["CLM-77398", "Sandeep Joshi", "MTR-2021-88234", "Motor Accident", "â‚¹85,000", "â‚¹5,000", "â‚¹80,000", "Processing"],
      ["CLM-77356", "Asha Pillai", "LFE-2020-33121", "Critical Illness", "â‚¹5,00,000", "â‚¹25,000", "â‚¹4,75,000", "Approved"],
      ["CLM-77310", "Rohit Shetty", "HLT-2023-67442", "Outpatient", "â‚¹22,400", "â‚¹2,000", "â‚¹20,400", "Rejected"],
      ["CLM-77290", "Vikram Singh", "MTR-2019-22441", "Vehicle Theft", "â‚¹3,50,000", "â‚¹0", "â‚¹3,50,000", "Approved"],
      ["CLM-77245", "Deepa Patel", "HLT-2024-99112", "Dental Care", "â‚¹15,000", "â‚¹1,500", "â‚¹13,500", "Processing"],
      ["CLM-77212", "Rahul Verma", "PRP-2021-55881", "Fire Damage", "â‚¹2,10,000", "â‚¹15,000", "â‚¹1,95,000", "Approved"],
      ["CLM-77180", "Sneha Rao", "HLT-2022-33441", "Maternity", "â‚¹65,000", "â‚¹5,000", "â‚¹60,000", "Approved"],
      ["CLM-77145", "Karan Bajaj", "TRV-2025-11223", "Trip Cancelled", "â‚¹45,000", "â‚¹2,000", "â‚¹43,000", "Rejected"],
      ["CLM-77110", "Meghna Das", "HLT-2021-44771", "Surgery", "â‚¹1,85,000", "â‚¹10,000", "â‚¹1,75,000", "Approved"],
    ],
    chartBars: [33, 48, 42, 55, 60, 75, 58, 88, 45, 62, 70, 80],
    chartTitle: "Monthly Claims Volume",
  },
  contract: {
    label: "Contracts & CRs", icon: "bi-file-earmark-text",
    document: {
      type: "contract",
      companyName: "AntiGravity Technologies Pvt. Ltd.",
      companyAddr: "WeWork Galaxy, 43 Residency Road, Bangalore – 560 025",
      companyGST: "29AABCA8821L1ZK",
      companyPhone: "+91 80 4120 9900",
      billTo: "Nexus Enterprises Pvt. Ltd.",
      billToAddr: "Level 12, Prestige Tower, MG Road, Bangalore – 560 001",
      sampleOrgRef: "29AABCN4521B1ZR",
      invoiceNo: "CR-2025-ENT-00342",
      invoiceDate: "01 August 2025",
      dueDate: "31 July 2027",
      poNo: "PO-NXUS-2025-001",
      paymentTerms: "Quarterly Advance",
      lineItems: [
        { desc: "Enterprise Platform License", hsn: "8523", qty: 1, rate: 1800000, amt: 1800000 },
        { desc: "Professional Services (200 hrs)", hsn: "9983", qty: 200, rate: 4000, amt: 800000 },
        { desc: "SLA & Support – Annual (2 Yrs)", hsn: "9983", qty: 2, rate: 100000, amt: 200000 },
      ],
      subtotal: 2800000, taxRate: 18, tax: 504000, total: 3304000,
      bankName: "Axis Bank Ltd.",
      accountNo: "920020041234567",
      ifsc: "UTIB0001234",
      fields: [
        { label: "Client Name", value: "Nexus Enterprises Pvt. Ltd." },
        { label: "Agreement No.", value: "CR-2025-ENT-00342" },
        { label: "Agreement Date", value: "01 Aug 2025" },
        { label: "Contract Value", value: "â‚¹ 28,00,000.00" },
        { label: "Duration", value: "24 Months" },
        { label: "Effective Date", value: "01 Aug 2025" },
        { label: "Renewal Clause", value: "Auto (60-day notice)" },
        { label: "Jurisdiction", value: "Bangalore, Karnataka" },
        { label: "Signatory", value: "Vikram Patel, CEO" },
      ],
    },
    tableHeaders: ["CR No.", "Client", "Contract Value", "Duration", "Start Date", "End Date", "Renewal", "Status"],
    tableRows: [
      ["CR-00342", "Nexus Enterprises", "â‚¹28,00,000", "24 Months", "01 Aug 2025", "31 Jul 2027", "Auto", "Active"],
      ["CR-00338", "GlobalTech Corp.", "â‚¹12,50,000", "12 Months", "01 Jun 2025", "31 May 2026", "Manual", "Active"],
      ["CR-00321", "Skyline Fintech", "â‚¹45,00,000", "36 Months", "01 Jan 2025", "31 Dec 2027", "Auto", "Active"],
      ["CR-00298", "BrightMed Pvt.", "â‚¹8,20,000", "12 Months", "01 Aug 2024", "31 Jul 2025", "Manual", "Expired"],
      ["CR-00275", "CloudNet India", "â‚¹18,50,000", "24 Months", "15 Jun 2024", "14 Jun 2026", "Auto", "Active"],
      ["CR-00250", "Apex Solutions", "â‚¹6,40,000", "6 Months", "01 Mar 2024", "31 Aug 2024", "Manual", "Expired"],
      ["CR-00234", "Stellar Media", "â‚¹32,00,000", "36 Months", "10 Jan 2024", "09 Jan 2027", "Auto", "Active"],
      ["DEMO-REF-01", "Prime Logistics", "â‚¹15,00,000", "12 Months", "01 Dec 2023", "30 Nov 2024", "Manual", "Expired"],
      ["CR-00188", "Urban Retail", "â‚¹9,75,000", "12 Months", "15 Sep 2023", "14 Sep 2024", "Auto", "Expired"],
      ["CR-00165", "Alpha Banking", "â‚¹55,00,000", "48 Months", "01 Apr 2023", "31 Mar 2027", "Auto", "Active"],
    ],
    chartBars: [8, 12, 9, 15, 11, 18, 14, 22, 10, 16, 19, 25],
    chartTitle: "Contracts Executed (Per Month)",
  },
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   REAL PAPER INVOICE / DOCUMENT COMPONENT
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
function PaperDocument({ ind, scannedFields, isScanning }) {
  const doc = ind.document;
  const fmt = (n) => "â‚¹ " + n.toLocaleString("en-IN") + ".00";

  return (
    <div style={{
      /* Paper shadow + off-white background = real paper feel */
      background: "#FFFEF9",
      borderRadius: "3px",
      border: "1px solid #D4C9A8",
      boxShadow: "2px 4px 18px rgba(0,0,0,0.18), 0 1px 3px rgba(0,0,0,0.1)",
      position: "relative",
      overflow: "hidden",
      fontFamily: "'Times New Roman', Times, serif",
      fontSize: "11px",
      color: "#1a1a1a",
    }}>
      {/* Scan laser */}
      {isScanning && (
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0, zIndex: 20, pointerEvents: "none",
          background: "linear-gradient(180deg,transparent 0%,rgba(16,185,129,0.05) 48%,rgba(16,185,129,0.3) 50%,rgba(16,185,129,0.05) 52%,transparent 100%)",
          animation: "paperScan 2s ease-in-out infinite"
        }} />
      )}

      {/* Top orange accent strip removed */}
      <div style={{ padding: "20px 24px" }}>
        {/* â”€â”€ LETTERHEAD â”€â”€ */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "14px", paddingBottom: "14px", borderBottom: "2px solid #1a1a1a" }}>
          <div style={{ position: "relative" }}>
            <div style={{ fontSize: "16px", fontWeight: 700, color: "#1a1a1a", letterSpacing: "0.03em", textTransform: "uppercase" }}>{doc.companyName}</div>
            <div style={{ color: "#555", fontSize: "9.5px", marginTop: "4px", lineHeight: 1.5, maxWidth: "240px" }}>{doc.companyAddr}</div>
            <div style={{ color: "#555", fontSize: "9.5px", marginTop: "2px" }}>ðŸ“ž {doc.companyPhone} &nbsp;|&nbsp; GSTIN: {doc.companyGST}</div>
            {isScanning && scannedFields > 0 && <div className="scan-highlight" style={{ animationDelay: "0s" }} />}
          </div>
          <div style={{ textAlign: "right", position: "relative" }}>
            <div style={{ fontSize: "20px", fontWeight: 700, color: "#1a1a1a", letterSpacing: "0.1em", textTransform: "uppercase" }}>
              {doc.type === "insurance" ? "CLAIM FORM" : doc.type === "medical" ? "INVOICE" : doc.type === "contract" ? "CONTRACT" : "TAX INVOICE"}
            </div>
            <div style={{ marginTop: "8px", display: "grid", gridTemplateColumns: "auto auto", gap: "2px 14px", textAlign: "left" }}>
              {[
                { l: "Invoice No.", v: doc.invoiceNo },
                { l: "Date:", v: doc.invoiceDate },
                { l: "Due Date:", v: doc.dueDate },
                { l: "P.O. No.:", v: doc.poNo },
              ].map((r, i) => (
                <React.Fragment key={i}>
                  <div style={{ color: "#666", fontSize: "9px", textAlign: "right" }}>{r.l}</div>
                  <div style={{ fontWeight: 700, fontSize: "9.5px", color: "#1a1a1a" }}>{r.v}</div>
                </React.Fragment>
              ))}
            </div>
            {isScanning && scannedFields > 1 && <div className="scan-highlight" style={{ animationDelay: "0.3s" }} />}
          </div>
        </div>

        {/* â”€â”€ BILL TO â”€â”€ */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "14px" }}>
          <div style={{ position: "relative", border: "1px solid #ccc", borderRadius: "2px", padding: "8px 10px", background: scannedFields > 0 ? "#FFFBF5" : "#FAFAFA", transition: "background 0.4s" }}>
            <div style={{ fontSize: "8px", fontWeight: 700, color: "#888", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "4px" }}>Bill To</div>
            <div style={{ fontWeight: 700, fontSize: "10.5px" }}>{doc.billTo}</div>
            <div style={{ color: "#555", fontSize: "9px", marginTop: "3px", lineHeight: 1.5 }}>{doc.billToAddr}</div>
            <div style={{ color: "#666", fontSize: "9px", marginTop: "2px" }}>{doc.sampleOrgRef}</div>
            {isScanning && scannedFields > 2 && <div className="scan-highlight" style={{ animationDelay: "0.6s" }} />}
          </div>
          <div style={{ position: "relative", border: "1px solid #ccc", borderRadius: "2px", padding: "8px 10px", background: "#FAFAFA" }}>
            <div style={{ fontSize: "8px", fontWeight: 700, color: "#888", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "4px" }}>Payment Details</div>
            <div style={{ color: "#555", fontSize: "9px", lineHeight: 1.7 }}>
              <div><span style={{ fontWeight: 700 }}>Bank:</span> {doc.bankName}</div>
              <div><span style={{ fontWeight: 700 }}>A/C No:</span> {doc.accountNo}</div>
              <div><span style={{ fontWeight: 700 }}>IFSC:</span> {doc.ifsc}</div>
              <div><span style={{ fontWeight: 700 }}>Terms:</span> {doc.paymentTerms}</div>
            </div>
            {isScanning && scannedFields > 3 && <div className="scan-highlight" style={{ animationDelay: "0.9s" }} />}
          </div>
        </div>

        {/* â”€â”€ LINE ITEMS TABLE â”€â”€ */}
        <div style={{ position: "relative" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "10px" }}>
            <thead>
              <tr style={{ background: "#1a1a1a", color: "white" }}>
                {["#", "Description", "HSN", "Qty", "Rate (â‚¹)", "Amount (â‚¹)"].map(h => (
                  <th key={h} style={{ padding: "6px 8px", textAlign: h === "Amount (â‚¹)" || h === "Rate (â‚¹)" || h === "Qty" ? "right" : "left", fontSize: "8.5px", fontWeight: 700, letterSpacing: "0.06em", fontFamily: "Arial,sans-serif", borderRight: "1px solid #333" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {doc.lineItems.map((r, i) => {
                return (
                  <tr key={i} style={{ background: i % 2 === 0 ? "#FFFEF9" : "#F7F5EE", borderBottom: "1px solid #e0d8c0" }}>
                    <td style={{ padding: "5px 8px", textAlign: "center", color: "#888", fontSize: "9px", borderRight: "1px solid #ddd" }}>{i + 1}</td>
                    <td style={{ padding: "5px 8px", fontSize: "10px", borderRight: "1px solid #ddd" }}>{r.desc}</td>
                    <td style={{ padding: "5px 8px", textAlign: "center", fontSize: "9px", color: "#666", borderRight: "1px solid #ddd" }}>{r.hsn}</td>
                    <td style={{ padding: "5px 8px", textAlign: "right", fontSize: "9px", borderRight: "1px solid #ddd" }}>{r.qty}</td>
                    <td style={{ padding: "5px 8px", textAlign: "right", fontSize: "9px", borderRight: "1px solid #ddd" }}>{r.rate.toLocaleString("en-IN")}</td>
                    <td style={{ padding: "5px 8px", textAlign: "right", fontSize: "10px", fontWeight: 700 }}>{r.amt.toLocaleString("en-IN")}</td>
                  </tr>
                );
              })}
              {/* Padding row */}
              <tr style={{ background: "#FFFEF9", borderBottom: "1px solid #e0d8c0" }}>
                <td colSpan={6} style={{ height: "18px" }} />
              </tr>
            </tbody>
          </table>
          {isScanning && scannedFields > 4 && <div className="scan-highlight" style={{ animationDelay: "1.2s" }} />}
        </div>

        {/* â”€â”€ TOTALS â”€â”€ */}
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "14px" }}>
          <div style={{ position: "relative" }}>
            <table style={{ width: "220px", borderCollapse: "collapse", fontSize: "9.5px" }}>
              <tbody>
                {[
                  { l: "Subtotal", v: fmt(doc.subtotal) },
                  ...(doc.tax > 0 ? [{ l: `GST @ ${doc.taxRate}%`, v: fmt(doc.tax) }] : []),
                ].map((r, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid #e0d8c0" }}>
                    <td style={{ padding: "4px 8px", color: "#555" }}>{r.l}</td>
                    <td style={{ padding: "4px 8px", textAlign: "right", fontWeight: 600 }}>{r.v}</td>
                  </tr>
                ))}
                <tr style={{ background: "#1a1a1a", color: "white" }}>
                  <td style={{ padding: "6px 8px", fontWeight: 700, fontSize: "10px", letterSpacing: "0.05em" }}>TOTAL DUE</td>
                  <td style={{ padding: "6px 8px", textAlign: "right", fontWeight: 700, fontSize: "11px" }}>{fmt(doc.total)}</td>
                </tr>
              </tbody>
            </table>
            {isScanning && scannedFields > 5 && <div className="scan-highlight" style={{ animationDelay: "1.5s" }} />}
          </div>
        </div>

        {/* â”€â”€ FOOTER â”€â”€ */}
        <div style={{ borderTop: "1px solid #ccc", paddingTop: "8px", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ fontSize: "8.5px", color: "#888" }}>
            <div style={{ fontWeight: 700, marginBottom: "2px", textTransform: "uppercase", letterSpacing: "0.06em" }}>Authorised Signatory</div>
            <div style={{ height: "22px", borderBottom: "1px solid #aaa", width: "90px", marginBottom: "2px" }} />
            <div>For {doc.companyName}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: "8px", color: "#aaa", fontStyle: "italic" }}>This is a computer-generated document.</div>
            <div style={{ fontSize: "8px", color: "#aaa" }}>Generated on {doc.invoiceDate}</div>
            <div style={{ fontSize: "8px", fontWeight: 700, color: B.orange, marginTop: "2px" }}>ORIGINAL FOR RECIPIENT</div>
          </div>
        </div>
      </div>

      {/* Bottom orange strip removed */}
    </div>
  );
}

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   EXTRACTION LOG PANEL
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
function ExtractionPanel({ ind, scannedFields }) {
  const fields = ind.document.fields;
  return (
    <div style={{ background: B.navy, borderRadius: "8px", overflow: "hidden", height: "100%", border: `1px solid ${B.navyM}` }}>
      <div style={{ background: B.navyM, padding: "10px 16px", display: "flex", alignItems: "center", gap: "8px", borderBottom: `1px solid ${B.navyL}` }}>
        <div style={{ display: "flex", gap: "5px" }}>
          {["#EF4444", "#F59E0B", "#10B981"].map(c => <div key={c} style={{ width: "10px", height: "10px", borderRadius: "50%", background: c }} />)}
        </div>
        <span style={{ color: "#64748B", fontSize: "0.72rem", fontFamily: "monospace", marginLeft: "8px" }}>extraction_engine.log</span>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "5px" }}>
          <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: scannedFields > 0 ? "#10B981" : "#64748B" }} />
          <span style={{ fontSize: "0.65rem", color: scannedFields > 0 ? "#10B981" : "#64748B", fontWeight: 600 }}>{scannedFields > 0 ? "ACTIVE" : "IDLE"}</span>
        </div>
      </div>
      <div style={{ padding: "14px 16px", fontFamily: "'Courier New',monospace", fontSize: "0.72rem" }}>
        <div style={{ color: "#475569", marginBottom: "10px" }}>
          <div style={{ color: "#64748B" }}>{">"} Parser v4.1 initialized</div>
          <div style={{ color: "#64748B" }}>{">"} Input: {ind.document.invoiceNo}</div>
          <div style={{ color: "#64748B", marginBottom: "8px" }}>{">"} Running Vision AI field extraction...</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          {fields.map((f, i) => (
            <div key={i} style={{ display: "flex", gap: "8px", alignItems: "flex-start", opacity: scannedFields > i ? 1 : 0.18, transition: "opacity 0.35s ease" }}>
              <span style={{ color: scannedFields > i ? "#10B981" : "#334155", minWidth: "14px", transition: "color 0.3s", flexShrink: 0 }}>{scannedFields > i ? "âœ“" : "â—‹"}</span>
              <span style={{ color: "#8896AB" }}>{f.label.toLowerCase().replace(/ /g, "_").replace(/\./g, "").replace(/[()%]/g, "")}:</span>
              <span style={{ color: scannedFields > i ? "#93C5FD" : "#334155", fontWeight: 600, transition: "color 0.3s", wordBreak: "break-all" }}>
                {scannedFields > i ? `"${f.value}"` : "..."}
              </span>
            </div>
          ))}
        </div>
        {scannedFields >= fields.length && (
          <div style={{ marginTop: "12px", padding: "8px 12px", background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.25)", borderRadius: "6px", color: "#10B981", fontSize: "0.7rem", fontWeight: 700, animation: "fadeUp 0.3s ease" }}>
            âœ“ DONE — {fields.length} fields | Confidence 99.2% | 1.8s
          </div>
        )}
      </div>
    </div>
  );
}

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   DATA TABLE / EXCEL PREVIEW
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
function ExcelPreview({ ind, onToast }) {
  return (
    <div style={{ background: "white", border: `1px solid ${B.border}`, borderRadius: "8px", overflow: "hidden" }}>
      {/* Toolbar */}
      <div style={{ background: "#F1F5F9", padding: "8px 16px", borderBottom: `1px solid ${B.border}`, display: "flex", alignItems: "center", gap: "10px" }}>
        <div style={{ display: "flex", gap: "5px" }}>
          {["#EF4444", "#F59E0B", "#10B981"].map(c => <div key={c} style={{ width: "10px", height: "10px", borderRadius: "50%", background: c }} />)}
        </div>
        <span style={{ flex: 1, fontSize: "0.72rem", color: B.text3, fontFamily: "monospace" }}>ðŸ“Š extracted_records.xlsx — Sheet 1</span>
        <button onClick={() => onToast("âœ“ CSV exported successfully.")} style={{ display: "flex", alignItems: "center", gap: "5px", background: "white", border: `1px solid ${B.border}`, borderRadius: "5px", padding: "4px 12px", fontSize: "0.72rem", fontWeight: 600, color: B.text2, cursor: "pointer" }}>
          <i className="bi bi-download" style={{ fontSize: "0.75rem" }} />Export CSV
        </button>
        <button onClick={() => onToast("âœ“ 4 records pushed to database.")} style={{ display: "flex", alignItems: "center", gap: "5px", background: B.orange, border: "none", borderRadius: "5px", padding: "4px 12px", fontSize: "0.72rem", fontWeight: 700, color: "white", cursor: "pointer", transition: "transform 0.1s" }}>
          <i className="bi bi-cloud-upload" style={{ fontSize: "0.75rem" }} />Push to DB
        </button>
      </div>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.76rem", minWidth: "640px" }}>
          <thead>
            <tr style={{ background: B.navy }}>
              <th style={{ padding: "9px 12px", color: "#64748B", fontWeight: 500, fontSize: "0.68rem", textAlign: "center", borderRight: `1px solid ${B.navyM}` }}>#</th>
              {ind.tableHeaders.map((h, i) => (
                <th key={i} style={{ padding: "9px 12px", textAlign: "left", color: "#CBD5E1", fontWeight: 600, fontSize: "0.7rem", letterSpacing: "0.04em", borderRight: `1px solid ${B.navyM}`, whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ind.tableRows.map((row, ri) => (
              <tr key={ri} className="table-row-animate" style={{ background: ri % 2 === 0 ? "white" : "#F8FAFC", borderBottom: `1px solid ${B.border}`, animationDelay: `${ri * 0.1}s` }}>
                <td style={{ padding: "9px 12px", color: B.text3, textAlign: "center", fontSize: "0.68rem", borderRight: `1px solid #F0F2F5` }}>{ri + 1}</td>
                {row.map((cell, ci) => {
                  const isLast = ci === row.length - 1;
                  const s = STATUS_COLOR[cell];
                  return (
                    <td key={ci} style={{ padding: "9px 12px", color: B.text1, fontWeight: ci === 0 ? 700 : 400, whiteSpace: "nowrap", borderRight: `1px solid #F0F2F5`, fontFamily: ci === 0 ? "'Courier New',monospace" : "inherit" }}>
                      {isLast && s ? <span style={{ background: s.bg, color: s.c, padding: "2px 10px", borderRadius: "999px", fontSize: "0.68rem", fontWeight: 700 }}>{cell}</span> : cell}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ padding: "8px 16px", background: "#F8FAFC", borderTop: `1px solid ${B.border}`, display: "flex", gap: "16px", alignItems: "center" }}>
        <span style={{ fontSize: "0.7rem", color: B.text3 }}>{ind.tableRows.length} records â€¢ AI extracted</span>
        <span style={{ fontSize: "0.7rem", color: B.green, fontWeight: 600 }}>â— Validation passed</span>
        <span style={{ fontSize: "0.7rem", color: B.text3, marginLeft: "auto" }}>Confidence: 99.2%</span>
      </div>
    </div>
  );
}

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   ANALYTICS DASHBOARD
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
function Dashboard({ ind }) {
  const max = Math.max(...ind.chartBars);
  return (
    <div style={{ background: "#F8FAFC", borderRadius: "8px", overflow: "hidden", border: `1px solid #E2E8F0`, boxShadow: "0 4px 15px rgba(0,0,0,0.03)" }}>
      {/* Top bar */}
      <div style={{ background: "white", padding: "12px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `1px solid #E2E8F0` }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <i className="bi bi-speedometer2" style={{ color: B.orange, fontSize: "1.1rem" }} />
          <span style={{ color: B.navy, fontWeight: 700, fontSize: "0.88rem" }}>Operations Dashboard — {ind.label}</span>
          <div style={{ display: "flex", alignItems: "center", gap: "5px", marginLeft: "10px", padding: "2px 8px", background: "rgba(16,185,129,0.1)", borderRadius: "20px" }}>
            <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#10B981", animation: "blink 1.5s infinite" }} />
            <span style={{ color: "#10B981", fontSize: "0.65rem", fontWeight: 700 }}>LIVE</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: "6px" }}>
          {["1M", "3M", "6M", "1Y"].map((t, i) => (
            <span key={t} style={{ padding: "3px 10px", borderRadius: "4px", fontSize: "0.68rem", fontWeight: 600, background: i === 3 ? B.orange : "#F1F5F9", color: i === 3 ? "white" : "#64748B", cursor: "pointer" }}>{t}</span>
          ))}
        </div>
      </div>
      <div style={{ padding: "20px" }}>
        {/* KPI cards */}
        <div className="resp-grid-4" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "12px", marginBottom: "20px" }}>
          {[
            { label: "Docs Processed", value: "1,247", delta: "+12.4%", icon: "bi-file-earmark-check", color: B.orange, up: true },
            { label: "Accuracy", value: "99.2%", delta: "+0.3%", icon: "bi-bullseye", color: "#10B981", up: true },
            { label: "Time Saved", value: "842 hrs", delta: "This Mo", icon: "bi-clock-history", color: "#6366F1", up: true },
            { label: "Exceptions", value: "38", delta: "-5.2%", icon: "bi-shield-check", color: "#F59E0B", up: false },
          ].map((k, i) => (
            <div key={i} style={{ background: "white", borderRadius: "6px", padding: "14px", border: `1px solid rgba(0,0,0,0.05)`, boxShadow: "0 2px 10px rgba(0,0,0,0.02)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ fontSize: "0.62rem", fontWeight: 700, color: "#64748B", textTransform: "uppercase", letterSpacing: "0.06em" }}>{k.label}</div>
                  <div style={{ fontSize: "1.4rem", fontWeight: 800, color: B.navy, lineHeight: 1, marginTop: "4px" }}>{k.value}</div>
                  <div style={{ fontSize: "0.65rem", color: k.up ? "#10B981" : "#EF4444", fontWeight: 600, marginTop: "5px", display: "flex", alignItems: "center", gap: "3px" }}>
                    {k.up ? <i className="bi bi-arrow-up-right" /> : <i className="bi bi-arrow-down-right" />}
                    {k.delta}
                  </div>
                </div>
                <div style={{ background: `${k.color}15`, padding: "6px", borderRadius: "6px" }}>
                  <i className={`bi ${k.icon}`} style={{ color: k.color, fontSize: "1rem" }} />
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* Charts */}
        <div className="resp-grid-3" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "14px" }}>
          {/* Bar + Line Chart */}
          <div style={{ background: "white", borderRadius: "6px", padding: "16px", border: `1px solid rgba(0,0,0,0.05)`, boxShadow: "0 2px 10px rgba(0,0,0,0.02)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
              <div style={{ fontSize: "0.78rem", fontWeight: 700, color: B.navy }}>{ind.chartTitle} & Processing Speed</div>
              <div style={{ display: "flex", gap: "10px", fontSize: "0.65rem" }}>
                <span style={{ color: "#64748B", display: "flex", alignItems: "center", gap: "4px" }}><div style={{ width: "8px", height: "8px", background: B.orange, borderRadius: "2px" }} /> Volume</span>
                <span style={{ color: "#64748B", display: "flex", alignItems: "center", gap: "4px" }}><div style={{ width: "8px", height: "2px", background: "#10B981" }} /> Speed (ms)</span>
              </div>
            </div>
            <svg width="100%" viewBox={`0 0 ${ind.chartBars.length * 30} 110`} style={{ overflow: "visible" }}>
              {[0.25, 0.5, 0.75, 1].map((p, i) => (
                <line key={i} x1="0" y1={100 - p * 88} x2={ind.chartBars.length * 30} y2={100 - p * 88} stroke="rgba(0,0,0,0.05)" strokeWidth="1" />
              ))}
              {ind.chartBars.map((v, i) => {
                const bH = (v / max) * 88, x = i * 30 + 5;
                return (
                  <g key={i}>
                    <rect x={x} y={100 - bH} width="20" height={bH} rx="3" fill={B.orange} opacity="0.85" />
                    <text x={x + 10} y="110" textAnchor="middle" fontSize="8" fill="#94A3B8">{MONTHS[i]}</text>
                  </g>
                );
              })}
              {/* Line overlay for processing speed */}
              <polyline
                points={ind.chartBars.map((v, i) => `${i * 30 + 15},${100 - ((v * 0.8 + 20) / max) * 88}`).join(' ')}
                fill="none" stroke="#10B981" strokeWidth="2" strokeLinejoin="round"
              />
              {ind.chartBars.map((v, i) => (
                <circle key={`c-${i}`} cx={i * 30 + 15} cy={100 - ((v * 0.8 + 20) / max) * 88} r="3" fill="white" stroke="#10B981" strokeWidth="1.5" />
              ))}
            </svg>
          </div>
          {/* Donut */}
          <div style={{ background: "white", borderRadius: "6px", padding: "16px", border: `1px solid rgba(0,0,0,0.05)`, boxShadow: "0 2px 10px rgba(0,0,0,0.02)" }}>
            <div style={{ fontSize: "0.78rem", fontWeight: 700, color: B.navy, marginBottom: "12px" }}>Status Breakdown</div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
              <svg width="90" height="90" viewBox="0 0 90 90">
                {[[0.68, B.orange, 0], [0.18, "#F59E0B", 0.68], [0.14, "#EF4444", 0.86]].map(([p, c, off], i) => {
                  const r = 32, cx = 45, cy = 45, circ = 2 * Math.PI * r;
                  return <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={c} strokeWidth="14"
                    strokeDasharray={`${p * circ} ${circ}`} strokeDashoffset={-off * circ}
                    style={{ transform: "rotate(-90deg)", transformOrigin: "45px 45px" }} />;
                })}
                <text x="45" y="49" textAnchor="middle" fontSize="12" fontWeight="800" fill={B.navy}>68%</text>
              </svg>
              <div style={{ display: "flex", flexDirection: "column", gap: "5px", width: "100%" }}>
                {[["Processed", "68%", B.orange], ["Pending", "18%", "#F59E0B"], ["Exception", "14%", "#EF4444"]].map(([l, p, c]) => (
                  <div key={l} style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.68rem" }}>
                    <div style={{ width: "8px", height: "8px", borderRadius: "2px", background: c, flexShrink: 0 }} />
                    <span style={{ color: "#64748B", flex: 1 }}>{l}</span>
                    <span style={{ color: B.navy, fontWeight: 700 }}>{p}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Activity */}
          <div style={{ background: "white", borderRadius: "6px", padding: "16px", border: `1px solid rgba(0,0,0,0.05)`, boxShadow: "0 2px 10px rgba(0,0,0,0.02)" }}>
            <div style={{ fontSize: "0.78rem", fontWeight: 700, color: B.navy, marginBottom: "12px" }}>Activity Feed</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {[
                ["Just now", "Extraction complete", "#10B981"],
                ["2m ago", "3 records â†’ DB", "#10B981"],
                ["5m ago", "Duplicate merged", "#F59E0B"],
                ["8m ago", "Export to Excel", "#10B981"],
                ["12m ago", "Schema validated", "#10B981"],
              ].map(([t, m, c], i) => (
                <div key={i} style={{ display: "flex", gap: "8px", alignItems: "flex-start", fontSize: "0.68rem" }}>
                  <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: c, flexShrink: 0, marginTop: "4px" }} />
                  <span style={{ color: "#94A3B8", minWidth: "44px" }}>{t}</span>
                  <span style={{ color: "#475569" }}>{m}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   MAIN PAGE
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
export default function ETLProductPage() {
  const [tab, setTab] = useState("invoice");
  const [step, setStep] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [scanned, setScanned] = useState(0);
  const [toast, setToast] = useState(null);
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", industry: "", docType: "", volume: "" });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleDemoSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/etl-demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        alert("Failed to submit request. Please try again.");
      }
    } catch (err) {
      console.error(err);
      alert("An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };
  const [countersOn, setCountersOn] = useState(false);
  const [counts, setCounts] = useState({ docs: 0, acc: 0, saved: 0, clients: 0 });
  const counterRef = useRef(null);
  const [heroVisualStep, setHeroVisualStep] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setHeroVisualStep(p => (p + 1) % 3);
    }, 3500);
    return () => clearInterval(t);
  }, []);

  // ROI Calculator State
  const [roiDocs, setRoiDocs] = useState(5000);
  const [roiMins, setRoiMins] = useState(5);
  const [roiCost, setRoiCost] = useState(25);

  const roiHrsSaved = Math.round((roiDocs * (roiMins - 0.1)) / 60) * 12; // Annual
  const roiSavedMoney = roiHrsSaved * roiCost;
  const roiPercent = Math.round((roiSavedMoney / (roiDocs * 0.15 * 12)) * 100);

  const ind = INDUSTRIES[tab];

  useEffect(() => { setStep(0); setScanned(0); }, [tab]);

  useEffect(() => {
    if (step !== 1) return;
    const n = ind.document.fields.length;
    setScanned(0);
    const t = setInterval(() => {
      setScanned(p => {
        if (p >= n) { clearInterval(t); setTimeout(() => setStep(2), 800); return p; }
        return p + 1;
      });
    }, 280);
    return () => clearInterval(t);
  }, [step, tab, ind.document.fields.length]);

  // Auto-advance through the pipeline steps
  useEffect(() => {
    if (!isAutoPlay) return;
    let t;
    if (step === 0) {
      t = setTimeout(() => setStep(1), 4000); // Wait on Source Document
    } else if (step === 2) {
      t = setTimeout(() => setStep(3), 4000); // Wait on Data Table
    } else if (step === 3) {
      t = setTimeout(() => setStep(0), 5000); // Wait on Analytics, then loop back
    }
    return () => clearTimeout(t);
  }, [step]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    const obs = new IntersectionObserver(e => { if (e[0].isIntersecting) setCountersOn(true); }, { threshold: 0.3 });
    if (counterRef.current) obs.observe(counterRef.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!countersOn) return;
    const targets = { docs: 1200000, acc: 99.2, saved: 85, clients: 340 };
    let s = 0;
    const t = setInterval(() => {
      s++; const p = Math.min(s / 60, 1);
      setCounts({ docs: Math.round(targets.docs * p), acc: parseFloat((targets.acc * p).toFixed(1)), saved: Math.round(targets.saved * p), clients: Math.round(targets.clients * p) });
      if (p >= 1) clearInterval(t);
    }, 2000 / 60);
    return () => clearInterval(t);
  }, [countersOn]);

  const showCalendar = (e) => {
    e.preventDefault();
    const url = "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3GEDCwwu04fEVVL3JLwv3t3kFQ0WkuqKXFa4Qsa7PRknd7iMHZsodXgRfUyy5XoZIPV1kOlGv2?gv=true";
    window.open(url, "calendarWindow", "width=700,height=700,top=100,left=100");
  };

  return (
    <>
      <style>{`
        @keyframes paperScan { 0%{transform:translateY(-130%)} 100%{transform:translateY(300%)} }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes toastIn { 0%{transform:translateX(120%);opacity:0} 100%{transform:translateX(0);opacity:1} }
        @keyframes fadeUp { 0%{opacity:0;transform:translateY(14px)} 100%{opacity:1;transform:translateY(0)} }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes pulseBorder { 0% { box-shadow: 0 0 0 0 rgba(254,122,39,0.7); } 70% { box-shadow: 0 0 0 15px rgba(254,122,39,0); } 100% { box-shadow: 0 0 0 0 rgba(254,122,39,0); } }
        
        .scan-highlight {
          position: absolute;
          inset: -4px;
          border: 2px solid #10B981;
          background: rgba(16,185,129,0.1);
          border-radius: 4px;
          z-index: 10;
          opacity: 0;
          animation: highlightFade 2s ease forwards;
        }
        @keyframes highlightFade { 0% { opacity: 0; transform: scale(1.05); } 20% { opacity: 1; transform: scale(1); } 80% { opacity: 1; } 100% { opacity: 0; } }
        
        .table-row-animate {
          animation: fadeUp 0.4s ease backwards;
        }

        .etl-hovcard { transition:transform 0.2s,box-shadow 0.2s; }
        .etl-hovcard:hover { transform:translateY(-3px); box-shadow:0 12px 32px rgba(0,0,0,0.1) !important; }
        .etl-tabbtn { transition:all 0.2s; }
        .etl-tabbtn:hover { background:rgba(254,122,39,0.08) !important; color:${B.orange} !important; }
        .etl-stepbtn { transition:all 0.2s; }
        .etl-stepbtn:hover { border-color:${B.orange} !important; }
        .etl-primary { transition:background 0.2s,transform 0.2s; }
        .etl-primary:hover { background:${B.orangeD} !important; transform:translateY(-1px); }
        .pulse-btn { animation: pulseBorder 2s infinite; }
        
        input:focus,select:focus { outline:none !important; border-color:${B.orange} !important; box-shadow:0 0 0 3px rgba(254,122,39,0.15) !important; }
        
        /* Range slider styling */
        input[type=range] { -webkit-appearance: none; width: 100%; background: transparent; }
        input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; height: 20px; width: 20px; border-radius: 50%; background: ${B.orange}; cursor: pointer; margin-top: -8px; box-shadow: 0 2px 6px rgba(0,0,0,0.2); }
        input[type=range]::-webkit-slider-runnable-track { width: 100%; height: 6px; cursor: pointer; background: ${B.border}; border-radius: 3px; }
        input[type=range]:focus { outline: none; }
        input[type=range]:focus::-webkit-slider-runnable-track { background: #cbd5e1; }
        
        /* Mobile Responsiveness */
        @media (max-width: 991px) {
          .etl-form-grid { grid-template-columns: 1fr !important; }
          .etl-form-grid > div { border-right: none !important; border-bottom: 1px solid ${B.border}; }
          .etl-form-grid > div:last-child { border-bottom: none; }
          .etl-form-grid > div:first-child { padding-bottom: 32px !important; }
          
          .resp-grid-2 { grid-template-columns: 1fr !important; }
          .resp-grid-3 { grid-template-columns: 1fr !important; }
          .resp-grid-4 { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 768px) {
          .impact-grid > div { border-right: none !important; border-bottom: 1px solid ${B.border}; }
          .impact-grid > div:last-child { border-bottom: none; }
        }
        @media (max-width: 576px) {
          .resp-grid-4 { grid-template-columns: 1fr !important; gap: 16px !important; }
          .etl-form-grid > div { padding: 20px 16px !important; }
        }
      `}</style>

      {/* Toast */}
      {toast && (
        <div style={{ position: "fixed", bottom: "24px", right: "24px", zIndex: 9999, background: B.navy, color: "white", padding: "12px 20px", borderRadius: "8px", fontWeight: 600, fontSize: "0.88rem", boxShadow: "0 8px 24px rgba(0,0,0,0.2)", display: "flex", alignItems: "center", gap: "10px", animation: "toastIn 0.3s ease", borderLeft: `3px solid ${B.green}` }}>
          <i className="bi bi-check-circle-fill" style={{ color: B.green }} />{toast}
        </div>
      )}

      <main style={{ background: "white", fontFamily: "var(--font-poppins,'Poppins',sans-serif)" }}>

        {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â• HERO â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
        <section style={{ background: "white", padding: "140px 0 60px", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(rgba(0,0,0,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,0.04) 1px,transparent 1px)`, backgroundSize: "44px 44px", zIndex: 0 }} />

          <div className="container" style={{ position: "relative", zIndex: 1 }}>
            <div className="row align-items-center g-5 mb-5">
              <div className="col-lg-6" data-aos="fade-right">
                <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(254,122,39,0.12)", border: "1px solid rgba(254,122,39,0.3)", borderRadius: "6px", padding: "5px 16px", marginBottom: "24px" }}>
                  <i className="bi bi-layers-fill" style={{ color: B.orange, fontSize: "0.8rem" }} />
                  <span style={{ fontSize: "0.75rem", fontWeight: 700, color: B.orange, textTransform: "uppercase", letterSpacing: "0.1em" }}>DataScan Enterprise AI</span>
                </div>
                <h1 style={{ fontSize: "clamp(2.2rem,4vw,3.5rem)", fontWeight: 900, color: B.navy, lineHeight: 1.15, marginBottom: "20px" }}>
                  Stop Typing.<br />
                  <span style={{ color: B.orange }}>Let AI Read Your Documents.</span>
                </h1>
                <p style={{ fontSize: "1.05rem", color: "#475569", lineHeight: 1.8, marginBottom: "32px", maxWidth: "520px" }}>
                  Upload any Invoice, Medical Record, Insurance Claim, or Contract. Our Vision AI extracts every field and pushes structured data into your database — <strong style={{ color: B.navy }}>in under 3 seconds.</strong>
                </p>

                <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", marginBottom: "24px" }}>
                  <a href="#demo-section" className="etl-primary pulse-btn" style={{ background: B.orange, color: "white", padding: "14px 32px", borderRadius: "50px", fontWeight: 700, textDecoration: "none", fontSize: "1rem", display: "flex", alignItems: "center", gap: "8px" }}>
                    <i className="bi bi-play-circle-fill" />See Live Demo
                  </a>
                  <a href="#contact-form" style={{ background: "transparent", color: B.navy, border: `1px solid ${B.border}`, padding: "14px 32px", borderRadius: "50px", fontWeight: 600, textDecoration: "none", fontSize: "1rem", transition: "all 0.2s" }}>
                    Book Enterprise Trial â†’
                  </a>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "15px", color: "#64748B", fontSize: "0.8rem" }}>
                  <div style={{ display: "flex", gap: "-5px" }}>
                    {["/assets/img/colab-companies/zoho.png", "/assets/img/colab-companies/aws.png", "/assets/img/colab-companies/twillo.png", "/assets/img/colab-companies/brandcarft.png"].map((img, i) => (
                      <div key={i} style={{ width: "32px", height: "32px", borderRadius: "50%", border: "2px solid white", marginLeft: i > 0 ? "-10px" : "0", background: "white", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", boxShadow: "0 2px 5px rgba(0,0,0,0.05)" }}>
                        <img src={img} style={{ width: "20px", height: "20px", objectFit: "contain" }} alt="Company" />
                      </div>
                    ))}
                  </div>
                  <span>Join <strong>34—</strong> companies automating data entry</span>
                </div>
              </div>

              {/* Animated 3-Card Cascade Visual */}
              <div className="col-lg-6" data-aos="fade-left">
                <div style={{ position: "relative", height: "500px", display: "flex", alignItems: "center", justifyContent: "center" }}>

                  {/* Card 1: Raw Document */}
                  <div style={{
                    position: "absolute", top: 0, bottom: 0, left: 0, right: 0, margin: "auto",
                    width: "95%", height: "360px",
                    background: "rgba(30,41,59,0.7)", border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "10px", padding: "15px",
                    transform: "translate(-20px, -20px) rotate(-4deg)",
                    zIndex: 1,
                    transition: "all 0.5s ease",
                    filter: heroVisualStep >= 1 ? "blur(3px) grayscale(100%)" : "none",
                    opacity: 1
                  }}>
                    <div style={{ color: "#94A3B8", fontSize: "0.8rem", fontWeight: 700, marginBottom: "15px", textTransform: "uppercase", display: "flex", justifyContent: "space-between" }}>
                      <span><i className="bi bi-file-earmark-text me-1" /> Raw Document</span>
                    </div>
                    <div style={{ background: "white", padding: "15px", borderRadius: "6px", opacity: 0.9, color: "#334155", fontSize: "0.7rem", fontFamily: "monospace", lineHeight: 1.6, height: "280px" }}>
                      <div style={{ fontWeight: 800, fontSize: "0.85rem", color: B.navy, marginBottom: "6px" }}>TechFlow Inc.</div>
                      <div style={{ marginBottom: "10px" }}>123 Silicon Valley, CA</div>
                      <div style={{ fontWeight: 700 }}>INVOICE: INV-84729</div>
                      <div style={{ marginBottom: "10px" }}>DATE: 28-07-2025</div>
                      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px dashed #cbd5e1", paddingTop: "6px", marginTop: "6px" }}>
                        <span>Software License</span>
                        <span>$4,250.00</span>
                      </div>
                    </div>
                  </div>

                  {/* Card 2: AI Scanning */}
                  <div style={{
                    position: "absolute", top: 0, bottom: 0, left: 0, right: 0, margin: "auto",
                    width: "95%", height: "360px",
                    background: "rgba(30,41,59,0.85)", border: `1px solid ${B.orange}50`,
                    borderRadius: "10px", padding: "15px",
                    transform: `translate(0px, 0px) rotate(-2deg) ${heroVisualStep >= 1 ? 'scale(1)' : 'scale(0.95)'}`,
                    zIndex: 2,
                    transition: "all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
                    opacity: heroVisualStep >= 1 ? 1 : 0,
                    filter: heroVisualStep === 2 ? "blur(2px) grayscale(50%)" : "none",
                    overflow: "hidden"
                  }}>
                    <div style={{ color: B.orange, fontSize: "0.8rem", fontWeight: 700, marginBottom: "15px", textTransform: "uppercase", display: "flex", justifyContent: "space-between" }}>
                      <span><i className="bi bi-upc-scan me-1" /> AI Scanning</span>
                      <span style={{ background: "rgba(254,122,39,0.2)", padding: "2px 8px", borderRadius: "8px", color: B.orange }}>Processing</span>
                    </div>
                    <div style={{
                      background: "#f8fafc", padding: "15px", borderRadius: "6px", opacity: 0.95, color: "#334155", fontSize: "0.7rem", fontFamily: "monospace", lineHeight: 1.6, position: "relative", overflow: "hidden", height: "280px",
                      backgroundImage: "linear-gradient(rgba(254,122,39,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(254,122,39,0.05) 1px, transparent 1px)", backgroundSize: "10px 10px"
                    }}>
                      <div style={{ display: "inline-block", border: "1px dashed rgba(254,122,39,0.5)", background: "rgba(254,122,39,0.1)", fontWeight: 800, fontSize: "0.85rem", color: B.navy, marginBottom: "6px", padding: "1px 6px", borderRadius: "3px" }}>TechFlow Inc.</div><br />
                      <div style={{ display: "inline-block", border: "1px dashed rgba(16,185,129,0.5)", background: "rgba(16,185,129,0.1)", marginBottom: "10px", padding: "1px 6px", borderRadius: "3px" }}>123 Silicon Valley, CA</div><br />
                      <div style={{ display: "inline-block", border: "1px dashed rgba(14,165,233,0.5)", background: "rgba(14,165,233,0.1)", fontWeight: 700, marginBottom: "6px", padding: "1px 6px", borderRadius: "3px" }}>INVOICE: INV-84729</div><br />
                      <div style={{ display: "inline-block", border: "1px dashed rgba(16,185,129,0.5)", background: "rgba(16,185,129,0.1)", marginBottom: "10px", padding: "1px 6px", borderRadius: "3px" }}>DATE: 28-07-2025</div>
                      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px dashed #cbd5e1", paddingTop: "8px", marginTop: "4px" }}>
                        <span style={{ border: "1px dashed rgba(254,122,39,0.5)", background: "rgba(254,122,39,0.1)", padding: "1px 6px", borderRadius: "3px" }}>Software License</span>
                        <span style={{ border: "1px dashed rgba(254,122,39,0.5)", background: "rgba(254,122,39,0.1)", padding: "1px 6px", borderRadius: "3px" }}>$4,250.00</span>
                      </div>

                      {/* Realistic Laser Scanner - Alternate Direction */}
                      {heroVisualStep === 1 && (
                        <div style={{
                          position: "absolute", top: 0, left: 0, right: 0, height: "20%",
                          background: "linear-gradient(to bottom, rgba(254,122,39,0) 0%, rgba(254,122,39,0.1) 60%, rgba(254,122,39,0.6) 100%)",
                          borderBottom: `3px solid ${B.orange}`,
                          boxShadow: "0 4px 15px rgba(254,122,39,0.8)",
                          animation: "scanPulse 1.2s infinite alternate ease-in-out",
                          pointerEvents: "none",
                          zIndex: 5
                        }} />
                      )}
                    </div>
                  </div>

                  {/* Card 3: Visualization / Extracted */}
                  <div style={{
                    position: "absolute", top: 0, bottom: 0, left: 0, right: 0, margin: "auto",
                    width: "95%", height: "360px",
                    background: "rgba(30,41,59,0.95)", backdropFilter: "blur(12px)",
                    border: `1px solid ${B.green}50`, borderRadius: "10px", padding: "15px",
                    transform: `translate(20px, 20px) rotate(0deg) ${heroVisualStep === 2 ? 'scale(1)' : 'scale(0.95)'}`,
                    boxShadow: "0 20px 40px rgba(0,0,0,0.5)", zIndex: 10,
                    opacity: heroVisualStep === 2 ? 1 : 0,
                    transition: "all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)"
                  }}>
                    <div style={{ color: B.green, fontSize: "0.8rem", fontWeight: 700, marginBottom: "15px", textTransform: "uppercase", display: "flex", justifyContent: "space-between" }}>
                      <span><i className="bi bi-check-circle-fill me-1" /> AI Extracted (1.2s)</span>
                      <span style={{ background: "rgba(16,185,129,0.2)", padding: "2px 8px", borderRadius: "10px", color: B.green }}>99.8% Accuracy</span>
                    </div>
                    {/* Extracted table */}
                    <table style={{ width: "100%", fontSize: "0.75rem", color: "white" }}>
                      <thead>
                        <tr style={{ color: "#94A3B8", borderBottom: "1px solid #334155" }}>
                          <th style={{ paddingBottom: "8px" }}>Field</th>
                          <th style={{ paddingBottom: "8px" }}>Value</th>
                          <th style={{ paddingBottom: "8px" }}>Conf</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[["Invoice No", "INV-84729", "99%"], ["Total Amount", "$4,250.00", "100%"], ["Vendor Name", "TechFlow Inc", "98%"]].map((row, i) => (
                          <tr key={i} style={{ borderBottom: "1px solid #334155" }}>
                            <td style={{ padding: "10px 0", color: "#94A3B8" }}>{row[0]}</td>
                            <td style={{ padding: "10px 0", fontWeight: 700 }}>{row[1]}</td>
                            <td style={{ padding: "10px 0", color: B.green }}>{row[2]}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <div style={{ marginTop: "15px", background: B.orange, color: "white", textAlign: "center", padding: "8px", borderRadius: "6px", fontSize: "0.8rem", fontWeight: 700 }}>
                      <i className="bi bi-database-up me-1" /> Pushed to Database
                    </div>
                  </div>

                  <style>{`
                    @keyframes scanPulse {
                      0% { transform: translateY(-20%); }
                      100% { transform: translateY(400%); }
                    }
                  `}</style>
                </div>
              </div>
            </div>

            {/* Trusted By Logos */}
            <div style={{ paddingTop: "30px", paddingBottom: "20px" }}>
              <p style={{ textAlign: "center", color: "#64748B", fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "20px" }}>Trusted by data-driven enterprises</p>
              <div style={{ display: "flex", justifyContent: "center", gap: "clamp(20px, 5vw, 60px)", flexWrap: "wrap", opacity: 0.6 }}>
                {[{ i: "bi-hospital", n: "MediCore" }, { i: "bi-bank", n: "FinTrust" }, { i: "bi-shield-plus", n: "HealthSync" }, { i: "bi-truck", n: "LogiTrack" }, { i: "bi-shop", n: "RetailSync" }].map(l => (
                  <div key={l.n} style={{ display: "flex", alignItems: "center", gap: "8px", color: B.navy, fontSize: "1.2rem", fontWeight: 700 }}>
                    <i className={`bi ${l.i}`} style={{ fontSize: "1.5rem" }} /> {l.n}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â• VIDEO-STYLE WALKTHROUGH CARDS â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
        <section style={{ background: "white", padding: "80px 0" }}>
          <div className="container">
            <div className="text-center mb-5" data-aos="fade-up">
              <h2 style={{ fontSize: "clamp(1.8rem,3vw,2.5rem)", fontWeight: 900, color: B.text1 }}>The End of Manual Data Entry</h2>
              <p style={{ color: B.text2, fontSize: "1.05rem", maxWidth: "600px", margin: "10px auto 0" }}>See how Flyhii DataScan transforms your operations from a bottleneck into a competitive advantage.</p>
            </div>

            <div className="row g-4">
              {[
                { step: "01", title: "The Problem", icon: "bi-file-earmark-x", color: "#EF4444", desc: "Your team spends thousands of hours manually reading PDFs, emails, and paper forms, typing data into your ERP. It's slow, error-prone, and expensive." },
                { step: "02", title: "Our Solution", icon: "bi-cpu", color: B.orange, desc: "Our Vision AI ingests documents instantly. It understands context—like a human—and extracts exact fields regardless of the document layout or format." },
                { step: "03", title: "The Result", icon: "bi-graph-up-arrow", color: "#10B981", desc: "Clean, structured data is pushed directly to your database or analytics dashboard. Your team focuses on high-value work, not data entry." }
              ].map((c, i) => (
                <div key={i} className="col-md-4" data-aos="fade-up" data-aos-delay={i * 100}>
                  <div className="etl-hovcard" style={{ background: B.bg, border: `1px solid ${B.border}`, borderRadius: "12px", padding: "30px", height: "100%" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px" }}>
                      <div style={{ width: "50px", height: "50px", borderRadius: "12px", background: `${c.color}15`, color: c.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem" }}>
                        <i className={c.icon} />
                      </div>
                      <span style={{ fontSize: "1.5rem", fontWeight: 900, color: `${B.border}` }}>{c.step}</span>
                    </div>
                    <h3 style={{ fontSize: "1.2rem", fontWeight: 800, color: B.text1, marginBottom: "12px" }}>{c.title}</h3>
                    <p style={{ color: B.text2, fontSize: "0.9rem", lineHeight: 1.6, margin: 0 }}>{c.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â• LIVE DEMO â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
        <section id="demo-section" style={{ background: "white", padding: "80px 0" }}>
          <div className="container">
            <div style={{ marginBottom: "40px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }} data-aos="fade-up">
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
                <span style={{ fontSize: "0.78rem", fontWeight: 700, color: B.orange, textTransform: "uppercase", letterSpacing: "0.12em", background: "rgba(254,122,39,0.1)", padding: "4px 12px", borderRadius: "50px" }}>Interactive Live Demo</span>
              </div>
              <h2 style={{ fontSize: "clamp(1.8rem,3vw,2.5rem)", fontWeight: 900, color: B.text1, marginBottom: "10px" }}>
                Watch AI Extract Data from Real Documents
              </h2>
              <p style={{ color: B.text2, fontSize: "1rem", maxWidth: "620px", lineHeight: 1.7, margin: "0 auto" }}>
                Choose a document type below. Click through each step to see exactly how the extraction pipeline works — from real paper document to your analytics dashboard.
              </p>
            </div>

            {/* Industry Tabs */}
            <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginBottom: "28px", overflowX: "auto" }}>
              {Object.entries(INDUSTRIES).map(([key, v]) => (
                <button key={key} className="etl-tabbtn" onClick={() => { setIsAutoPlay(false); setTab(key); setStep(0); setScanned(0); }} style={{
                  display: "flex", alignItems: "center", gap: "7px", padding: "10px 22px", border: "none", borderRadius: "50px",
                  background: tab === key ? `rgba(254,122,39,0.1)` : "transparent",
                  color: tab === key ? B.orange : B.text3, fontWeight: tab === key ? 700 : 600, fontSize: "0.88rem", cursor: "pointer", whiteSpace: "nowrap",
                  transition: "all 0.3s ease"
                }}>
                  <i className={`bi ${v.icon}`} />{v.label}
                </button>
              ))}
            </div>

            {/* Step navigation */}
            <div style={{ display: "flex", background: "white", border: `1px solid ${B.border}`, borderRadius: "50px", padding: "6px", marginBottom: "32px", gap: "6px", overflowX: "auto", boxShadow: "0 4px 15px rgba(0,0,0,0.03)" }}>
              {[
                { s: 0, label: "Source Document", icon: "bi-file-earmark-text" },
                { s: 1, label: "AI Scanning", icon: "bi-cpu" },
                { s: 2, label: "Data Table", icon: "bi-table" },
                { s: 3, label: "Analytics", icon: "bi-bar-chart-line" },
              ].map((btn, i) => (
                <button key={i} className="etl-stepbtn" onClick={() => { setIsAutoPlay(false); setStep(btn.s); if (btn.s === 1) setScanned(0); }} style={{
                  flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", padding: "10px 20px",
                  border: `none`, borderRadius: "50px",
                  background: step === btn.s ? B.orange : "transparent",
                  color: step === btn.s ? "white" : step > btn.s ? B.orange : B.text3,
                  fontWeight: step === btn.s ? 700 : 600, fontSize: "0.85rem", cursor: "pointer", whiteSpace: "nowrap",
                  transition: "all 0.3s ease"
                }}>
                  {step > btn.s && <i className="bi bi-check-circle-fill" style={{ color: B.orange, fontSize: "0.9rem" }} />}
                  <i className={`bi ${btn.icon}`} style={{ fontSize: "1rem" }} />{btn.label}
                </button>
              ))}
            </div>

            {/* â”€â”€ STEP 0: Document â”€â”€ */}
            {step === 0 && (
              <div className="row g-4" data-aos="fade-up">
                <div className="col-lg-7">
                  <div style={{ marginBottom: "10px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontSize: "0.82rem", fontWeight: 600, color: B.text2 }}>ðŸ“„ Source Document Preview</span>
                    <span style={{ fontSize: "0.72rem", color: B.text3, background: B.bg, padding: "3px 10px", borderRadius: "4px", border: `1px solid ${B.border}` }}>PDF / Scan / Image</span>
                  </div>
                  <PaperDocument ind={ind} scannedFields={0} isScanning={false} />
                </div>
                <div className="col-lg-5">
                  <div style={{ background: "white", border: `1px solid ${B.border}`, borderRadius: "10px", padding: "24px", height: "100%" }}>
                    <h4 style={{ fontSize: "1rem", fontWeight: 800, color: B.text1, marginBottom: "20px" }}>Document Details</h4>
                    <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "28px" }}>
                      {[
                        { l: "Document Type", v: ind.label },
                        { l: "Fields to Extract", v: `${ind.document.fields.length} fields` },
                        { l: "Extraction Method", v: "Vision AI + OCR" },
                        { l: "Demo Mode", v: "Illustrative" },
                        { l: "Processing Time", v: "< 2 seconds" },
                      ].map(r => (
                        <div key={r.l} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "10px", borderBottom: `1px solid ${B.bg}` }}>
                          <span style={{ fontSize: "0.84rem", color: B.text3 }}>{r.l}</span>
                          <span style={{ fontSize: "0.84rem", color: B.text1, fontWeight: 700 }}>{r.v}</span>
                        </div>
                      ))}
                    </div>
                    <button onClick={() => { setIsAutoPlay(false); setStep(1); }} className="etl-primary" style={{ width: "100%", background: B.orange, color: "white", border: "none", borderRadius: "8px", padding: "14px", fontWeight: 800, fontSize: "0.95rem", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", boxShadow: `0 8px 20px rgba(254,122,39,0.3)` }}>
                      <i className="bi bi-cpu-fill" />Start AI Extraction
                    </button>
                    <p style={{ color: B.text3, fontSize: "0.75rem", textAlign: "center", marginTop: "10px" }}>
                      Watch AI extract all {ind.document.fields.length} fields in real-time
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* â”€â”€ STEP 1: Scanning â”€â”€ */}
            {step === 1 && (
              <div>
                <div style={{ background: `rgba(254,122,39,0.06)`, border: `1px solid rgba(254,122,39,0.25)`, borderRadius: "6px", padding: "10px 18px", marginBottom: "24px", display: "flex", alignItems: "center", gap: "10px" }}>
                  <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: B.orange, animation: "blink 0.8s step-end infinite", flexShrink: 0 }} />
                  <span style={{ fontSize: "0.82rem", fontWeight: 600, color: B.orange }}>
                    AI Extraction Engine Running — {ind.document.invoiceNo} — Field {Math.min(scanned, ind.document.fields.length)} of {ind.document.fields.length} extracted
                  </span>
                  {scanned >= ind.document.fields.length && (
                    <span style={{ marginLeft: "auto", fontSize: "0.78rem", fontWeight: 700, color: B.green }}>âœ“ Complete</span>
                  )}
                </div>
                <div className="row g-4 align-items-stretch">
                  <div className="col-lg-7">
                    <div style={{ marginBottom: "8px", fontSize: "0.82rem", fontWeight: 600, color: B.text2 }}>ðŸ“„ Document — AI Scanning Active</div>
                    <PaperDocument ind={ind} scannedFields={scanned} isScanning={true} />
                  </div>
                  <div className="col-lg-5">
                    <div style={{ marginBottom: "8px", fontSize: "0.82rem", fontWeight: 600, color: B.text2 }}>ðŸ–¥ Extraction Log</div>
                    <ExtractionPanel ind={ind} scannedFields={scanned} />
                  </div>
                </div>
              </div>
            )}

            {/* â”€â”€ STEP 2: Table â”€â”€ */}
            {step === 2 && (
              <div style={{ animation: "fadeUp 0.4s ease" }}>
                <div style={{ background: B.greenBg, border: `1px solid rgba(5,150,105,0.25)`, borderRadius: "6px", padding: "10px 18px", marginBottom: "24px", display: "flex", alignItems: "center", gap: "10px" }}>
                  <i className="bi bi-check-circle-fill" style={{ color: B.green }} />
                  <span style={{ fontSize: "0.82rem", fontWeight: 600, color: B.green }}>
                    Extraction complete — {ind.document.fields.length} fields captured (illustrative demo data — not a real customer). Validated and ready.
                  </span>
                  <button onClick={() => { setIsAutoPlay(false); setStep(3); }} style={{ marginLeft: "auto", background: B.orange, color: "white", border: "none", borderRadius: "5px", padding: "5px 16px", fontSize: "0.78rem", fontWeight: 700, cursor: "pointer" }}>
                    View Analytics â†’
                  </button>
                </div>
                <div style={{ marginBottom: "10px", fontSize: "0.82rem", fontWeight: 600, color: B.text2 }}>ðŸ“Š Extracted Data — Spreadsheet View</div>
                <ExcelPreview ind={ind} onToast={setToast} />
              </div>
            )}

            {/* â”€â”€ STEP 3: Dashboard â”€â”€ */}
            {step === 3 && (
              <div style={{ animation: "fadeUp 0.4s ease" }}>
                <div style={{ background: B.blueBg, border: "1px solid rgba(37,99,235,0.2)", borderRadius: "6px", padding: "10px 18px", marginBottom: "24px", display: "flex", alignItems: "center", gap: "10px" }}>
                  <i className="bi bi-info-circle-fill" style={{ color: B.blue }} />
                  <span style={{ fontSize: "0.82rem", fontWeight: 600, color: B.blue }}>
                    Sample analytics view. Your production dashboard aggregates all document types in real time.
                  </span>
                  <a href="#contact-form" style={{ marginLeft: "auto", fontSize: "0.78rem", fontWeight: 700, color: B.orange, textDecoration: "none" }}>Request Access â†’</a>
                </div>
                <Dashboard ind={ind} />
              </div>
            )}
          </div>
        </section>

        {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â• ROI CALCULATOR (NEW) â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
        <section style={{ background: "white", padding: "80px 0" }}>
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-5" data-aos="fade-right">
                <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
                  <div style={{ width: "3px", height: "20px", background: B.green, borderRadius: "2px" }} />
                  <span style={{ fontSize: "0.78rem", fontWeight: 700, color: B.green, textTransform: "uppercase", letterSpacing: "0.12em" }}>ROI Calculator</span>
                </div>
                <h2 style={{ fontSize: "clamp(1.8rem,3vw,2.5rem)", fontWeight: 900, color: B.text1, marginBottom: "15px" }}>Calculate Your Savings</h2>
                <p style={{ color: B.text2, fontSize: "1.05rem", lineHeight: 1.7, marginBottom: "30px" }}>
                  Manual data entry isn't just slow—it's incredibly expensive. Use the sliders to see how much money and time your team can save annually by switching to AI extraction.
                </p>

                {/* Sliders */}
                <div style={{ display: "flex", flexDirection: "column", gap: "25px" }}>
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                      <span style={{ fontSize: "0.85rem", fontWeight: 700, color: B.text1 }}>Documents Processed per Month</span>
                      <span style={{ fontSize: "0.85rem", fontWeight: 800, color: B.orange }}>{roiDocs.toLocaleString()}</span>
                    </div>
                    <input type="range" min="100" max="50000" step="100" value={roiDocs} onChange={(e) => setRoiDocs(Number(e.target.value))} />
                  </div>

                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                      <span style={{ fontSize: "0.85rem", fontWeight: 700, color: B.text1 }}>Avg. Time per Document (Mins)</span>
                      <span style={{ fontSize: "0.85rem", fontWeight: 800, color: B.orange }}>{roiMins} mins</span>
                    </div>
                    <input type="range" min="1" max="30" step="1" value={roiMins} onChange={(e) => setRoiMins(Number(e.target.value))} />
                  </div>

                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                      <span style={{ fontSize: "0.85rem", fontWeight: 700, color: B.text1 }}>Avg. Hourly Cost per Employee</span>
                      <span style={{ fontSize: "0.85rem", fontWeight: 800, color: B.orange }}>${roiCost}/hr</span>
                    </div>
                    <input type="range" min="10" max="100" step="1" value={roiCost} onChange={(e) => setRoiCost(Number(e.target.value))} />
                  </div>
                </div>
              </div>

              <div className="col-lg-6 offset-lg-1" data-aos="fade-left">
                <div style={{ background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: "16px", padding: "40px", position: "relative", overflow: "hidden", boxShadow: "0 20px 40px rgba(0,0,0,0.05)" }}>
                  <div style={{ position: "absolute", top: "-50px", right: "-50px", width: "150px", height: "150px", background: B.green, borderRadius: "50%", filter: "blur(80px)", opacity: 0.15 }} />

                  <h3 style={{ color: B.navy, fontSize: "1.2rem", fontWeight: 800, marginBottom: "30px", textAlign: "center" }}>Your Estimated Annual Impact</h3>

                  <div style={{ background: "white", border: "1px solid rgba(0,0,0,0.05)", borderRadius: "12px", padding: "25px", marginBottom: "20px", textAlign: "center", boxShadow: "0 4px 15px rgba(0,0,0,0.02)" }}>
                    <div style={{ fontSize: "0.85rem", color: "#64748B", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "5px" }}>Total Money Saved</div>
                    <div style={{ fontSize: "clamp(2.5rem, 4vw, 3.5rem)", fontWeight: 900, color: B.green, lineHeight: 1 }}>${roiSavedMoney.toLocaleString()}</div>
                  </div>

                  <div className="resp-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                    <div style={{ background: "white", border: "1px solid rgba(0,0,0,0.05)", borderRadius: "12px", padding: "20px", textAlign: "center", boxShadow: "0 4px 15px rgba(0,0,0,0.02)" }}>
                      <div style={{ fontSize: "0.75rem", color: "#64748B", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "5px" }}>Hours Reclaimed</div>
                      <div style={{ fontSize: "1.8rem", fontWeight: 900, color: B.navy, lineHeight: 1 }}>{roiHrsSaved.toLocaleString()}</div>
                    </div>
                    <div style={{ background: "white", border: "1px solid rgba(0,0,0,0.05)", borderRadius: "12px", padding: "20px", textAlign: "center", boxShadow: "0 4px 15px rgba(0,0,0,0.02)" }}>
                      <div style={{ fontSize: "0.75rem", color: "#64748B", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "5px" }}>Est. ROI</div>
                      <div style={{ fontSize: "1.8rem", fontWeight: 900, color: B.navy, lineHeight: 1 }}>{roiPercent}%</div>
                    </div>
                  </div>

                  <div style={{ marginTop: "30px", textAlign: "center" }}>
                    <a href="#contact-form" className="etl-primary" style={{ display: "inline-block", background: B.orange, color: "white", padding: "14px 30px", borderRadius: "8px", fontWeight: 700, textDecoration: "none", width: "100%" }}>
                      Book Demo to Verify Your ROI
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â• IMPACT NUMBERS â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
        <section ref={counterRef} style={{ background: "white", padding: "72px 0" }}>
          <div className="container">
            <div className="resp-grid-4 impact-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "0", background: "white", border: `1px solid ${B.border}`, borderRadius: "8px", overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.03)" }}>
              {[
                { v: counts.docs.toLocaleString() + "+", l: "Documents Processed", s: "Across all deployments", icon: "bi-file-earmark-check-fill", c: B.orange },
                { v: counts.acc + "%", l: "Extraction Accuracy", s: "Validated post-extraction", icon: "bi-bullseye", c: "#10B981" },
                { v: counts.saved + "%", l: "Time Savings", s: "vs. manual baseline", icon: "bi-clock-history", c: "#6366F1" },
                { v: counts.clients + "+", l: "Enterprise Clients", s: "Across 14 industries", icon: "bi-building-fill", c: "#F59E0B" },
              ].map((item, i) => (
                <div key={i} style={{ padding: "36px 24px", textAlign: "center", borderRight: i < 3 ? `1px solid ${B.border}` : "none" }}>
                  <i className={`bi ${item.icon}`} style={{ color: item.c, fontSize: "1.5rem", marginBottom: "12px", display: "block", opacity: 0.8 }} />
                  <div style={{ fontSize: "2.4rem", fontWeight: 900, color: B.navy, lineHeight: 1 }}>{item.v}</div>
                  <div style={{ fontSize: "0.85rem", fontWeight: 700, color: B.text2, marginTop: "8px" }}>{item.l}</div>
                  <div style={{ fontSize: "0.7rem", color: "#64748B", marginTop: "4px" }}>{item.s}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â• TESTIMONIAL CAROUSEL (NEW) â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
        <section style={{ background: "white", padding: "90px 0" }}>
          <div className="container">
            <div className="text-center mb-5" data-aos="fade-up">
              <h2 style={{ fontSize: "clamp(1.8rem,3vw,2.5rem)", fontWeight: 900, color: B.text1, marginBottom: "16px" }}>Don't Just Take Our Word For It</h2>
              <p style={{ fontSize: "1.05rem", color: B.text2, maxWidth: "600px", margin: "0 auto" }}>See how industry leaders are transforming their data operations and saving thousands of hours with Flyhii AI.</p>
            </div>

            <div className="row g-4 justify-content-center">
              {[
                { q: "We used to have 12 people doing nothing but reading medical claims all day. Flyhii's AI cut that down to 2 people managing exceptions. The ROI was realized in month two.", n: "Sarah Jenkins", t: "VP of Operations, HealthSync", i: "https://randomuser.me/api/portraits/women/44.jpg", star: 5 },
                { q: "The accuracy is what blew us away. We tried other OCR tools, but they couldn't handle our varied vendor invoice formats. DataScan gets it right 99% of the time without templates.", n: "David Chen", t: "CFO, Global Logistics", i: "https://randomuser.me/api/portraits/men/32.jpg", star: 5 },
                { q: "Integrating this API into our CRM took less than a week. Now, when a client uploads a contract, all the key clauses and dates are instantly parsed and saved. Magic.", n: "Elena Rodriguez", t: "CTO, LegalTech Solutions", i: "https://randomuser.me/api/portraits/women/68.jpg", star: 5 }
              ].map((test, i) => (
                <div key={i} className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={i * 100}>
                  <div style={{
                    background: "white", borderRadius: "16px", padding: "35px", border: `1px solid ${B.border}`, height: "100%", display: "flex", flexDirection: "column",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.04)", position: "relative", overflow: "hidden"
                  }}>
                    {/* Top orange accent removed */}
                    {/* Background Quote Icon */}
                    <i className="bi bi-quote" style={{ position: "absolute", top: "10px", right: "20px", fontSize: "6rem", color: "rgba(0,0,0,0.03)", lineHeight: 1, zIndex: 0 }} />

                    <div style={{ display: "flex", gap: "4px", color: "#F59E0B", marginBottom: "20px", position: "relative", zIndex: 1 }}>
                      {[...Array(test.star)].map((_, idx) => <i key={idx} className="bi bi-star-fill" style={{ fontSize: "0.9rem" }} />)}
                    </div>

                    <p style={{ fontSize: "0.95rem", color: B.text2, lineHeight: 1.7, flex: 1, fontStyle: "italic", position: "relative", zIndex: 1 }}>"{test.q}"</p>

                    <div style={{ display: "flex", alignItems: "center", gap: "15px", marginTop: "12px", paddingTop: "12px", borderTop: `1px dashed ${B.border}`, position: "relative", zIndex: 1 }}>
                      <div style={{ position: "relative", padding: "2px", background: `linear-gradient(135deg, ${B.orange}, ${B.orangeL})`, borderRadius: "50%" }}>
                        <img src={test.i} alt={test.n} style={{ width: "50px", height: "50px", borderRadius: "50%", objectFit: "cover", border: "2px solid white" }} />
                      </div>
                      <div>
                        <div style={{ fontWeight: 800, color: B.navy, fontSize: "1rem", marginBottom: "2px" }}>{test.n}</div>
                        <div style={{ fontSize: "0.75rem", color: B.text3, fontWeight: 600 }}>{test.t}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â• LEAD FORM â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
        <section id="contact-form" style={{ background: "white", padding: "80px 0" }}>
          <div className="container">
            <div className="text-center mb-5" data-aos="fade-up">
              <h2 style={{ fontSize: "clamp(1.8rem,3vw,2.5rem)", fontWeight: 900, color: B.text1, marginBottom: "16px" }}>Contact Us For More</h2>
              <p style={{ fontSize: "1.05rem", color: B.text2, maxWidth: "600px", margin: "0 auto" }}>Contact More for the ETL Pipeline Agent For Project Quotation</p>
            </div>
            <div className="row justify-content-center">
              <div className="col-lg-10">
                <div style={{ background: "white", border: `1px solid ${B.border}`, borderRadius: "12px", overflow: "hidden", boxShadow: "0 8px 32px rgba(0,0,0,0.06)" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr" }} className="etl-form-grid">
                    {/* Form */}
                    <div style={{ padding: "24px 28px", borderRight: `1px solid ${B.border}` }}>
                      {!submitted ? (
                        <>
                          <div style={{ marginBottom: "20px" }}>
                            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: `rgba(254,122,39,0.08)`, border: `1px solid rgba(254,122,39,0.2)`, borderRadius: "5px", padding: "4px 12px", marginBottom: "14px" }}>
                              <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: B.orange, animation: "blink 1.5s step-end infinite" }} />
                              <span style={{ fontSize: "0.72rem", fontWeight: 700, color: B.orange, textTransform: "uppercase", letterSpacing: "0.1em" }}>Free 14-Day Trial · No Credit Card</span>
                            </div>
                            <h2 style={{ fontSize: "1.6rem", fontWeight: 900, color: B.text1, lineHeight: 1.2, marginBottom: "8px" }}>Request a Personalised Demo</h2>
                            <p style={{ color: B.text2, fontSize: "0.88rem", lineHeight: 1.65, margin: 0 }}>We'll configure a sandbox with your actual document types at no cost.</p>
                            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "10px", color: "#EF4444", fontSize: "0.75rem", fontWeight: 600 }}>
                              <i className="bi bi-fire" /> 14 enterprise teams signed up this week
                            </div>
                          </div>
                          <form onSubmit={handleDemoSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                            <div className="resp-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                              {[{ k: "name", l: "Full Name", p: "Enter your name" }, { k: "company", l: "Organisation", p: "Enter your organisation" }].map(f => (
                                <div key={f.k}>
                                  <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 700, color: B.text2, marginBottom: "4px" }}>{f.l} *</label>
                                  <input required placeholder={f.p} value={form[f.k]} onChange={e => setForm(p => ({ ...p, [f.k]: e.target.value }))} style={{ width: "100%", border: `1px solid ${B.border}`, borderRadius: "8px", padding: "10px 12px", fontSize: "0.9rem", color: B.text1, outline: "none", boxSizing: "border-box", background: "white", transition: "all 0.2s", boxShadow: "inset 0 2px 4px rgba(0,0,0,0.01)" }} />
                                </div>
                              ))}
                            </div>
                            <div className="resp-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                              <div>
                                <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 700, color: B.text2, marginBottom: "4px" }}>Work Email *</label>
                                <input required type="email" placeholder="Enter your email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} style={{ width: "100%", border: `1px solid ${B.border}`, borderRadius: "8px", padding: "10px 12px", fontSize: "0.9rem", color: B.text1, outline: "none", boxSizing: "border-box", background: "white", transition: "all 0.2s", boxShadow: "inset 0 2px 4px rgba(0,0,0,0.01)" }} />
                              </div>
                              <div>
                                <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 700, color: B.text2, marginBottom: "4px" }}>Phone Number</label>
                                <input type="tel" placeholder="Enter your phone number" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} style={{ width: "100%", border: `1px solid ${B.border}`, borderRadius: "8px", padding: "10px 12px", fontSize: "0.9rem", color: B.text1, outline: "none", boxSizing: "border-box", background: "white", transition: "all 0.2s", boxShadow: "inset 0 2px 4px rgba(0,0,0,0.01)" }} />
                              </div>
                            </div>
                            <div className="resp-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                              {[
                                { k: "industry", l: "Industry", opts: ["Healthcare / Hospitals", "Banking & Finance", "Insurance", "Legal & Compliance", "Manufacturing", "Government", "Other"] },
                                { k: "docType", l: "Primary Document Type", opts: ["Invoices & Receipts", "Medical Records", "Insurance Claims", "Contracts / CRs", "Bank Statements", "Compliance Reports", "Other"] },
                              ].map(f => (
                                <div key={f.k}>
                                  <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 700, color: B.text2, marginBottom: "4px" }}>{f.l} *</label>
                                  <select required value={form[f.k]} onChange={e => setForm(p => ({ ...p, [f.k]: e.target.value }))} style={{ width: "100%", border: `1px solid ${B.border}`, borderRadius: "8px", padding: "10px 12px", fontSize: "0.9rem", color: form[f.k] ? B.text1 : B.text3, outline: "none", boxSizing: "border-box", background: "white", cursor: "pointer", transition: "all 0.2s", boxShadow: "inset 0 2px 4px rgba(0,0,0,0.01)" }}>
                                    <option value="">Select...</option>
                                    {f.opts.map(o => <option key={o} value={o}>{o}</option>)}
                                  </select>
                                </div>
                              ))}
                            </div>
                            <div>
                              <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 700, color: B.text2, marginBottom: "4px" }}>Monthly Document Volume</label>
                              <select value={form.volume} onChange={e => setForm(p => ({ ...p, volume: e.target.value }))} style={{ width: "100%", border: `1px solid ${B.border}`, borderRadius: "8px", padding: "10px 12px", fontSize: "0.9rem", color: form.volume ? B.text1 : B.text3, outline: "none", boxSizing: "border-box", background: "white", cursor: "pointer", transition: "all 0.2s", boxShadow: "inset 0 2px 4px rgba(0,0,0,0.01)" }}>
                                <option value="">Select range...</option>
                                {["< 500", "500 – 5,000", "5,000 – 25,000", "25,000 – 1,00,000", "> 1,00,000"].map(o => <option key={o} value={o}>{o}</option>)}
                              </select>
                            </div>
                            <button type="submit" disabled={isSubmitting} className="etl-primary pulse-btn" style={{ background: B.orange, color: "white", border: "none", borderRadius: "8px", padding: "14px", fontSize: "0.95rem", fontWeight: 800, cursor: isSubmitting ? "not-allowed" : "pointer", opacity: isSubmitting ? 0.7 : 1, display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", boxShadow: `0 8px 20px rgba(254,122,39,0.3)`, marginTop: "10px" }}>
                              {isSubmitting ? "Sending Request..." : <><i className="bi bi-rocket-takeoff-fill" />Request Enterprise Demo</>}
                            </button>
                            <p style={{ color: B.text3, fontSize: "0.72rem", textAlign: "center", margin: 0 }}>No credit card · Response within 4 hours · NDA on request</p>
                          </form>
                        </>
                      ) : (
                        <div style={{ textAlign: "center", padding: "40px 0", animation: "fadeUp 0.5s ease" }}>
                          <div style={{ width: "60px", height: "60px", borderRadius: "50%", background: B.greenBg, border: `2px solid ${B.green}`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontSize: "1.5rem", color: B.green }}>
                            <i className="bi bi-check-lg" />
                          </div>
                          <h3 style={{ fontSize: "1.3rem", fontWeight: 900, color: B.text1, marginBottom: "8px" }}>Request Received! ðŸŽ‰</h3>
                          <p style={{ color: B.text2, lineHeight: 1.7, maxWidth: "300px", margin: "0 auto 20px", fontSize: "0.88rem" }}>
                            Our team will contact <strong>{form.email}</strong> within 4 business hours.
                          </p>
                          {[
                            "Sandbox configured for your document types",
                            "1-hour guided demo with solutions engineer",
                            "Custom ROI analysis at no charge",
                          ].map(item => (
                            <div key={item} style={{ display: "flex", gap: "8px", alignItems: "flex-start", fontSize: "0.8rem", color: B.text2, textAlign: "left", marginBottom: "8px" }}>
                              <i className="bi bi-check-circle-fill" style={{ color: B.green, flexShrink: 0, marginTop: "2px" }} />{item}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    {/* Right info panel */}
                    <div style={{ padding: "24px 28px", background: B.bg, position: "relative", overflow: "hidden" }}>
                      {/* Decorative bg element */}
                      <div style={{ position: "absolute", top: "-50px", right: "-50px", width: "150px", height: "150px", background: B.orange, borderRadius: "50%", filter: "blur(80px)", opacity: 0.1 }} />

                      <div style={{ fontSize: "0.72rem", fontWeight: 700, color: B.text3, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "20px" }}>What Happens Next</div>

                      {/* Timeline Style */}
                      <div style={{ position: "relative", borderLeft: `2px solid ${B.border}`, marginLeft: "15px", paddingLeft: "25px", display: "flex", flexDirection: "column", gap: "16px", marginBottom: "24px" }}>
                        {[
                          { icon: "1", title: "Discovery Call", desc: "30-min call to map your document workflows." },
                          { icon: "2", title: "Sandbox Setup", desc: "We configure a demo using your exact document types." },
                          { icon: "3", title: "Live Demo & ROI", desc: "Walkthrough of extraction and custom ROI report." }
                        ].map((item, i) => (
                          <div key={i} style={{ position: "relative" }}>
                            <div style={{ position: "absolute", left: "-40px", top: "0", width: "28px", height: "28px", borderRadius: "50%", background: "white", border: `2px solid ${B.orange}`, color: B.orange, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.75rem", fontWeight: 800 }}>
                              {item.icon}
                            </div>
                            <div style={{ fontSize: "0.9rem", fontWeight: 700, color: B.text1, marginBottom: "3px" }}>{item.title}</div>
                            <div style={{ fontSize: "0.8rem", color: B.text2, lineHeight: 1.6 }}>{item.desc}</div>
                          </div>
                        ))}
                      </div>

                      <div style={{ background: "white", border: `1px solid ${B.border}`, borderRadius: "8px", padding: "16px", marginBottom: "16px", boxShadow: "0 2px 10px rgba(0,0,0,0.02)" }}>
                        <div style={{ fontSize: "0.8rem", color: B.text1, fontWeight: 700, marginBottom: "6px" }}>Want to skip the line?</div>
                        <p style={{ fontSize: "0.75rem", color: B.text2, marginBottom: "12px", lineHeight: 1.5 }}>Book a meeting directly on our calendar to get started immediately.</p>
                        <a href="#" onClick={showCalendar} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", background: B.navy, color: "white", padding: "10px", borderRadius: "6px", textDecoration: "none", fontWeight: 700, fontSize: "0.8rem", transition: "all 0.2s" }}>
                          <i className="bi bi-calendar-event" /> Choose a Time
                        </a>
                      </div>

                      <div style={{ borderTop: `1px solid ${B.border}`, paddingTop: "20px" }}>
                        <div style={{ fontSize: "0.7rem", fontWeight: 700, color: B.text3, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "12px" }}>Security Assurance</div>
                        {["Isolated sandbox — your data never shared", "NDA available before any documents are shared", "Enterprise Security Compliant infrastructure"].map(item => (
                          <div key={item} style={{ display: "flex", gap: "8px", alignItems: "flex-start", fontSize: "0.75rem", color: B.text2, marginBottom: "7px" }}>
                            <i className="bi bi-shield-fill-check" style={{ color: "#10B981", flexShrink: 0, marginTop: "2px" }} />{item}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â• FULL WIDTH CTA STRIP (NEW) â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
        <section style={{ background: `linear-gradient(90deg, ${B.orange} 0%, ${B.orangeD} 100%)`, padding: "60px 0", textAlign: "center" }}>
          <div className="container">
            <h2 style={{ color: "white", fontSize: "clamp(1.8rem,3vw,2.5rem)", fontWeight: 900, marginBottom: "15px" }}>Ready to Eliminate Manual Data Entry?</h2>
            <p style={{ color: "rgba(255,255,255,0.9)", fontSize: "1.1rem", maxWidth: "600px", margin: "0 auto 30px" }}>Join industry leaders who have automated their document processing with Flyhii DataScan.</p>
            <div style={{ display: "flex", justifyContent: "center", gap: "15px", flexWrap: "wrap" }}>
              <a href="#contact-form" style={{ background: "white", color: B.orange, padding: "14px 32px", borderRadius: "8px", fontWeight: 800, textDecoration: "none", fontSize: "1rem", display: "flex", alignItems: "center", gap: "8px", boxShadow: "0 10px 20px rgba(0,0,0,0.15)" }}>
                Start Your Free Trial
              </a>
              <a href="https://wa.me/916309620343" target="_blank" rel="noopener noreferrer" style={{ background: "transparent", color: "white", border: "2px solid white", padding: "14px 32px", borderRadius: "8px", fontWeight: 700, textDecoration: "none", fontSize: "1rem", display: "flex", alignItems: "center", gap: "8px" }}>
                <i className="bi bi-whatsapp" /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </section>

      </main>
      <style>{`
        @media (max-width:991px) {
          .etl-form-grid { grid-template-columns:1fr !important; }
        }
      `}</style>
    
      <KickOffSection title="Kick off your project in 2-4 weeks." />
</>
  );
}
