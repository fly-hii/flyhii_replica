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
  Hired: { bg: B.greenBg, c: B.green },
  Shortlisted: { bg: B.greenBg, c: B.green },
  Active: { bg: B.greenBg, c: B.green },
  Interviewing: { bg: B.amberBg, c: B.amber },
  Screening: { bg: B.amberBg, c: B.amber },
  "On Hold": { bg: B.redBg, c: B.red },
  Rejected: { bg: B.redBg, c: B.red },
  Closed: { bg: "#F1F5F9", c: "#64748B" },
  Manual: { bg: B.blueBg, c: B.blue },
  Auto: { bg: B.blueBg, c: B.blue },
};

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   ROLE / PIPELINE DATA
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const INDUSTRIES = {
  tech: {
    label: "Tech & Engineering", icon: "bi-code-slash",
    document: {
      type: "tech",
      companyName: "Nexus Enterprises Pvt. Ltd.",
      companyAddr: "Level 12, Prestige Tower, MG Road, Bangalore – 560 001",
      companyGST: "Hiring Manager: Vikram Patel",
      companyPhone: "+91 80 4120 9900",
      billTo: "Ananya Krishnan",
      billToAddr: "402, Orchid Residency, Whitefield, Bangalore – 560 066",
      sampleOrgRef: "Applied via: LinkedIn",
      invoiceNo: "REQ-2025-SDE-0847",
      invoiceDate: "28 July 2025",
      dueDate: "Target Close: 27 Aug 2025",
      poNo: "JD-BE-Senior-04",
      paymentTerms: "Full-Time · Remote OK",
      lineItems: [
        { desc: "Resume & Profile Screening", hsn: "L1", qty: 1, rate: 0, amt: 0, custom: "Passed" },
        { desc: "Technical Assessment (System Design)", hsn: "L2", qty: 1, rate: 0, amt: 0, custom: "8.4/10" },
        { desc: "Panel Interview Scheduled", hsn: "L3", qty: 1, rate: 0, amt: 0, custom: "Aug 5, 3PM" },
      ],
      subtotal: 0,
      taxRate: 0,
      tax: 0,
      total: 0,
      bankName: "Referral Source",
      accountNo: "LinkedIn Outreach",
      ifsc: "SRC-LI-004",
      fields: [
        { label: "Candidate Name", value: "Ananya Krishnan" },
        { label: "Requisition No.", value: "REQ-2025-SDE-0847" },
        { label: "Applied Date", value: "28 Jul 2025" },
        { label: "Target Close", value: "27 Aug 2025" },
        { label: "Role", value: "Senior Backend Engineer" },
        { label: "Sourced Via", value: "LinkedIn Outreach" },
        { label: "Resume Match Score", value: "94%" },
        { label: "Skill Assessment", value: "8.4 / 10" },
        { label: "Recommended Action", value: "Advance to Panel" },
      ],
    },
    tableHeaders: ["Req No.", "Candidate", "Applied", "Sourced Via", "Match Score", "Assessment", "Stage", "Status"],
    tableRows: [
      ["REQ-SDE-0847", "Ananya Krishnan", "28 Jul 2025", "LinkedIn", "94%", "8.4/10", "Panel Interview", "Interviewing"],
      ["REQ-SDE-0841", "Rohan Malhotra", "22 Jul 2025", "Referral", "88%", "7.9/10", "Offer Sent", "Shortlisted"],
      ["REQ-SDE-0835", "Divya Iyer", "18 Jul 2025", "Naukri", "91%", "8.9/10", "Hired", "Hired"],
      ["REQ-SDE-0829", "Karan Bhatt", "10 Jul 2025", "Indeed", "72%", "6.1/10", "Rejected", "Rejected"],
      ["REQ-SDE-0820", "Sneha Rao", "05 Jul 2025", "LinkedIn", "85%", "8.0/10", "Hired", "Hired"],
      ["REQ-SDE-0812", "Aditya Verma", "01 Jul 2025", "Referral", "96%", "9.2/10", "Hired", "Hired"],
      ["REQ-SDE-0805", "Meghana Reddy", "28 Jun 2025", "LinkedIn", "80%", "7.5/10", "Hired", "Hired"],
      ["REQ-SDE-0799", "Farhan Sheikh", "20 Jun 2025", "Naukri", "65%", "5.8/10", "Rejected", "Rejected"],
      ["REQ-SDE-0782", "Priya Nambiar", "15 Jun 2025", "LinkedIn", "89%", "8.6/10", "Hired", "Hired"],
      ["REQ-SDE-0770", "Vikas Chauhan", "10 Jun 2025", "Referral", "93%", "9.0/10", "Hired", "Hired"],
    ],
    chartBars: [62, 78, 55, 90, 47, 85, 70, 95, 60, 82, 74, 99],
    chartTitle: "Monthly Candidates Sourced",
  },
  healthcare: {
    label: "Healthcare Staffing", icon: "bi-heart-pulse",
    document: {
      type: "healthcare",
      companyName: "Apollo Hospitals",
      companyAddr: "21, Greams Lane, Off Greams Road, Chennai – 600 006",
      companyGST: "Hiring Manager: Dr. Priya Anand",
      companyPhone: "+91 44 2829 0200",
      billTo: "Ramesh Kumar Sharma",
      billToAddr: "14/B, Saket Colony, Anna Nagar, Chennai – 600 040",
      sampleOrgRef: "Applied via: Naukri",
      invoiceNo: "REQ-20250728-RN-4892",
      invoiceDate: "28 July 2025",
      dueDate: "Target Close: 15 Aug 2025",
      poNo: "JD-ICU-Nurse-14",
      paymentTerms: "Full-Time · On-site",
      lineItems: [
        { desc: "Credential & License Verification", hsn: "L1", qty: 1, rate: 0, amt: 0, custom: "Verified" },
        { desc: "Clinical Skills Assessment", hsn: "L2", qty: 1, rate: 0, amt: 0, custom: "9.1/10" },
        { desc: "HR + Department Interview", hsn: "L3", qty: 1, rate: 0, amt: 0, custom: "Aug 2, 11AM" },
      ],
      subtotal: 0, taxRate: 0, tax: 0, total: 0,
      bankName: "Referral Source",
      accountNo: "Nursing College Tie-up",
      ifsc: "SRC-NC-004",
      fields: [
        { label: "Candidate Name", value: "Ramesh Kumar Sharma" },
        { label: "Requisition No.", value: "REQ-20250728-RN-4892" },
        { label: "Role Applied", value: "ICU Staff Nurse" },
        { label: "Applied Date", value: "21 Jul 2025" },
        { label: "Interview Date", value: "02 Aug 2025" },
        { label: "Ward Preference", value: "Cardiology ICU" },
        { label: "Reviewing Manager", value: "Dr. Priya Anand, MD" },
        { label: "License Status", value: "Verified" },
        { label: "Recommended Action", value: "Schedule Final Round" },
      ],
    },
    tableHeaders: ["Req No.", "Candidate", "Role", "Applied", "Interview Date", "Reviewer", "Assessment", "Status"],
    tableRows: [
      ["REQ-RN-4892", "Ramesh Sharma", "ICU Nurse", "21 Jul 2025", "02 Aug 2025", "Dr. P. Anand", "9.1/10", "Interviewing"],
      ["REQ-RN-4891", "Sunita Verma", "Ward Nurse", "20 Jul 2025", "25 Jul 2025", "Dr. K. Raju", "7.8/10", "Screening"],
      ["REQ-RN-4888", "Arjun Mehta", "Lab Technician", "19 Jul 2025", "23 Jul 2025", "Dr. R. Singh", "8.5/10", "Hired"],
      ["REQ-RN-4880", "Kavita Desai", "Radiologist", "15 Jul 2025", "28 Jul 2025", "Dr. M. Gupta", "9.4/10", "Hired"],
      ["REQ-RN-4872", "Ravi Kumar", "ER Nurse", "10 Jul 2025", "14 Jul 2025", "Dr. S. Nair", "8.0/10", "Hired"],
      ["REQ-RN-4865", "Pooja Joshi", "Pharmacist", "05 Jul 2025", "10 Jul 2025", "Dr. K. Raju", "6.2/10", "Rejected"],
      ["REQ-RN-4859", "Anil Kapoor", "Surgeon (Assoc.)", "01 Jul 2025", "04 Jul 2025", "Dr. P. Anand", "9.0/10", "Hired"],
      ["REQ-RN-4850", "Meera Reddy", "Physiotherapist", "28 Jun 2025", "02 Jul 2025", "Dr. R. Singh", "7.4/10", "Screening"],
      ["REQ-RN-4841", "Sanjay Dutt", "Anesthetist", "20 Jun 2025", "25 Jun 2025", "Dr. M. Gupta", "8.9/10", "Hired"],
      ["REQ-RN-4835", "Anita Patel", "ICU Nurse", "15 Jun 2025", "22 Jun 2025", "Dr. S. Nair", "8.7/10", "Hired"],
    ],
    chartBars: [45, 60, 52, 78, 65, 88, 72, 90, 55, 70, 68, 82],
    chartTitle: "Monthly Candidates Screened",
  },
  sales: {
    label: "Sales & GTM", icon: "bi-graph-up-arrow",
    document: {
      type: "sales",
      companyName: "Star Growth Partners Pvt. Ltd.",
      companyAddr: "No.1, New Tank Street, Valluvar Kottam High Road, Chennai – 600 034",
      companyGST: "Hiring Manager: Rajiv Menon",
      companyPhone: "+91 44 6900 6900",
      billTo: "Priya Suresh Nair",
      billToAddr: "301, Silver Arch Apartments, Powai, Mumbai – 400 076",
      sampleOrgRef: "Applied via: Referral",
      invoiceNo: "REQ-2025-AE-77421",
      invoiceDate: "29 July 2025",
      dueDate: "Target Close: 20 Aug 2025",
      poNo: "JD-AE-Enterprise-09",
      paymentTerms: "Full-Time · Hybrid",
      lineItems: [
        { desc: "Cold Outreach & Profile Match", hsn: "L1", qty: 1, rate: 0, amt: 0, custom: "Matched" },
        { desc: "Sales Roleplay Assessment", hsn: "L2", qty: 1, rate: 0, amt: 0, custom: "8.8/10" },
        { desc: "Founder Round Scheduled", hsn: "L3", qty: 1, rate: 0, amt: 0, custom: "Aug 3, 4PM" },
      ],
      subtotal: 0, taxRate: 0, tax: 0, total: 0,
      bankName: "Referral Source",
      accountNo: "Employee Referral Program",
      ifsc: "SRC-REF-004",
      fields: [
        { label: "Candidate Name", value: "Priya Suresh Nair" },
        { label: "Requisition No.", value: "REQ-2025-AE-77421" },
        { label: "Role Applied", value: "Enterprise Account Executive" },
        { label: "Sourced Via", value: "Employee Referral" },
        { label: "Hiring Manager", value: "Rajiv Menon, VP Sales" },
        { label: "Roleplay Score", value: "8.8 / 10" },
        { label: "Quota Attainment (Prev.)", value: "128%" },
        { label: "Next Round", value: "Founder Interview" },
        { label: "Interview Date", value: "03 Aug 2025" },
      ],
    },
    tableHeaders: ["Req No.", "Candidate", "Role", "Sourced Via", "Roleplay Score", "Quota (Prev)", "Next Round", "Status"],
    tableRows: [
      ["REQ-AE-77421", "Priya Nair", "Enterprise AE", "Referral", "8.8/10", "128%", "Founder Rd.", "Interviewing"],
      ["REQ-AE-77398", "Sandeep Joshi", "SDR Lead", "LinkedIn", "7.5/10", "104%", "Manager Rd.", "Screening"],
      ["REQ-AE-77356", "Asha Pillai", "Sales Director", "Executive Search", "9.4/10", "145%", "Hired", "Hired"],
      ["REQ-AE-77310", "Rohit Shetty", "SMB AE", "Indeed", "6.0/10", "88%", "Rejected", "Rejected"],
      ["REQ-AE-77290", "Vikram Singh", "Channel Partner Mgr", "Referral", "8.9/10", "132%", "Hired", "Hired"],
      ["REQ-AE-77245", "Deepa Patel", "SDR", "Naukri", "7.0/10", "95%", "Manager Rd.", "Screening"],
      ["REQ-AE-77212", "Rahul Verma", "Regional Sales Mgr", "LinkedIn", "8.6/10", "121%", "Hired", "Hired"],
      ["REQ-AE-77180", "Sneha Rao", "Customer Success Lead", "Referral", "8.2/10", "N/A", "Hired", "Hired"],
      ["REQ-AE-77145", "Karan Bajaj", "Enterprise AE", "LinkedIn", "6.4/10", "76%", "Rejected", "Rejected"],
      ["REQ-AE-77110", "Meghna Das", "VP Sales", "Executive Search", "9.6/10", "156%", "Hired", "Hired"],
    ],
    chartBars: [33, 48, 42, 55, 60, 75, 58, 88, 45, 62, 70, 80],
    chartTitle: "Monthly Candidates Interviewed",
  },
  campus: {
    label: "Campus & Bulk Hiring", icon: "bi-mortarboard",
    document: {
      type: "campus",
      companyName: "AntiGravity Technologies Pvt. Ltd.",
      companyAddr: "WeWork Galaxy, 43 Residency Road, Bangalore – 560 025",
      companyGST: "Hiring Manager: Neha Kapoor",
      companyPhone: "+91 80 4120 9900",
      billTo: "Nexus University Placement Cell",
      billToAddr: "Level 12, Prestige Tower, MG Road, Bangalore – 560 001",
      sampleOrgRef: "Batch: 2025 Graduating Class",
      invoiceNo: "REQ-2025-CAMP-00342",
      invoiceDate: "01 August 2025",
      dueDate: "Target Close: 31 Aug 2025",
      poNo: "JD-GradTrainee-2025",
      paymentTerms: "Full-Time · Bulk Cohort",
      lineItems: [
        { desc: "Bulk Resume Screening (Cohort)", hsn: "L1", qty: 200, rate: 0, amt: 0, custom: "180 Shortlisted" },
        { desc: "Aptitude & Coding Test", hsn: "L2", qty: 200, rate: 0, amt: 0, custom: "Avg 7.6/10" },
        { desc: "Group Discussion + HR Rounds", hsn: "L3", qty: 2, rate: 0, amt: 0, custom: "Scheduled" },
      ],
      subtotal: 0, taxRate: 0, tax: 0, total: 0,
      bankName: "Campus Source",
      accountNo: "University Tie-up Program",
      ifsc: "SRC-CAMP-004",
      fields: [
        { label: "Cohort", value: "Nexus University 2025" },
        { label: "Requisition No.", value: "REQ-2025-CAMP-00342" },
        { label: "Applications Received", value: "412" },
        { label: "Shortlisted (Round 1)", value: "180" },
        { label: "Avg. Test Score", value: "7.6 / 10" },
        { label: "Roles Open", value: "24 Graduate Trainee Seats" },
        { label: "GD/HR Round Date", value: "10-12 Aug 2025" },
        { label: "Expected Offers", value: "24" },
        { label: "Recruiter", value: "Neha Kapoor, TA Lead" },
      ],
    },
    tableHeaders: ["Req No.", "Candidate", "College", "Test Score", "GD Round", "HR Round", "Offer Status", "Status"],
    tableRows: [
      ["CAMP-00342", "Nexus Enterprises", "â‚¹28,00,000", "24 Months", "01 Aug 2025", "31 Jul 2027", "Auto", "Active"],
      ["CAMP-00338", "Aarav Shah", "IIT Bombay", "8.9/10", "Passed", "Passed", "Offer Sent", "Shortlisted"],
      ["CAMP-00321", "Ishita Rao", "BITS Pilani", "9.2/10", "Passed", "Passed", "Hired", "Hired"],
      ["CAMP-00298", "Yash Malhotra", "NIT Trichy", "6.5/10", "Failed", "—", "Rejected", "Rejected"],
      ["CAMP-00275", "Tanvi Deshmukh", "VIT Vellore", "8.1/10", "Passed", "Passed", "Hired", "Hired"],
      ["CAMP-00250", "Rohan Kulkarni", "IIT Bombay", "7.0/10", "Passed", "Pending", "In Process", "Screening"],
      ["CAMP-00234", "Simran Kaur", "BITS Pilani", "9.5/10", "Passed", "Passed", "Hired", "Hired"],
      ["CAMP-00210", "Devansh Rao", "NIT Trichy", "5.8/10", "Failed", "—", "Rejected", "Rejected"],
      ["CAMP-00188", "Ananya Bose", "VIT Vellore", "8.4/10", "Passed", "Passed", "Hired", "Hired"],
      ["CAMP-00165", "Kabir Anand", "IIT Bombay", "9.0/10", "Passed", "Passed", "Hired", "Hired"],
    ],
    chartBars: [8, 12, 9, 15, 11, 18, 14, 22, 10, 16, 19, 25],
    chartTitle: "Candidates Hired (Per Month)",
  },
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   CANDIDATE PROFILE / APPLICATION CARD COMPONENT
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
function PaperDocument({ ind, scannedFields, isScanning }) {
  const doc = ind.document;
  const fmt = (n) => (n && n > 0 ? "â‚¹ " + n.toLocaleString("en-IN") + ".00" : "—");

  return (
    <div style={{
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
      {isScanning && (
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0, zIndex: 20, pointerEvents: "none",
          background: "linear-gradient(180deg,transparent 0%,rgba(16,185,129,0.05) 48%,rgba(16,185,129,0.3) 50%,rgba(16,185,129,0.05) 52%,transparent 100%)",
          animation: "paperScan 2s ease-in-out infinite"
        }} />
      )}

      <div style={{ padding: "20px 24px" }}>
        {/* â”€â”€ HEADER: Company + Candidate â”€â”€ */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "14px", paddingBottom: "14px", borderBottom: "2px solid #1a1a1a" }}>
          <div style={{ position: "relative" }}>
            <div style={{ fontSize: "16px", fontWeight: 700, color: "#1a1a1a", letterSpacing: "0.03em", textTransform: "uppercase" }}>{doc.companyName}</div>
            <div style={{ color: "#555", fontSize: "9.5px", marginTop: "4px", lineHeight: 1.5, maxWidth: "240px" }}>{doc.companyAddr}</div>
            <div style={{ color: "#555", fontSize: "9.5px", marginTop: "2px" }}>ðŸ“ž {doc.companyPhone} &nbsp;|&nbsp; {doc.companyGST}</div>
            {isScanning && scannedFields > 0 && <div className="scan-highlight" style={{ animationDelay: "0s" }} />}
          </div>
          <div style={{ textAlign: "right", position: "relative" }}>
            <div style={{ fontSize: "20px", fontWeight: 700, color: "#1a1a1a", letterSpacing: "0.1em", textTransform: "uppercase" }}>
              CANDIDATE PROFILE
            </div>
            <div style={{ marginTop: "8px", display: "grid", gridTemplateColumns: "auto auto", gap: "2px 14px", textAlign: "left" }}>
              {[
                { l: "Req No.", v: doc.invoiceNo },
                { l: "Applied:", v: doc.invoiceDate },
                { l: "Target:", v: doc.dueDate },
                { l: "Job ID:", v: doc.poNo },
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

        {/* â”€â”€ CANDIDATE + SOURCE â”€â”€ */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "14px" }}>
          <div style={{ position: "relative", border: "1px solid #ccc", borderRadius: "2px", padding: "8px 10px", background: scannedFields > 0 ? "#FFFBF5" : "#FAFAFA", transition: "background 0.4s" }}>
            <div style={{ fontSize: "8px", fontWeight: 700, color: "#888", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "4px" }}>Candidate</div>
            <div style={{ fontWeight: 700, fontSize: "10.5px" }}>{doc.billTo}</div>
            <div style={{ color: "#555", fontSize: "9px", marginTop: "3px", lineHeight: 1.5 }}>{doc.billToAddr}</div>
            <div style={{ color: "#666", fontSize: "9px", marginTop: "2px" }}>{doc.sampleOrgRef}</div>
            {isScanning && scannedFields > 2 && <div className="scan-highlight" style={{ animationDelay: "0.6s" }} />}
          </div>
          <div style={{ position: "relative", border: "1px solid #ccc", borderRadius: "2px", padding: "8px 10px", background: "#FAFAFA" }}>
            <div style={{ fontSize: "8px", fontWeight: 700, color: "#888", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "4px" }}>Sourcing & Terms</div>
            <div style={{ color: "#555", fontSize: "9px", lineHeight: 1.7 }}>
              <div><span style={{ fontWeight: 700 }}>Source:</span> {doc.bankName}</div>
              <div><span style={{ fontWeight: 700 }}>Channel:</span> {doc.accountNo}</div>
              <div><span style={{ fontWeight: 700 }}>Ref ID:</span> {doc.ifsc}</div>
              <div><span style={{ fontWeight: 700 }}>Terms:</span> {doc.paymentTerms}</div>
            </div>
            {isScanning && scannedFields > 3 && <div className="scan-highlight" style={{ animationDelay: "0.9s" }} />}
          </div>
        </div>

        {/* â”€â”€ PIPELINE STAGES TABLE â”€â”€ */}
        <div style={{ position: "relative" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "10px" }}>
            <thead>
              <tr style={{ background: "#1a1a1a", color: "white" }}>
                {["#", "Pipeline Stage", "Stage", "Count", "Result", "Outcome"].map(h => (
                  <th key={h} style={{ padding: "6px 8px", textAlign: h === "Outcome" || h === "Result" || h === "Count" ? "right" : "left", fontSize: "8.5px", fontWeight: 700, letterSpacing: "0.06em", fontFamily: "Arial,sans-serif", borderRight: "1px solid #333" }}>{h}</th>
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
                    <td style={{ padding: "5px 8px", textAlign: "right", fontSize: "9px", borderRight: "1px solid #ddd" }}>—</td>
                    <td style={{ padding: "5px 8px", textAlign: "right", fontSize: "10px", fontWeight: 700 }}>{r.custom}</td>
                  </tr>
                );
              })}
              <tr style={{ background: "#FFFEF9", borderBottom: "1px solid #e0d8c0" }}>
                <td colSpan={6} style={{ height: "18px" }} />
              </tr>
            </tbody>
          </table>
          {isScanning && scannedFields > 4 && <div className="scan-highlight" style={{ animationDelay: "1.2s" }} />}
        </div>

        {/* â”€â”€ SUMMARY BOX â”€â”€ */}
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "14px" }}>
          <div style={{ position: "relative" }}>
            <table style={{ width: "260px", borderCollapse: "collapse", fontSize: "9.5px" }}>
              <tbody>
                <tr style={{ borderBottom: "1px solid #e0d8c0" }}>
                  <td style={{ padding: "4px 8px", color: "#555" }}>Overall Match Score</td>
                  <td style={{ padding: "4px 8px", textAlign: "right", fontWeight: 600 }}>{doc.fields[6] ? doc.fields[6].value : "—"}</td>
                </tr>
                <tr style={{ background: "#1a1a1a", color: "white" }}>
                  <td style={{ padding: "6px 8px", fontWeight: 700, fontSize: "10px", letterSpacing: "0.05em" }}>RECOMMENDED ACTION</td>
                  <td style={{ padding: "6px 8px", textAlign: "right", fontWeight: 700, fontSize: "11px" }}>{doc.fields[8] ? doc.fields[8].value : "—"}</td>
                </tr>
              </tbody>
            </table>
            {isScanning && scannedFields > 5 && <div className="scan-highlight" style={{ animationDelay: "1.5s" }} />}
          </div>
        </div>

        {/* â”€â”€ FOOTER â”€â”€ */}
        <div style={{ borderTop: "1px solid #ccc", paddingTop: "8px", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ fontSize: "8.5px", color: "#888" }}>
            <div style={{ fontWeight: 700, marginBottom: "2px", textTransform: "uppercase", letterSpacing: "0.06em" }}>Reviewed By</div>
            <div style={{ height: "22px", borderBottom: "1px solid #aaa", width: "90px", marginBottom: "2px" }} />
            <div>For {doc.companyName}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: "8px", color: "#aaa", fontStyle: "italic" }}>This is an AI-generated candidate summary.</div>
            <div style={{ fontSize: "8px", color: "#aaa" }}>Generated on {doc.invoiceDate}</div>
            <div style={{ fontSize: "8px", fontWeight: 700, color: B.orange, marginTop: "2px" }}>CONFIDENTIAL — HR USE ONLY</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   SCREENING LOG PANEL
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
function ExtractionPanel({ ind, scannedFields }) {
  const fields = ind.document.fields;
  return (
    <div style={{ background: B.navy, borderRadius: "8px", overflow: "hidden", height: "100%", border: `1px solid ${B.navyM}` }}>
      <div style={{ background: B.navyM, padding: "10px 16px", display: "flex", alignItems: "center", gap: "8px", borderBottom: `1px solid ${B.navyL}` }}>
        <div style={{ display: "flex", gap: "5px" }}>
          {["#EF4444", "#F59E0B", "#10B981"].map(c => <div key={c} style={{ width: "10px", height: "10px", borderRadius: "50%", background: c }} />)}
        </div>
        <span style={{ color: "#64748B", fontSize: "0.72rem", fontFamily: "monospace", marginLeft: "8px" }}>screening_engine.log</span>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "5px" }}>
          <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: scannedFields > 0 ? "#10B981" : "#64748B" }} />
          <span style={{ fontSize: "0.65rem", color: scannedFields > 0 ? "#10B981" : "#64748B", fontWeight: 600 }}>{scannedFields > 0 ? "ACTIVE" : "IDLE"}</span>
        </div>
      </div>
      <div style={{ padding: "14px 16px", fontFamily: "'Courier New',monospace", fontSize: "0.72rem" }}>
        <div style={{ color: "#475569", marginBottom: "10px" }}>
          <div style={{ color: "#64748B" }}>{">"} Screening Agent v4.1 initialized</div>
          <div style={{ color: "#64748B" }}>{">"} Input: {ind.document.invoiceNo}</div>
          <div style={{ color: "#64748B", marginBottom: "8px" }}>{">"} Running resume + skills match AI...</div>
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
            âœ“ DONE — {fields.length} signals scored | Confidence 99.2% | 1.8s
          </div>
        )}
      </div>
    </div>
  );
}

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   CANDIDATE TRACKER / ATS PREVIEW
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
function ExcelPreview({ ind, onToast }) {
  return (
    <div style={{ background: "white", border: `1px solid ${B.border}`, borderRadius: "8px", overflow: "hidden" }}>
      {/* Toolbar */}
      <div style={{ background: "#F1F5F9", padding: "8px 16px", borderBottom: `1px solid ${B.border}`, display: "flex", alignItems: "center", gap: "10px" }}>
        <div style={{ display: "flex", gap: "5px" }}>
          {["#EF4444", "#F59E0B", "#10B981"].map(c => <div key={c} style={{ width: "10px", height: "10px", borderRadius: "50%", background: c }} />)}
        </div>
        <span style={{ flex: 1, fontSize: "0.72rem", color: B.text3, fontFamily: "monospace" }}>ðŸ—‚ candidate_pipeline.xlsx — ATS Sync</span>
        <button onClick={() => onToast("âœ“ Candidate list exported to CSV.")} style={{ display: "flex", alignItems: "center", gap: "5px", background: "white", border: `1px solid ${B.border}`, borderRadius: "5px", padding: "4px 12px", fontSize: "0.72rem", fontWeight: 600, color: B.text2, cursor: "pointer" }}>
          <i className="bi bi-download" style={{ fontSize: "0.75rem" }} />Export CSV
        </button>
        <button onClick={() => onToast("âœ“ 4 candidates pushed to ATS.")} style={{ display: "flex", alignItems: "center", gap: "5px", background: B.orange, border: "none", borderRadius: "5px", padding: "4px 12px", fontSize: "0.72rem", fontWeight: 700, color: "white", cursor: "pointer", transition: "transform 0.1s" }}>
          <i className="bi bi-cloud-upload" style={{ fontSize: "0.75rem" }} />Push to ATS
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
        <span style={{ fontSize: "0.7rem", color: B.text3 }}>{ind.tableRows.length} candidates â€¢ AI screened</span>
        <span style={{ fontSize: "0.7rem", color: B.green, fontWeight: 600 }}>â— Validation passed</span>
        <span style={{ fontSize: "0.7rem", color: B.text3, marginLeft: "auto" }}>Confidence: 99.2%</span>
      </div>
    </div>
  );
}

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   RECRUITMENT ANALYTICS DASHBOARD
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
function Dashboard({ ind }) {
  const max = Math.max(...ind.chartBars);
  return (
    <div style={{ background: "#F8FAFC", borderRadius: "8px", overflow: "hidden", border: `1px solid #E2E8F0`, boxShadow: "0 4px 15px rgba(0,0,0,0.03)" }}>
      {/* Top bar */}
      <div style={{ background: "white", padding: "12px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `1px solid #E2E8F0` }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <i className="bi bi-speedometer2" style={{ color: B.orange, fontSize: "1.1rem" }} />
          <span style={{ color: B.navy, fontWeight: 700, fontSize: "0.88rem" }}>Recruitment Dashboard — {ind.label}</span>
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
            { label: "Candidates Sourced", value: "1,247", delta: "+12.4%", icon: "bi-people-fill", color: B.orange, up: true },
            { label: "Screening Accuracy", value: "99.2%", delta: "+0.3%", icon: "bi-bullseye", color: "#10B981", up: true },
            { label: "Time-to-Shortlist", value: "842 hrs saved", delta: "This Mo", icon: "bi-clock-history", color: "#6366F1", up: true },
            { label: "Drop-offs", value: "38", delta: "-5.2%", icon: "bi-person-dash", color: "#F59E0B", up: false },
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
              <div style={{ fontSize: "0.78rem", fontWeight: 700, color: B.navy }}>{ind.chartTitle} & Time-to-Hire (days)</div>
              <div style={{ display: "flex", gap: "10px", fontSize: "0.65rem" }}>
                <span style={{ color: "#64748B", display: "flex", alignItems: "center", gap: "4px" }}><div style={{ width: "8px", height: "8px", background: B.orange, borderRadius: "2px" }} /> Volume</span>
                <span style={{ color: "#64748B", display: "flex", alignItems: "center", gap: "4px" }}><div style={{ width: "8px", height: "2px", background: "#10B981" }} /> Speed (days)</span>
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
            <div style={{ fontSize: "0.78rem", fontWeight: 700, color: B.navy, marginBottom: "12px" }}>Pipeline Breakdown</div>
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
                {[["Shortlisted", "68%", B.orange], ["In Screening", "18%", "#F59E0B"], ["Rejected", "14%", "#EF4444"]].map(([l, p, c]) => (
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
                ["Just now", "Screening complete", "#10B981"],
                ["2m ago", "3 candidates â†’ ATS", "#10B981"],
                ["5m ago", "Duplicate profile merged", "#F59E0B"],
                ["8m ago", "Interview auto-scheduled", "#10B981"],
                ["12m ago", "Offer letter generated", "#10B981"],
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
export default function RecruitmentAgentPage() {
  const [tab, setTab] = useState("tech");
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
      const res = await fetch("/api/recruitment-demo", {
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
      t = setTimeout(() => setStep(1), 4000); // Wait on Source Candidate
    } else if (step === 2) {
      t = setTimeout(() => setStep(3), 4000); // Wait on Candidate Tracker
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
                  <i className="bi bi-person-workspace" style={{ color: B.orange, fontSize: "0.8rem" }} />
                  <span style={{ fontSize: "0.75rem", fontWeight: 700, color: B.orange, textTransform: "uppercase", letterSpacing: "0.1em" }}>Recruitment Agent AI</span>
                </div>
                <h1 style={{ fontSize: "clamp(2.2rem,4vw,3.5rem)", fontWeight: 900, color: B.navy, lineHeight: 1.15, marginBottom: "20px" }}>
                  Stop Scrolling Resumes.<br />
                  <span style={{ color: B.orange }}>Let AI Source, Screen & Schedule.</span>
                </h1>
                <p style={{ fontSize: "1.05rem", color: "#475569", lineHeight: 1.8, marginBottom: "32px", maxWidth: "520px" }}>
                  Post any Job Requisition — Tech, Healthcare, Sales, or Campus Hiring. Our AI sources candidates, screens resumes against the JD, and books interviews on your calendar — <strong style={{ color: B.navy }}>in under 3 seconds.</strong>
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
                  <span>Join <strong>34—</strong> companies automating their hiring pipeline</span>
                </div>
              </div>

              {/* Animated 3-Card Cascade Visual */}
              <div className="col-lg-6" data-aos="fade-left">
                <div style={{ position: "relative", height: "500px", display: "flex", alignItems: "center", justifyContent: "center" }}>

                  {/* Card 1: Raw Resume */}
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
                      <span><i className="bi bi-file-earmark-person me-1" /> Raw Resume</span>
                    </div>
                    <div style={{ background: "white", padding: "15px", borderRadius: "6px", opacity: 0.9, color: "#334155", fontSize: "0.7rem", fontFamily: "monospace", lineHeight: 1.6, height: "280px" }}>
                      <div style={{ fontWeight: 800, fontSize: "0.85rem", color: B.navy, marginBottom: "6px" }}>Ananya Krishnan</div>
                      <div style={{ marginBottom: "10px" }}>Bangalore, India</div>
                      <div style={{ fontWeight: 700 }}>ROLE: Senior Backend Engineer</div>
                      <div style={{ marginBottom: "10px" }}>APPLIED: 28-07-2025</div>
                      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px dashed #cbd5e1", paddingTop: "6px", marginTop: "6px" }}>
                        <span>5 yrs · Node.js, Go</span>
                        <span>94% Match</span>
                      </div>
                    </div>
                  </div>

                  {/* Card 2: AI Screening */}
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
                      <span><i className="bi bi-upc-scan me-1" /> AI Screening</span>
                      <span style={{ background: "rgba(254,122,39,0.2)", padding: "2px 8px", borderRadius: "8px", color: B.orange }}>Processing</span>
                    </div>
                    <div style={{
                      background: "#f8fafc", padding: "15px", borderRadius: "6px", opacity: 0.95, color: "#334155", fontSize: "0.7rem", fontFamily: "monospace", lineHeight: 1.6, position: "relative", overflow: "hidden", height: "280px",
                      backgroundImage: "linear-gradient(rgba(254,122,39,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(254,122,39,0.05) 1px, transparent 1px)", backgroundSize: "10px 10px"
                    }}>
                      <div style={{ display: "inline-block", border: "1px dashed rgba(254,122,39,0.5)", background: "rgba(254,122,39,0.1)", fontWeight: 800, fontSize: "0.85rem", color: B.navy, marginBottom: "6px", padding: "1px 6px", borderRadius: "3px" }}>Ananya Krishnan</div><br />
                      <div style={{ display: "inline-block", border: "1px dashed rgba(16,185,129,0.5)", background: "rgba(16,185,129,0.1)", marginBottom: "10px", padding: "1px 6px", borderRadius: "3px" }}>Bangalore, India</div><br />
                      <div style={{ display: "inline-block", border: "1px dashed rgba(14,165,233,0.5)", background: "rgba(14,165,233,0.1)", fontWeight: 700, marginBottom: "6px", padding: "1px 6px", borderRadius: "3px" }}>ROLE: Senior Backend Engineer</div><br />
                      <div style={{ display: "inline-block", border: "1px dashed rgba(16,185,129,0.5)", background: "rgba(16,185,129,0.1)", marginBottom: "10px", padding: "1px 6px", borderRadius: "3px" }}>APPLIED: 28-07-2025</div>
                      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px dashed #cbd5e1", paddingTop: "8px", marginTop: "4px" }}>
                        <span style={{ border: "1px dashed rgba(254,122,39,0.5)", background: "rgba(254,122,39,0.1)", padding: "1px 6px", borderRadius: "3px" }}>5 yrs · Node.js, Go</span>
                        <span style={{ border: "1px dashed rgba(254,122,39,0.5)", background: "rgba(254,122,39,0.1)", padding: "1px 6px", borderRadius: "3px" }}>94% Match</span>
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

                  {/* Card 3: Scheduled / Shortlisted */}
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
                      <span><i className="bi bi-check-circle-fill me-1" /> AI Shortlisted (1.2s)</span>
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
                        {[["Match Score", "94%", "99%"], ["Interview Slot", "Aug 5, 3PM", "100%"], ["Recruiter", "Neha Kapoor", "98%"]].map((row, i) => (
                          <tr key={i} style={{ borderBottom: "1px solid #334155" }}>
                            <td style={{ padding: "10px 0", color: "#94A3B8" }}>{row[0]}</td>
                            <td style={{ padding: "10px 0", fontWeight: 700 }}>{row[1]}</td>
                            <td style={{ padding: "10px 0", color: B.green }}>{row[2]}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <div style={{ marginTop: "15px", background: B.orange, color: "white", textAlign: "center", padding: "8px", borderRadius: "6px", fontSize: "0.8rem", fontWeight: 700 }}>
                      <i className="bi bi-calendar-check me-1" /> Interview Auto-Scheduled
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
              <p style={{ textAlign: "center", color: "#64748B", fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "20px" }}>Trusted by talent-driven enterprises</p>
              <div style={{ display: "flex", justifyContent: "center", gap: "clamp(20px, 5vw, 60px)", flexWrap: "wrap", opacity: 0.6 }}>
                {[{ i: "bi-hospital", n: "MediCore" }, { i: "bi-bank", n: "FinTrust" }, { i: "bi-mortarboard", n: "EduSync" }, { i: "bi-truck", n: "LogiTrack" }, { i: "bi-shop", n: "RetailSync" }].map(l => (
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
              <h2 style={{ fontSize: "clamp(1.8rem,3vw,2.5rem)", fontWeight: 900, color: B.text1 }}>The End of Manual Hiring Grind</h2>
              <p style={{ color: B.text2, fontSize: "1.05rem", maxWidth: "600px", margin: "10px auto 0" }}>See how Flyhii Recruitment Agent transforms your hiring from a bottleneck into a competitive advantage.</p>
            </div>

            <div className="row g-4">
              {[
                { step: "01", title: "The Problem", icon: "bi-file-earmark-x", color: "#EF4444", desc: "Your recruiters spend thousands of hours manually reading resumes, replying to applicants, and coordinating interview slots. It's slow, inconsistent, and expensive." },
                { step: "02", title: "Our Solution", icon: "bi-cpu", color: B.orange, desc: "Our Recruitment Agent sources candidates across job boards, understands context like a human recruiter, and screens + ranks every profile against your JD instantly." },
                { step: "03", title: "The Result", icon: "bi-graph-up-arrow", color: "#10B981", desc: "Shortlisted candidates are pushed directly to your ATS with interviews auto-scheduled. Your team focuses on hiring decisions, not admin work." }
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
                Watch AI Source, Screen & Schedule in Real Time
              </h2>
              <p style={{ color: B.text2, fontSize: "1rem", maxWidth: "620px", lineHeight: 1.7, margin: "0 auto" }}>
                Choose a hiring vertical below. Click through each step to see exactly how the recruitment pipeline works — from raw resume to your candidate dashboard.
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
                { s: 0, label: "Candidate Profile", icon: "bi-file-earmark-person" },
                { s: 1, label: "AI Screening", icon: "bi-cpu" },
                { s: 2, label: "Candidate Tracker", icon: "bi-table" },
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

            {/* â”€â”€ STEP 0: Candidate Profile â”€â”€ */}
            {step === 0 && (
              <div className="row g-4" data-aos="fade-up">
                <div className="col-lg-7">
                  <div style={{ marginBottom: "10px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontSize: "0.82rem", fontWeight: 600, color: B.text2 }}>ðŸ“„ Candidate Profile Preview</span>
                    <span style={{ fontSize: "0.72rem", color: B.text3, background: B.bg, padding: "3px 10px", borderRadius: "4px", border: `1px solid ${B.border}` }}>Resume / LinkedIn / Portal</span>
                  </div>
                  <PaperDocument ind={ind} scannedFields={0} isScanning={false} />
                </div>
                <div className="col-lg-5">
                  <div style={{ background: "white", border: `1px solid ${B.border}`, borderRadius: "10px", padding: "24px", height: "100%" }}>
                    <h4 style={{ fontSize: "1rem", fontWeight: 800, color: B.text1, marginBottom: "20px" }}>Candidate Details</h4>
                    <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "28px" }}>
                      {[
                        { l: "Vertical", v: ind.label },
                        { l: "Signals to Screen", v: `${ind.document.fields.length} signals` },
                        { l: "Screening Method", v: "Resume AI + JD Match" },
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
                      <i className="bi bi-cpu-fill" />Start AI Screening
                    </button>
                    <p style={{ color: B.text3, fontSize: "0.75rem", textAlign: "center", marginTop: "10px" }}>
                      Watch AI screen all {ind.document.fields.length} signals in real-time
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* â”€â”€ STEP 1: Screening â”€â”€ */}
            {step === 1 && (
              <div>
                <div style={{ background: `rgba(254,122,39,0.06)`, border: `1px solid rgba(254,122,39,0.25)`, borderRadius: "6px", padding: "10px 18px", marginBottom: "24px", display: "flex", alignItems: "center", gap: "10px" }}>
                  <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: B.orange, animation: "blink 0.8s step-end infinite", flexShrink: 0 }} />
                  <span style={{ fontSize: "0.82rem", fontWeight: 600, color: B.orange }}>
                    AI Screening Engine Running — {ind.document.invoiceNo} — Signal {Math.min(scanned, ind.document.fields.length)} of {ind.document.fields.length} scored
                  </span>
                  {scanned >= ind.document.fields.length && (
                    <span style={{ marginLeft: "auto", fontSize: "0.78rem", fontWeight: 700, color: B.green }}>âœ“ Complete</span>
                  )}
                </div>
                <div className="row g-4 align-items-stretch">
                  <div className="col-lg-7">
                    <div style={{ marginBottom: "8px", fontSize: "0.82rem", fontWeight: 600, color: B.text2 }}>ðŸ“„ Profile — AI Screening Active</div>
                    <PaperDocument ind={ind} scannedFields={scanned} isScanning={true} />
                  </div>
                  <div className="col-lg-5">
                    <div style={{ marginBottom: "8px", fontSize: "0.82rem", fontWeight: 600, color: B.text2 }}>ðŸ–¥ Screening Log</div>
                    <ExtractionPanel ind={ind} scannedFields={scanned} />
                  </div>
                </div>
              </div>
            )}

            {/* â”€â”€ STEP 2: Candidate Tracker â”€â”€ */}
            {step === 2 && (
              <div style={{ animation: "fadeUp 0.4s ease" }}>
                <div style={{ background: B.greenBg, border: `1px solid rgba(5,150,105,0.25)`, borderRadius: "6px", padding: "10px 18px", marginBottom: "24px", display: "flex", alignItems: "center", gap: "10px" }}>
                  <i className="bi bi-check-circle-fill" style={{ color: B.green }} />
                  <span style={{ fontSize: "0.82rem", fontWeight: 600, color: B.green }}>
                    Screening complete — {ind.document.fields.length} signals captured (illustrative demo data — not a real customer). Validated and ready.
                  </span>
                  <button onClick={() => { setIsAutoPlay(false); setStep(3); }} style={{ marginLeft: "auto", background: B.orange, color: "white", border: "none", borderRadius: "5px", padding: "5px 16px", fontSize: "0.78rem", fontWeight: 700, cursor: "pointer" }}>
                    View Analytics â†’
                  </button>
                </div>
                <div style={{ marginBottom: "10px", fontSize: "0.82rem", fontWeight: 600, color: B.text2 }}>ðŸ“Š Candidate Pipeline — Tracker View</div>
                <ExcelPreview ind={ind} onToast={setToast} />
              </div>
            )}

            {/* â”€â”€ STEP 3: Dashboard â”€â”€ */}
            {step === 3 && (
              <div style={{ animation: "fadeUp 0.4s ease" }}>
                <div style={{ background: B.blueBg, border: "1px solid rgba(37,99,235,0.2)", borderRadius: "6px", padding: "10px 18px", marginBottom: "24px", display: "flex", alignItems: "center", gap: "10px" }}>
                  <i className="bi bi-info-circle-fill" style={{ color: B.blue }} />
                  <span style={{ fontSize: "0.82rem", fontWeight: 600, color: B.blue }}>
                    Sample analytics view. Your production dashboard aggregates all hiring verticals in real time.
                  </span>
                  <a href="#contact-form" style={{ marginLeft: "auto", fontSize: "0.78rem", fontWeight: 700, color: B.orange, textDecoration: "none" }}>Request Access â†’</a>
                </div>
                <Dashboard ind={ind} />
              </div>
            )}
          </div>
        </section>

        {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â• ROI CALCULATOR â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
        <section style={{ background: "white", padding: "80px 0" }}>
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-5" data-aos="fade-right">
                <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
                  <div style={{ width: "3px", height: "20px", background: B.green, borderRadius: "2px" }} />
                  <span style={{ fontSize: "0.78rem", fontWeight: 700, color: B.green, textTransform: "uppercase", letterSpacing: "0.12em" }}>ROI Calculator</span>
                </div>
                <h2 style={{ fontSize: "clamp(1.8rem,3vw,2.5rem)", fontWeight: 900, color: B.text1, marginBottom: "15px" }}>Calculate Your Hiring Savings</h2>
                <p style={{ color: B.text2, fontSize: "1.05rem", lineHeight: 1.7, marginBottom: "30px" }}>
                  Manual resume screening isn't just slow—it's incredibly expensive. Use the sliders to see how much money and time your recruiting team can save annually by switching to AI screening.
                </p>

                {/* Sliders */}
                <div style={{ display: "flex", flexDirection: "column", gap: "25px" }}>
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                      <span style={{ fontSize: "0.85rem", fontWeight: 700, color: B.text1 }}>Resumes Screened per Month</span>
                      <span style={{ fontSize: "0.85rem", fontWeight: 800, color: B.orange }}>{roiDocs.toLocaleString()}</span>
                    </div>
                    <input type="range" min="100" max="50000" step="100" value={roiDocs} onChange={(e) => setRoiDocs(Number(e.target.value))} />
                  </div>

                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                      <span style={{ fontSize: "0.85rem", fontWeight: 700, color: B.text1 }}>Avg. Time per Resume (Mins)</span>
                      <span style={{ fontSize: "0.85rem", fontWeight: 800, color: B.orange }}>{roiMins} mins</span>
                    </div>
                    <input type="range" min="1" max="30" step="1" value={roiMins} onChange={(e) => setRoiMins(Number(e.target.value))} />
                  </div>

                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                      <span style={{ fontSize: "0.85rem", fontWeight: 700, color: B.text1 }}>Avg. Hourly Cost per Recruiter</span>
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
                { v: counts.docs.toLocaleString() + "+", l: "Candidates Sourced", s: "Across all deployments", icon: "bi-people-fill", c: B.orange },
                { v: counts.acc + "%", l: "Screening Accuracy", s: "Validated post-screening", icon: "bi-bullseye", c: "#10B981" },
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

        {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â• TESTIMONIAL CAROUSEL â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
        <section style={{ background: "white", padding: "90px 0" }}>
          <div className="container">
            <div className="text-center mb-5" data-aos="fade-up">
              <h2 style={{ fontSize: "clamp(1.8rem,3vw,2.5rem)", fontWeight: 900, color: B.text1, marginBottom: "16px" }}>Don't Just Take Our Word For It</h2>
              <p style={{ fontSize: "1.05rem", color: B.text2, maxWidth: "600px", margin: "0 auto" }}>See how talent leaders are transforming their hiring operations and saving thousands of hours with Flyhii Recruitment Agent.</p>
            </div>

            <div className="row g-4 justify-content-center">
              {[
                { q: "We used to have 12 recruiters doing nothing but reading resumes all day. Flyhii's AI cut that down to 2 people managing final interviews. The ROI was realized in month two.", n: "Sarah Jenkins", t: "VP of Talent Acquisition, HealthSync", i: "https://randomuser.me/api/portraits/women/44.jpg", star: 5 },
                { q: "The match accuracy is what blew us away. We tried other ATS tools, but they couldn't handle our varied role requirements. Recruitment Agent gets it right 99% of the time without templates.", n: "David Chen", t: "CHRO, Global Logistics", i: "https://randomuser.me/api/portraits/men/32.jpg", star: 5 },
                { q: "Integrating this API into our ATS took less than a week. Now, when a candidate applies, all the key skills and interview slots are instantly matched and booked. Magic.", n: "Elena Rodriguez", t: "Head of TA, LegalTech Solutions", i: "https://randomuser.me/api/portraits/women/68.jpg", star: 5 }
              ].map((test, i) => (
                <div key={i} className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={i * 100}>
                  <div style={{
                    background: "white", borderRadius: "16px", padding: "35px", border: `1px solid ${B.border}`, height: "100%", display: "flex", flexDirection: "column",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.04)", position: "relative", overflow: "hidden"
                  }}>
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
              <p style={{ fontSize: "1.05rem", color: B.text2, maxWidth: "600px", margin: "0 auto" }}>Contact More for the Recruitment Agent For Project Quotation</p>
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
                            <p style={{ color: B.text2, fontSize: "0.88rem", lineHeight: 1.65, margin: 0 }}>We'll configure a sandbox with your actual job requisitions at no cost.</p>
                            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "10px", color: "#EF4444", fontSize: "0.75rem", fontWeight: 600 }}>
                              <i className="bi bi-fire" /> 14 enterprise TA teams signed up this week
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
                                { k: "industry", l: "Industry", opts: ["Tech / IT Services", "Healthcare / Hospitals", "BFSI", "Retail & E-commerce", "Manufacturing", "Education", "Other"] },
                                { k: "docType", l: "Primary Hiring Need", opts: ["Tech & Engineering Roles", "Healthcare Staffing", "Sales & GTM Hiring", "Campus / Bulk Hiring", "Leadership Hiring", "Contract Staffing", "Other"] },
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
                              <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 700, color: B.text2, marginBottom: "4px" }}>Monthly Hiring Volume</label>
                              <select value={form.volume} onChange={e => setForm(p => ({ ...p, volume: e.target.value }))} style={{ width: "100%", border: `1px solid ${B.border}`, borderRadius: "8px", padding: "10px 12px", fontSize: "0.9rem", color: form.volume ? B.text1 : B.text3, outline: "none", boxSizing: "border-box", background: "white", cursor: "pointer", transition: "all 0.2s", boxShadow: "inset 0 2px 4px rgba(0,0,0,0.01)" }}>
                                <option value="">Select range...</option>
                                {["< 50 hires", "50 – 200 hires", "200 – 1,000 hires", "1,000 – 5,000 hires", "> 5,000 hires"].map(o => <option key={o} value={o}>{o}</option>)}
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
                            "Sandbox configured for your job requisitions",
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
                          { icon: "1", title: "Discovery Call", desc: "30-min call to map your hiring workflows." },
                          { icon: "2", title: "Sandbox Setup", desc: "We configure a demo using your exact job requisitions." },
                          { icon: "3", title: "Live Demo & ROI", desc: "Walkthrough of sourcing, screening and a custom ROI report." }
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
                        {["Isolated sandbox — candidate data never shared", "NDA available before any resumes are shared", "Security Controls & GDPR Compliant infrastructure"].map(item => (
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

        {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â• FULL WIDTH CTA STRIP â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
        <section style={{ background: `linear-gradient(90deg, ${B.orange} 0%, ${B.orangeD} 100%)`, padding: "60px 0", textAlign: "center" }}>
          <div className="container">
            <h2 style={{ color: "white", fontSize: "clamp(1.8rem,3vw,2.5rem)", fontWeight: 900, marginBottom: "15px" }}>Ready to Eliminate Manual Hiring Work?</h2>
            <p style={{ color: "rgba(255,255,255,0.9)", fontSize: "1.1rem", maxWidth: "600px", margin: "0 auto 30px" }}>Join industry leaders who have automated sourcing, screening, and scheduling with Flyhii Recruitment Agent.</p>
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