"use client";
import KickOffSection from "@/components/KickOffSection";


import ContactForm from "@/components/ContactForm";
import Header from "@/components/Header";
import { useState, useEffect, useRef } from "react";
import React from "react";

const B = {
  "orange": "#FE7A27",
  "orangeD": "#E86A1A",
  "orangeL": "#FF9854",
  "navy": "#0F172A",
  "navyM": "#1E293B",
  "navyL": "#334155",
  "bg": "#F8FAFC",
  "white": "#FFFFFF",
  "border": "#E2E8F0",
  "text1": "#0F172A",
  "text2": "#475569",
  "text3": "#94A3B8",
  "green": "#059669",
  "greenBg": "#ECFDF5",
  "amber": "#B45309",
  "amberBg": "#FFFBEB",
  "red": "#DC2626",
  "redBg": "#FEF2F2",
  "blue": "#2563EB",
  "blueBg": "#EFF6FF"
};
const STATUS_COLOR = {
  "Paid": {
    "bg": "#ECFDF5",
    "c": "#059669"
  },
  "Approved": {
    "bg": "#ECFDF5",
    "c": "#059669"
  },
  "Active": {
    "bg": "#ECFDF5",
    "c": "#059669"
  },
  "Hired": {
    "bg": "#ECFDF5",
    "c": "#059669"
  },
  "Shortlisted": {
    "bg": "#ECFDF5",
    "c": "#059669"
  },
  "Pending": {
    "bg": "#FFFBEB",
    "c": "#B45309"
  },
  "Processing": {
    "bg": "#FFFBEB",
    "c": "#B45309"
  },
  "Interviewing": {
    "bg": "#FFFBEB",
    "c": "#B45309"
  },
  "Screening": {
    "bg": "#FFFBEB",
    "c": "#B45309"
  },
  "Overdue": {
    "bg": "#FEF2F2",
    "c": "#DC2626"
  },
  "Rejected": {
    "bg": "#FEF2F2",
    "c": "#DC2626"
  },
  "On Hold": {
    "bg": "#FEF2F2",
    "c": "#DC2626"
  },
  "Expired": {
    "bg": "#F1F5F9",
    "c": "#64748B"
  },
  "Closed": {
    "bg": "#F1F5F9",
    "c": "#64748B"
  },
  "Manual": {
    "bg": "#EFF6FF",
    "c": "#2563EB"
  },
  "Auto": {
    "bg": "#EFF6FF",
    "c": "#2563EB"
  },
  "Resolved": {
    "bg": "#ECFDF5",
    "c": "#059669"
  },
  "Scheduled": {
    "bg": "#FFFBEB",
    "c": "#B45309"
  },
  "Failed": {
    "bg": "#FEF2F2",
    "c": "#DC2626"
  },
  "Deployed": {
    "bg": "#ECFDF5",
    "c": "#059669"
  }
};

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   INDUSTRY DATA
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const INDUSTRIES = {
  "records": {
    "icon": "bi-clipboard2-pulse",
    "label": "Patient Record",
    "document": {
      "companyName": "City General Hospital",
      "companyAddr": "100 Health Way",
      "companyPhone": "+1 800 111 2222",
      "companyGST": "CGH-998877",
      "type": "Patient Intake",
      "invoiceNo": "PAT-00445",
      "invoiceDate": "2026-08-03",
      "dueDate": "N/A",
      "poNo": "DOC-22",
      "billTo": "Insurance Provider",
      "billToAddr": "P.O Box 123",
      "sampleOrgRef": "N/A",
      "bankName": "N/A",
      "accountNo": "N/A",
      "ifsc": "N/A",
      "paymentTerms": "N/A",
      "lineItems": [
        {
          "desc": "General Consultation",
          "hsn": "CPT-99213",
          "qty": 1,
          "rate": 150,
          "amt": 150,
          "custom": ""
        },
        {
          "desc": "Blood Panel",
          "hsn": "CPT-80050",
          "qty": 1,
          "rate": 85,
          "amt": 85,
          "custom": ""
        }
      ],
      "subtotal": 235,
      "tax": 0,
      "taxRate": 0,
      "total": 235,
      "fields": [
        {
          "label": "Patient ID",
          "value": "P-44589"
        },
        {
          "label": "Name",
          "value": "Jane Doe"
        },
        {
          "label": "DOB",
          "value": "1980-05-12"
        },
        {
          "label": "Diagnosis Code",
          "value": "ICD-10: E11.9"
        },
        {
          "label": "Physician",
          "value": "Dr. Smith"
        },
        {
          "label": "Vitals",
          "value": "BP: 120/80, HR: 72"
        },
        {
          "label": "Score",
          "value": "Normal"
        },
        {
          "label": "Allergies",
          "value": "Penicillin"
        },
        {
          "label": "Status",
          "value": "Processed"
        }
      ]
    },
    "tableHeaders": [
      "Date",
      "Patient ID",
      "Physician",
      "Diag Code",
      "Total",
      "Status"
    ],
    "tableRows": [
      [
        "2026-08-03",
        "P-44589",
        "Dr. Smith",
        "E11.9",
        "$235.00",
        "Processed"
      ],
      [
        "2026-08-03",
        "P-44590",
        "Dr. Jones",
        "J01.90",
        "$120.00",
        "Pending"
      ],
      [
        "2026-08-02",
        "P-44588",
        "Dr. Smith",
        "M54.5",
        "$150.00",
        "Processed"
      ]
    ],
    "chartTitle": "Daily Intake Volume",
    "chartBars": [
      150,
      165,
      180,
      175,
      190,
      210,
      200,
      220,
      230,
      215,
      240,
      250
    ]
  }
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   REAL PAPER INVOICE / DOCUMENT COMPONENT
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
function PaperDocument({ ind, scannedFields, isScanning }) {
  const doc = ind.document;
  const fmt = (n) => "â‚¹ " + (n || 0).toLocaleString("en-IN") + ".00";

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
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "14px", paddingBottom: "14px", borderBottom: "2px solid #1a1a1a" }}>
          <div style={{ position: "relative" }}>
            <div style={{ fontSize: "16px", fontWeight: 700, color: "#1a1a1a", letterSpacing: "0.03em", textTransform: "uppercase" }}>{doc.companyName}</div>
            <div style={{ color: "#555", fontSize: "9.5px", marginTop: "4px", lineHeight: 1.5, maxWidth: "240px" }}>{doc.companyAddr}</div>
            <div style={{ color: "#555", fontSize: "9.5px", marginTop: "2px" }}>ðŸ“ž {doc.companyPhone} &nbsp;|&nbsp; {doc.companyGST}</div>
            {isScanning && scannedFields > 0 && <div className="scan-highlight" style={{ animationDelay: "0s" }} />}
          </div>
          <div style={{ textAlign: "right", position: "relative" }}>
            <div style={{ fontSize: "20px", fontWeight: 700, color: "#1a1a1a", letterSpacing: "0.1em", textTransform: "uppercase" }}>
              {doc.type.toUpperCase()}
            </div>
            <div style={{ marginTop: "8px", display: "grid", gridTemplateColumns: "auto auto", gap: "2px 14px", textAlign: "left" }}>
              {[
                { l: "Ref No.", v: doc.invoiceNo },
                { l: "Date:", v: doc.invoiceDate },
                { l: "Due/Target:", v: doc.dueDate },
                { l: "ID/PO:", v: doc.poNo },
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

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "14px" }}>
          <div style={{ position: "relative", border: "1px solid #ccc", borderRadius: "2px", padding: "8px 10px", background: scannedFields > 0 ? "#FFFBF5" : "#FAFAFA", transition: "background 0.4s" }}>
            <div style={{ fontSize: "8px", fontWeight: 700, color: "#888", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "4px" }}>Party / Bill To</div>
            <div style={{ fontWeight: 700, fontSize: "10.5px" }}>{doc.billTo}</div>
            <div style={{ color: "#555", fontSize: "9px", marginTop: "3px", lineHeight: 1.5 }}>{doc.billToAddr}</div>
            <div style={{ color: "#666", fontSize: "9px", marginTop: "2px" }}>{doc.sampleOrgRef}</div>
            {isScanning && scannedFields > 2 && <div className="scan-highlight" style={{ animationDelay: "0.6s" }} />}
          </div>
          <div style={{ position: "relative", border: "1px solid #ccc", borderRadius: "2px", padding: "8px 10px", background: "#FAFAFA" }}>
            <div style={{ fontSize: "8px", fontWeight: 700, color: "#888", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "4px" }}>Details / Terms</div>
            <div style={{ color: "#555", fontSize: "9px", lineHeight: 1.7 }}>
              <div><span style={{ fontWeight: 700 }}>Bank/Source:</span> {doc.bankName}</div>
              <div><span style={{ fontWeight: 700 }}>A/C / Ref:</span> {doc.accountNo}</div>
              <div><span style={{ fontWeight: 700 }}>IFSC/Code:</span> {doc.ifsc}</div>
              <div><span style={{ fontWeight: 700 }}>Terms:</span> {doc.paymentTerms}</div>
            </div>
            {isScanning && scannedFields > 3 && <div className="scan-highlight" style={{ animationDelay: "0.9s" }} />}
          </div>
        </div>

        <div style={{ position: "relative" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "10px" }}>
            <thead>
              <tr style={{ background: "#1a1a1a", color: "white" }}>
                {["#", "Description", "Ref/HSN", "Qty", "Rate/Result", "Amount/Outcome"].map(h => (
                  <th key={h} style={{ padding: "6px 8px", textAlign: h === "Amount/Outcome" || h === "Rate/Result" || h === "Qty" ? "right" : "left", fontSize: "8.5px", fontWeight: 700, letterSpacing: "0.06em", fontFamily: "Arial,sans-serif", borderRight: "1px solid #333" }}>{h}</th>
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
                    <td style={{ padding: "5px 8px", textAlign: "right", fontSize: "9px", borderRight: "1px solid #ddd" }}>{r.rate ? r.rate.toLocaleString("en-IN") : "—"}</td>
                    <td style={{ padding: "5px 8px", textAlign: "right", fontSize: "10px", fontWeight: 700 }}>{r.amt ? r.amt.toLocaleString("en-IN") : (r.custom || "—")}</td>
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

        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "14px" }}>
          <div style={{ position: "relative" }}>
            <table style={{ width: "220px", borderCollapse: "collapse", fontSize: "9.5px" }}>
              <tbody>
                {[
                  { l: "Subtotal / Score", v: (doc.subtotal > 0 ? fmt(doc.subtotal) : (doc.fields[6]?.value || "—")) },
                  ...(doc.tax > 0 ? [{ l: `Tax @ ${doc.taxRate}%`, v: fmt(doc.tax) }] : []),
                ].map((r, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid #e0d8c0" }}>
                    <td style={{ padding: "4px 8px", color: "#555" }}>{r.l}</td>
                    <td style={{ padding: "4px 8px", textAlign: "right", fontWeight: 600 }}>{r.v}</td>
                  </tr>
                ))}
                <tr style={{ background: "#1a1a1a", color: "white" }}>
                  <td style={{ padding: "6px 8px", fontWeight: 700, fontSize: "10px", letterSpacing: "0.05em" }}>TOTAL / STATUS</td>
                  <td style={{ padding: "6px 8px", textAlign: "right", fontWeight: 700, fontSize: "11px" }}>{doc.total > 0 ? fmt(doc.total) : (doc.fields[8]?.value || "—")}</td>
                </tr>
              </tbody>
            </table>
            {isScanning && scannedFields > 5 && <div className="scan-highlight" style={{ animationDelay: "1.5s" }} />}
          </div>
        </div>

        <div style={{ borderTop: "1px solid #ccc", paddingTop: "8px", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ fontSize: "8.5px", color: "#888" }}>
            <div style={{ fontWeight: 700, marginBottom: "2px", textTransform: "uppercase", letterSpacing: "0.06em" }}>Authorised Signatory</div>
            <div style={{ height: "22px", borderBottom: "1px solid #aaa", width: "90px", marginBottom: "2px" }} />
            <div>For {doc.companyName}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: "8px", color: "#aaa", fontStyle: "italic" }}>This is an AI-generated document summary.</div>
            <div style={{ fontSize: "8px", color: "#aaa" }}>Generated on {doc.invoiceDate}</div>
            <div style={{ fontSize: "8px", fontWeight: 700, color: B.orange, marginTop: "2px" }}>ORIGINAL FOR RECIPIENT</div>
          </div>
        </div>
      </div>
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
      <div style={{ background: "#F1F5F9", padding: "8px 16px", borderBottom: `1px solid ${B.border}`, display: "flex", alignItems: "center", gap: "10px" }}>
        <div style={{ display: "flex", gap: "5px" }}>
          {["#EF4444", "#F59E0B", "#10B981"].map(c => <div key={c} style={{ width: "10px", height: "10px", borderRadius: "50%", background: c }} />)}
        </div>
        <span style={{ flex: 1, fontSize: "0.72rem", color: B.text3, fontFamily: "monospace" }}>ðŸ“Š extracted_records.xlsx — Sheet 1</span>
        <button onClick={() => onToast("âœ“ CSV exported successfully.")} style={{ display: "flex", alignItems: "center", gap: "5px", background: "white", border: `1px solid ${B.border}`, borderRadius: "5px", padding: "4px 12px", fontSize: "0.72rem", fontWeight: 600, color: B.text2, cursor: "pointer" }}>
          <i className="bi bi-download" style={{ fontSize: "0.75rem" }} />Export CSV
        </button>
        <button onClick={() => onToast("âœ“ Records pushed to database.")} style={{ display: "flex", alignItems: "center", gap: "5px", background: B.orange, border: "none", borderRadius: "5px", padding: "4px 12px", fontSize: "0.72rem", fontWeight: 700, color: "white", cursor: "pointer", transition: "transform 0.1s" }}>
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
      <div style={{ background: "white", padding: "12px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `1px solid #E2E8F0` }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <i className="bi bi-speedometer2" style={{ color: B.orange, fontSize: "1.1rem" }} />
          <span style={{ color: B.navy, fontWeight: 700, fontSize: "0.88rem" }}>Healthcare Administration Dashboard — {ind.label}</span>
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
        <div className="resp-grid-4" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "12px", marginBottom: "20px" }}>
          {[
            { label: "Processed Volume", value: "1,247", delta: "+12.4%", icon: "bi-file-earmark-check", color: B.orange, up: true },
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
        <div className="resp-grid-3" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "14px" }}>
          <div style={{ background: "white", borderRadius: "6px", padding: "16px", border: `1px solid rgba(0,0,0,0.05)`, boxShadow: "0 2px 10px rgba(0,0,0,0.02)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
              <div style={{ fontSize: "0.78rem", fontWeight: 700, color: B.navy }}>{ind.chartTitle} & Processing Speed</div>
              <div style={{ display: "flex", gap: "10px", fontSize: "0.65rem" }}>
                <span style={{ color: "#64748B", display: "flex", alignItems: "center", gap: "4px" }}><div style={{ width: "8px", height: "8px", background: B.orange, borderRadius: "2px" }} /> Volume</span>
                <span style={{ color: "#64748B", display: "flex", alignItems: "center", gap: "4px" }}><div style={{ width: "8px", height: "2px", background: "#10B981" }} /> Speed</span>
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
          <div style={{ background: "white", borderRadius: "6px", padding: "16px", border: `1px solid rgba(0,0,0,0.05)`, boxShadow: "0 2px 10px rgba(0,0,0,0.02)" }}>
            <div style={{ fontSize: "0.78rem", fontWeight: 700, color: B.navy, marginBottom: "12px" }}>Activity Feed</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {[
                ["Just now", "Processing complete", "#10B981"],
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
export default function HealthcareAgent() {
  const [tab, setTab] = useState("records");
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
      const res = await fetch("/api/demo", {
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

  useEffect(() => {
    let t;
    if (step === 0) {
      t = setTimeout(() => setStep(1), 4000);
    } else if (step === 2) {
      t = setTimeout(() => setStep(3), 4000); 
    } else if (step === 3) {
      t = setTimeout(() => setStep(0), 5000);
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
    const targets = { docs: parseInt("1M".replace(/\D/g, "")), acc: parseFloat("99.9"), saved: parseInt("100".replace(/\D/g, "")), clients: parseInt("80".replace(/\D/g, "")) };
    let s = 0;
    const t = setInterval(() => {
      s++; const p = Math.min(s / 60, 1);
      setCounts({ docs: Math.round(targets.docs * p), acc: parseFloat((targets.acc * p).toFixed(1)), saved: Math.round(targets.saved * p), clients: Math.round(targets.clients * p) });
      if (p >= 1) clearInterval(t);
    }, 2000 / 60);
    return () => clearInterval(t);
  }, [countersOn]);

  return (
    <>
      <Header />
      <style>{`
        html { scroll-behavior: smooth; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(15px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes blink { 50% { opacity: 0.3; } }
        @keyframes toastIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        @keyframes paperScan { 0% { top: -20%; } 100% { top: 120%; } }
        .scan-highlight {
          position: absolute; inset: -4px; border-radius: 4px;
          background: rgba(16,185,129,0.15); border: 1px solid rgba(16,185,129,0.4);
          opacity: 0; animation: scanFlash 0.6s ease-out forwards;
          pointer-events: none;
        }
        @keyframes scanFlash { 0% { opacity: 1; transform: scale(1.02); } 100% { opacity: 0; transform: scale(1); } }
        .table-row-animate { animation: fadeUp 0.3s ease-out backwards; }
        .etl-hovcard { transition: all 0.3s ease; border: 1px solid transparent; }
        .etl-hovcard:hover { transform: translateY(-5px); border-color: ${B.orangeL}; box-shadow: 0 15px 30px rgba(254,122,39,0.08); background: white !important; }
        .etl-tabbtn { transition:all 0.2s; }
        .etl-tabbtn:hover { background:rgba(254,122,39,0.08) !important; color:${B.orange} !important; }
        .etl-stepbtn { transition:all 0.2s; }
        .etl-stepbtn:hover { border-color:${B.orange} !important; }
        .etl-primary { transition:background 0.2s,transform 0.2s; }
        .etl-primary:hover { background:${B.orangeD} !important; transform:translateY(-1px); }
        .pulse-btn { animation: pulseBorder 2s infinite; }
        
        input:focus,select:focus { outline:none !important; border-color:${B.orange} !important; box-shadow:0 0 0 3px rgba(254,122,39,0.15) !important; }
        
        input[type=range] { -webkit-appearance: none; width: 100%; background: transparent; }
        input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; height: 20px; width: 20px; border-radius: 50%; background: ${B.orange}; cursor: pointer; margin-top: -8px; box-shadow: 0 2px 6px rgba(0,0,0,0.2); }
        input[type=range]::-webkit-slider-runnable-track { width: 100%; height: 6px; cursor: pointer; background: ${B.border}; border-radius: 3px; }
        input[type=range]:focus { outline: none; }
        input[type=range]:focus::-webkit-slider-runnable-track { background: #cbd5e1; }
        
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
                  <span style={{ fontSize: "0.75rem", fontWeight: 700, color: B.orange, textTransform: "uppercase", letterSpacing: "0.1em" }}>Medical Records AI</span>
                </div>
                <h1 style={{ fontSize: "clamp(2.2rem,4vw,3.5rem)", fontWeight: 900, color: B.navy, lineHeight: 1.15, marginBottom: "20px" }} dangerouslySetInnerHTML={{ __html: `Intelligent Healthcare Data Management` }} />
                <p style={{ fontSize: "1.05rem", color: "#475569", lineHeight: 1.8, marginBottom: "32px", maxWidth: "520px" }} dangerouslySetInnerHTML={{ __html: `Automate patient onboarding, claim processing, and EHR updates securely.` }} />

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
                  <span>Automate your workflow with <strong>practical AI</strong></span>
                </div>
              </div>

              <div className="col-lg-6" data-aos="fade-left">
                <div style={{ position: "relative", height: "500px", display: "flex", alignItems: "center", justifyContent: "center" }}>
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
                      <span><i className="bi bi-file-earmark-text me-1" /> Raw Source Data</span>
                    </div>
                    <div style={{ background: "white", padding: "15px", borderRadius: "6px", opacity: 0.9, color: "#334155", fontSize: "0.7rem", fontFamily: "monospace", lineHeight: 1.6, height: "280px" }}>
                      <div style={{ fontWeight: 800, fontSize: "0.85rem", color: B.navy, marginBottom: "6px" }}>Incoming Record</div>
                      <div style={{ marginBottom: "10px" }}>Unstructured format</div>
                      <div style={{ fontWeight: 700 }}>ID: REC-84729</div>
                      <div style={{ marginBottom: "10px" }}>DATE: 28-07-2025</div>
                      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px dashed #cbd5e1", paddingTop: "6px", marginTop: "6px" }}>
                        <span>Extracted Value</span>
                        <span>$4,250.00</span>
                      </div>
                    </div>
                  </div>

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
                      <span><i className="bi bi-upc-scan me-1" /> AI Processing</span>
                      <span style={{ background: "rgba(254,122,39,0.2)", padding: "2px 8px", borderRadius: "8px", color: B.orange }}>Processing</span>
                    </div>
                    <div style={{
                      background: "#f8fafc", padding: "15px", borderRadius: "6px", opacity: 0.95, color: "#334155", fontSize: "0.7rem", fontFamily: "monospace", lineHeight: 1.6, position: "relative", overflow: "hidden", height: "280px",
                      backgroundImage: "linear-gradient(rgba(254,122,39,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(254,122,39,0.05) 1px, transparent 1px)", backgroundSize: "10px 10px"
                    }}>
                      <div style={{ display: "inline-block", border: "1px dashed rgba(254,122,39,0.5)", background: "rgba(254,122,39,0.1)", fontWeight: 800, fontSize: "0.85rem", color: B.navy, marginBottom: "6px", padding: "1px 6px", borderRadius: "3px" }}>Incoming Record</div><br />
                      <div style={{ display: "inline-block", border: "1px dashed rgba(16,185,129,0.5)", background: "rgba(16,185,129,0.1)", marginBottom: "10px", padding: "1px 6px", borderRadius: "3px" }}>Unstructured format</div><br />
                      <div style={{ display: "inline-block", border: "1px dashed rgba(14,165,233,0.5)", background: "rgba(14,165,233,0.1)", fontWeight: 700, marginBottom: "6px", padding: "1px 6px", borderRadius: "3px" }}>ID: REC-84729</div><br />
                      <div style={{ display: "inline-block", border: "1px dashed rgba(16,185,129,0.5)", background: "rgba(16,185,129,0.1)", marginBottom: "10px", padding: "1px 6px", borderRadius: "3px" }}>DATE: 28-07-2025</div>
                      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px dashed #cbd5e1", paddingTop: "8px", marginTop: "4px" }}>
                        <span style={{ border: "1px dashed rgba(254,122,39,0.5)", background: "rgba(254,122,39,0.1)", padding: "1px 6px", borderRadius: "3px" }}>Extracted Value</span>
                        <span style={{ border: "1px dashed rgba(254,122,39,0.5)", background: "rgba(254,122,39,0.1)", padding: "1px 6px", borderRadius: "3px" }}>$4,250.00</span>
                      </div>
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
                      <span><i className="bi bi-check-circle-fill me-1" /> AI Output (Simulated Demo)</span>
                      <span style={{ background: "rgba(16,185,129,0.2)", padding: "2px 8px", borderRadius: "10px", color: B.green }}>99.8% Accuracy</span>
                    </div>
                    <table style={{ width: "100%", fontSize: "0.75rem", color: "white" }}>
                      <thead>
                        <tr style={{ color: "#94A3B8", borderBottom: "1px solid #334155" }}>
                          <th style={{ paddingBottom: "8px" }}>Field</th>
                          <th style={{ paddingBottom: "8px" }}>Value</th>
                          <th style={{ paddingBottom: "8px" }}>Conf</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[["Record ID", "REC-84729", "99%"], ["Amount", "$4,250.00", "100%"], ["Status", "Validated", "98%"]].map((row, i) => (
                          <tr key={i} style={{ borderBottom: "1px solid #334155" }}>
                            <td style={{ padding: "10px 0", color: "#94A3B8" }}>{row[0]}</td>
                            <td style={{ padding: "10px 0", fontWeight: 700 }}>{row[1]}</td>
                            <td style={{ padding: "10px 0", color: B.green }}>{row[2]}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <div style={{ marginTop: "15px", background: B.orange, color: "white", textAlign: "center", padding: "8px", borderRadius: "6px", fontSize: "0.8rem", fontWeight: 700 }}>
                      <i className="bi bi-database-up me-1" /> Ready for Action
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
          </div>
        </section>

        {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â• FEATURES â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
        <section style={{ background: "white", padding: "80px 0" }}>
          <div className="container">
            <div className="text-center mb-5" data-aos="fade-up">
              <h2 style={{ fontSize: "clamp(1.8rem,3vw,2.5rem)", fontWeight: 900, color: B.text1 }}>Healthcare Data Features</h2>
              <p style={{ color: B.text2, fontSize: "1.05rem", maxWidth: "600px", margin: "10px auto 0" }}>Secure and accurate medical record management.</p>
            </div>

            <div className="row g-4">
              {[
                { step: "01", title: "Medical Chart Parsing", icon: "bi-exclamation-triangle", color: "#EF4444", desc: "Extract conditions, vitals, and notes from unstructured text." },
                { step: "02", title: "Billing Automation", icon: "bi-cpu", color: B.orange, desc: "Translate clinical notes into accurate ICD/CPT codes." },
                { step: "03", title: "Compliance Checks", icon: "bi-graph-up-arrow", color: "#10B981", desc: "Ensure all data handling meets strict Healthcare Data Privacy requirements." }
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
                See Healthcare Agent in Action
              </h2>
              <p style={{ color: B.text2, fontSize: "1rem", maxWidth: "620px", lineHeight: 1.7, margin: "0 auto" }}>
                Watch how our Healthcare Data Privacy-compliant AI extracts data from medical charts and intake forms.
              </p>
            </div>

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

            <div style={{ display: "flex", background: "white", border: `1px solid ${B.border}`, borderRadius: "50px", padding: "6px", marginBottom: "32px", gap: "6px", overflowX: "auto", boxShadow: "0 4px 15px rgba(0,0,0,0.03)" }}>
              {[
                { s: 0, label: "Source Data", icon: "bi-file-earmark-text" },
                { s: 1, label: "AI Processing", icon: "bi-cpu" },
                { s: 2, label: "Structured Data", icon: "bi-table" },
                { s: 3, label: "Analytics Dashboard", icon: "bi-bar-chart-line" },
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

            {step === 0 && (
              <div className="row g-4" data-aos="fade-up">
                <div className="col-lg-7">
                  <div style={{ marginBottom: "10px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontSize: "0.82rem", fontWeight: 600, color: B.text2 }}>ðŸ“„ Source Data Preview</span>
                    <span style={{ fontSize: "0.72rem", color: B.text3, background: B.bg, padding: "3px 10px", borderRadius: "4px", border: `1px solid ${B.border}` }}>Data Record</span>
                  </div>
                  <PaperDocument ind={ind} scannedFields={0} isScanning={false} />
                </div>
                <div className="col-lg-5">
                  <div style={{ background: "white", border: `1px solid ${B.border}`, borderRadius: "10px", padding: "24px", height: "100%" }}>
                    <h4 style={{ fontSize: "1rem", fontWeight: 800, color: B.text1, marginBottom: "20px" }}>Record Details</h4>
                    <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "28px" }}>
                      {[
                        { l: "Record Category", v: ind.label },
                        { l: "Fields to Process", v: `${ind.document.fields.length} fields` },
                        { l: "Engine Engine", v: "Vision AI + NLP" },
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
                      <i className="bi bi-cpu-fill" />Start AI Processing
                    </button>
                    <p style={{ color: B.text3, fontSize: "0.75rem", textAlign: "center", marginTop: "10px" }}>
                      Watch AI process all {ind.document.fields.length} fields in real-time
                    </p>
                  </div>
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <div style={{ background: `rgba(254,122,39,0.06)`, border: `1px solid rgba(254,122,39,0.25)`, borderRadius: "6px", padding: "10px 18px", marginBottom: "24px", display: "flex", alignItems: "center", gap: "10px" }}>
                  <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: B.orange, animation: "blink 0.8s step-end infinite", flexShrink: 0 }} />
                  <span style={{ fontSize: "0.82rem", fontWeight: 600, color: B.orange }}>
                    AI Processing Engine Running — {ind.document.invoiceNo} — Field {Math.min(scanned, ind.document.fields.length)} of {ind.document.fields.length} processed
                  </span>
                  {scanned >= ind.document.fields.length && (
                    <span style={{ marginLeft: "auto", fontSize: "0.78rem", fontWeight: 700, color: B.green }}>âœ“ Complete</span>
                  )}
                </div>
                <div className="row g-4 align-items-stretch">
                  <div className="col-lg-7">
                    <div style={{ marginBottom: "8px", fontSize: "0.82rem", fontWeight: 600, color: B.text2 }}>ðŸ“„ Source Data — AI Active</div>
                    <PaperDocument ind={ind} scannedFields={scanned} isScanning={true} />
                  </div>
                  <div className="col-lg-5">
                    <div style={{ marginBottom: "8px", fontSize: "0.82rem", fontWeight: 600, color: B.text2 }}>ðŸ–¥ Engine Log</div>
                    <ExtractionPanel ind={ind} scannedFields={scanned} />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div style={{ animation: "fadeUp 0.4s ease" }}>
                <div style={{ background: B.greenBg, border: `1px solid rgba(5,150,105,0.25)`, borderRadius: "6px", padding: "10px 18px", marginBottom: "24px", display: "flex", alignItems: "center", gap: "10px" }}>
                  <i className="bi bi-check-circle-fill" style={{ color: B.green }} />
                  <span style={{ fontSize: "0.82rem", fontWeight: 600, color: B.green }}>
                    Processing complete — {ind.document.fields.length} fields captured (illustrative demo data — not a real customer). Validated and ready.
                  </span>
                  <button onClick={() => { setIsAutoPlay(false); setStep(3); }} style={{ marginLeft: "auto", background: B.orange, color: "white", border: "none", borderRadius: "5px", padding: "5px 16px", fontSize: "0.78rem", fontWeight: 700, cursor: "pointer" }}>
                    View Analytics â†’
                  </button>
                </div>
                <div style={{ marginBottom: "10px", fontSize: "0.82rem", fontWeight: 600, color: B.text2 }}>ðŸ“Š Structured Data — Spreadsheet View</div>
                <ExcelPreview ind={ind} onToast={setToast} />
              </div>
            )}

            {step === 3 && (
              <div style={{ animation: "fadeUp 0.4s ease" }}>
                <div style={{ background: B.blueBg, border: "1px solid rgba(37,99,235,0.2)", borderRadius: "6px", padding: "10px 18px", marginBottom: "24px", display: "flex", alignItems: "center", gap: "10px" }}>
                  <i className="bi bi-info-circle-fill" style={{ color: B.blue }} />
                  <span style={{ fontSize: "0.82rem", fontWeight: 600, color: B.blue }}>
                    Sample analytics view. Your production dashboard aggregates all records in real time.
                  </span>
                  <a href="#contact-form" style={{ marginLeft: "auto", fontSize: "0.78rem", fontWeight: 700, color: B.orange, textDecoration: "none" }}>Request Access â†’</a>
                </div>
                <Dashboard ind={ind} />
              </div>
            )}
          </div>
        </section>

        {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â• ROI CALCULATOR â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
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
                  Use the sliders to see how much money and time your team can save annually by switching to AI processing.
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: "25px" }}>
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                      <span style={{ fontSize: "0.85rem", fontWeight: 700, color: B.text1 }}>Patient Records Daily</span>
                      <span style={{ fontSize: "0.85rem", fontWeight: 800, color: B.orange }}>{roiDocs.toLocaleString()}</span>
                    </div>
                    <input type="range" min="100" max="50000" step="100" value={roiDocs} onChange={(e) => setRoiDocs(Number(e.target.value))} />
                  </div>

                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                      <span style={{ fontSize: "0.85rem", fontWeight: 700, color: B.text1 }}>Minutes per Chart</span>
                      <span style={{ fontSize: "0.85rem", fontWeight: 800, color: B.orange }}>{roiMins}</span>
                    </div>
                    <input type="range" min="1" max="30" step="1" value={roiMins} onChange={(e) => setRoiMins(Number(e.target.value))} />
                  </div>

                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                      <span style={{ fontSize: "0.85rem", fontWeight: 700, color: B.text1 }}>Hourly Admin Cost</span>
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
                    <div style={{ fontSize: "0.85rem", color: "#64748B", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "5px" }}>Annual Savings</div>
                    <div style={{ fontSize: "clamp(2.5rem, 4vw, 3.5rem)", fontWeight: 900, color: B.green, lineHeight: 1 }}>${roiSavedMoney.toLocaleString()}</div>
                  </div>

                  <div className="resp-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                    <div style={{ background: "white", border: "1px solid rgba(0,0,0,0.05)", borderRadius: "12px", padding: "20px", textAlign: "center", boxShadow: "0 4px 15px rgba(0,0,0,0.02)" }}>
                      <div style={{ fontSize: "0.75rem", color: "#64748B", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "5px" }}>Hours Saved</div>
                      <div style={{ fontSize: "1.8rem", fontWeight: 900, color: B.navy, lineHeight: 1 }}>{roiHrsSaved.toLocaleString()}</div>
                    </div>
                    <div style={{ background: "white", border: "1px solid rgba(0,0,0,0.05)", borderRadius: "12px", padding: "20px", textAlign: "center", boxShadow: "0 4px 15px rgba(0,0,0,0.02)" }}>
                      <div style={{ fontSize: "0.75rem", color: "#64748B", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "5px" }}>ROI</div>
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
                { v: counts.docs.toLocaleString() + "+", l: "Records Processed", s: "Securely", icon: "bi-file-medical", c: B.orange },
                { v: counts.acc + "%", l: "Data Accuracy", s: "Clinical grade", icon: "bi-heart-pulse", c: "#10B981" },
                { v: counts.saved + "%", l: "Healthcare Data Privacy Compliant", s: "Certified", icon: "bi-shield-lock", c: "#6366F1" },
                { v: counts.clients + "+", l: "Hours Saved/Wk", s: "Per clinic", icon: "bi-clock-history", c: "#F59E0B" },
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

        {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â• LEAD FORM â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
        <section id="contact-form" style={{ background: "white", padding: "80px 0" }}>
          <div className="container">
            <div className="text-center mb-5" data-aos="fade-up">
              <h2 style={{ fontSize: "clamp(1.8rem,3vw,2.5rem)", fontWeight: 900, color: B.text1, marginBottom: "16px" }}>Contact Us For More</h2>
              <p style={{ fontSize: "1.05rem", color: B.text2, maxWidth: "600px", margin: "0 auto" }}>Contact us to learn more about the Medical Records AI solution.</p>
            </div>
            <div className="row justify-content-center">
              <div className="col-lg-10">
                <div style={{ background: "white", border: `1px solid ${B.border}`, borderRadius: "12px", overflow: "hidden", boxShadow: "0 8px 32px rgba(0,0,0,0.06)" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr" }} className="etl-form-grid">
                    <div style={{ padding: "24px 28px", borderRight: `1px solid ${B.border}` }}>
                      {!submitted ? (
                        <>
                          <div style={{ marginBottom: "20px" }}>
                            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: `rgba(254,122,39,0.08)`, border: `1px solid rgba(254,122,39,0.2)`, borderRadius: "5px", padding: "4px 12px", marginBottom: "14px" }}>
                              <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: B.orange, animation: "blink 1.5s step-end infinite" }} />
                              <span style={{ fontSize: "0.72rem", fontWeight: 700, color: B.orange, textTransform: "uppercase", letterSpacing: "0.1em" }}>Free 14-Day Trial · No Credit Card</span>
                            </div>
                            <h2 style={{ fontSize: "1.6rem", fontWeight: 900, color: B.text1, lineHeight: 1.2, marginBottom: "8px" }}>Request a Personalised Demo</h2>
                            <p style={{ color: B.text2, fontSize: "0.88rem", lineHeight: 1.65, margin: 0 }}>We'll configure a sandbox with your actual data formats at no cost.</p>
                          </div>
                          <form onSubmit={handleDemoSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                            <div className="resp-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                              <div>
                                <label style={{ fontSize: "0.75rem", fontWeight: 600, color: B.text2, marginBottom: "4px", display: "block" }}>Full Name</label>
                                <input type="text" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={{ width: "100%", padding: "10px 14px", border: `1px solid ${B.border}`, borderRadius: "6px", fontSize: "0.9rem" }} placeholder="John Doe" />
                              </div>
                              <div>
                                <label style={{ fontSize: "0.75rem", fontWeight: 600, color: B.text2, marginBottom: "4px", display: "block" }}>Work Email</label>
                                <input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={{ width: "100%", padding: "10px 14px", border: `1px solid ${B.border}`, borderRadius: "6px", fontSize: "0.9rem" }} placeholder="john@company.com" />
                              </div>
                            </div>
                            <div>
                              <label style={{ fontSize: "0.75rem", fontWeight: 600, color: B.text2, marginBottom: "4px", display: "block" }}>Company Name</label>
                              <input type="text" required value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} style={{ width: "100%", padding: "10px 14px", border: `1px solid ${B.border}`, borderRadius: "6px", fontSize: "0.9rem" }} placeholder="Acme Corp" />
                            </div>
                            <button type="submit" disabled={isSubmitting} className="etl-primary" style={{ marginTop: "10px", width: "100%", background: B.navy, color: "white", border: "none", borderRadius: "6px", padding: "12px", fontWeight: 700, fontSize: "0.95rem", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                              {isSubmitting ? <span className="spinner-border spinner-border-sm" /> : <><i className="bi bi-send-fill" /> Request Access</>}
                            </button>
                            <p style={{ fontSize: "0.7rem", color: B.text3, textAlign: "center", margin: 0, marginTop: "8px" }}>By submitting, you agree to our Terms and Privacy Policy.</p>
                          </form>
                        </>
                      ) : (
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", textAlign: "center", padding: "20px" }}>
                          <div style={{ width: "60px", height: "60px", borderRadius: "50%", background: B.greenBg, color: B.green, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2rem", marginBottom: "20px" }}>
                            <i className="bi bi-check-lg" />
                          </div>
                          <h3 style={{ fontSize: "1.4rem", fontWeight: 800, color: B.text1, marginBottom: "10px" }}>Request Received!</h3>
                          <p style={{ color: B.text2, fontSize: "0.9rem", lineHeight: 1.6 }}>Thank you for your interest. Our product team will review your requirements and reach out within 24 hours to schedule your demo.</p>
                        </div>
                      )}
                    </div>
                    <div style={{ background: B.bg, padding: "24px 28px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                      <h4 style={{ fontSize: "1.1rem", fontWeight: 800, color: B.text1, marginBottom: "16px" }}>Why choose Flyhii?</h4>
                      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "14px" }}>
                        {[
                          { t: "Instant Setup", d: "No templates or long implementation cycles. Works day 1." },
                          { t: "Enterprise Security", d: "SOC2 compliant, end-to-end encryption for your sensitive data." },
                          { t: "Seamless Integration", d: "REST APIs, Webhooks, and native connectors for major ERPs." },
                        ].map((li, i) => (
                          <li key={i} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                            <i className="bi bi-check-circle-fill" style={{ color: B.orange, marginTop: "2px" }} />
                            <div>
                              <div style={{ fontWeight: 700, fontSize: "0.9rem", color: B.navy }}>{li.t}</div>
                              <div style={{ fontSize: "0.8rem", color: B.text2, marginTop: "2px" }}>{li.d}</div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>
    
      <KickOffSection title="Kick off your project in 2-4 weeks." />
</>
  );
}
