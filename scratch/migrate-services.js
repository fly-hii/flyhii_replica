const fs = require("fs");
const path = require("path");

const SOURCE_DIR = "/Users/aravindbontha/flyhii_Web_prod/services";
const TARGET_DIR = "/Users/aravindbontha/flyhii_Web_prod/src/app/services";

// Helper function to recursively find all .html files
function getFiles(dir, files_ = []) {
  const files = fs.readdirSync(dir);
  for (const i in files) {
    const name = path.join(dir, files[i]);
    if (fs.statSync(name).isDirectory()) {
      getFiles(name, files_);
    } else if (name.endsWith(".html")) {
      files_.push(name);
    }
  }
  return files_;
}

// Convert HTML content inside <main> to valid React JSX
function convertHtmlToJsx(htmlContent, pageTitle, relPath) {
  // Extract content inside <main>...</main>
  const mainRegex = /<main[^>]*>([\s\S]*?)<\/main>/i;
  const match = htmlContent.match(mainRegex);
  if (!match) {
    console.error("No <main> section found in HTML.");
    return null;
  }
  let jsx = match[1];

  // Clean HTML comments
  jsx = jsx.replace(/<!--[\s\S]*?-->/g, "");

  // Replace class= with className= (handles double quotes, single quotes, and unquoted)
  jsx = jsx.replace(/\bclass="([^"]*)"/g, 'className="$1"');
  jsx = jsx.replace(/\bclass='([^']*)'/g, 'className="$1"');
  jsx = jsx.replace(/\bclass=([a-zA-Z0-9_-]+)/g, 'className="$1"');

  // Fix self-closing tags
  const tagsToClose = ["img", "input", "br", "hr", "meta", "link"];
  tagsToClose.forEach((tag) => {
    // Replace <tag ...> with <tag ... /> if not already self-closed
    const regex = new RegExp(`<(${tag})\\b([^>]*?)(?<!\\/)>`, "gi");
    jsx = jsx.replace(regex, "<$1$2 />");
  });

  // Fix inline styles in React
  jsx = jsx.replace(/style="([^"]*)"/g, (match, styleStr) => {
    const reactStyle = styleStr
      .split(";")
      .filter((s) => s.trim())
      .map((s) => {
        const parts = s.split(":");
        if (parts.length < 2) return "";
        const key = parts[0].trim().replace(/-([a-z])/g, (g) => g[1].toUpperCase());
        const value = parts.slice(1).join(":").trim();
        const isNum = !isNaN(value) && value !== "";
        return `"${key}": ${isNum ? value : `"${value}"`}`;
      })
      .filter(Boolean)
      .join(", ");
    return `style={{ ${reactStyle} }}`;
  });

  // Replace image paths: ../assets/ or assets/ with /assets/
  jsx = jsx.replace(/(src|href)="(\.\.\/)+assets\//g, '$1="/assets/');
  jsx = jsx.replace(/(src|href)="assets\//g, '$1="/assets/');

  // Replace links: e.g. ../index.html to /, ../about.html to /about
  jsx = jsx.replace(/href="(\.\.\/)+index\.html(#\w+)?"/g, 'href="/$2"');
  jsx = jsx.replace(/href="index\.html(#\w+)?"/g, 'href="/$2"');

  // Replace relative service links
  jsx = jsx.replace(/href="([^"]+?)\.html"/g, 'href="$1"');

  // Fix missing closing div for page-title wrapper around breadcrumbs
  // ONLY if it is immediately followed by a section tag (meaning there is no title-wrapper)
  if (!htmlContent.includes("title-wrapper")) {
    jsx = jsx.replace(/(<\/ol>\s*<\/nav>\s*<\/div>)(\s*)(?=\s*<section)/gi, "$1</div>$2");
  }

  // Fix missing closing div for table-responsive inside enterprise-solutions.html
  jsx = jsx.replace(
    /(<\/table>)(\s*)(?=\s*<div className="d-flex justify-content-center">)/gi,
    "$1</div>$2"
  );

  // Fix unclosed container div inside enterprise-solutions.html (the service-process section container)
  if (relPath.includes("enterprise-solutions")) {
    jsx = jsx.replace(/(enterprise services \(1\)\.png"[^>]*?\/>\s*<\/div>)(\s*)(?=<\/section>)/gi, "$1</div>$2");
  }

  // Fix unclosed container div right before </section> (fixes all files with testimonial contact buttons at the end)
  jsx = jsx.replace(/(<\/a>)(\s*)(?=<\/section>)/gi, "$1</div>$2");

  // Clean up stray double quotes e.g. className="service-link"" -> className="service-link"
  jsx = jsx.replace(/className="([^"]*)""/g, 'className="$1"');

  // Replace onclick attribute in HTML
  jsx = jsx.replace(/onclick="showCalendar\(\);\s*(return false;)*"/gi, "onClick={showCalendar}");
  jsx = jsx.replace(/onclick='showCalendar\(\);\s*(return false;)*'/gi, "onClick={showCalendar}");

  // Fix style blocks: wrap raw CSS text in {`...`} so React doesn't parse curly braces as JS expressions
  jsx = jsx.replace(/<style[^>]*>([\s\S]*?)<\/style>/gi, (match, styleContent) => {
    return `<style>{\`${styleContent}\`}</style>`;
  });

  // Replace Quote Request form with React Quote Request component
  const quoteFormRegex = /<form[^>]*?action="forms\/get-a-quote\.php"[\s\S]*?<\/form>/i;
  const quoteFormRegex2 = /<form[^>]*?action="forms\/contact\.php"[\s\S]*?<\/form>/i;
  const quoteFormRegex3 = /<form[^>]*?class="php-email-form"[\s\S]*?<\/form>/i;
  const quoteFormRegex4 = /<form[^>]*?className="php-email-form"[\s\S]*?<\/form>/i;

  const reactFormCode = `
            <form onSubmit={handleQuoteSubmit} className="php-email-form">
              <div className="form-group mb-3">
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Your Name"
                  value={quoteData.name}
                  onChange={handleQuoteChange}
                  required
                />
              </div>
              <div className="form-group mb-3">
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Your Email"
                  value={quoteData.email}
                  onChange={handleQuoteChange}
                  required
                />
              </div>
              <div className="form-group mb-3">
                <input
                  type="tel"
                  name="phone"
                  className="form-control"
                  placeholder="Your Phone"
                  value={quoteData.phone}
                  onChange={handleQuoteChange}
                />
              </div>
              <div className="form-group mb-4">
                <textarea
                  className="form-control"
                  name="message"
                  rows={5}
                  placeholder="Tell us about your project requirements..."
                  value={quoteData.message}
                  onChange={handleQuoteChange}
                  required
                ></textarea>
              </div>

              <div className="my-3">
                {quoteStatus.loading && <div className="loading" style={{ display: "block" }}>Loading</div>}
                {quoteStatus.error && (
                  <div className="error-message" style={{ display: "block" }}>
                    {quoteStatus.error}
                  </div>
                )}
                {quoteStatus.success && (
                  <div className="sent-message" style={{ display: "block" }}>
                    Your quote request has been sent. Thank you!
                  </div>
                )}
              </div>

              <button type="submit" className="btn-submit w-100" disabled={quoteStatus.loading}>
                Request Quote
              </button>
            </form>
  `;

  if (quoteFormRegex.test(jsx)) {
    jsx = jsx.replace(quoteFormRegex, reactFormCode);
  } else if (quoteFormRegex2.test(jsx)) {
    jsx = jsx.replace(quoteFormRegex2, reactFormCode);
  } else if (quoteFormRegex3.test(jsx)) {
    jsx = jsx.replace(quoteFormRegex3, reactFormCode);
  } else if (quoteFormRegex4.test(jsx)) {
    jsx = jsx.replace(quoteFormRegex4, reactFormCode);
  }

  // Build the complete React component file content
  const pageCode = `"use client";

import { useState } from "react";
import Link from "next/link";

export default function ServicePage() {
  const [quoteData, setQuoteData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [quoteStatus, setQuoteStatus] = useState({
    loading: false,
    error: "",
    success: false,
  });

  const handleQuoteChange = (e) => {
    const { name, value } = e.target;
    setQuoteData((prev) => ({ ...prev, [name]: value }));
  };

  const handleQuoteSubmit = async (e) => {
    e.preventDefault();
    setQuoteStatus({ loading: true, error: "", success: false });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...quoteData,
          subject: "Service Quote Request - ${pageTitle}",
          message: \`Phone: \${quoteData.phone}\\n\\nRequirements:\\n\${quoteData.message}\`,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setQuoteStatus({ loading: false, error: "", success: true });
        setQuoteData({ name: "", email: "", phone: "", message: "" });
      } else {
        setQuoteStatus({
          loading: false,
          error: result.error || "Failed to submit quote request. Please try again.",
          success: false,
        });
      }
    } catch (err) {
      console.error(err);
      setQuoteStatus({
        loading: false,
        error: "Server connection failed. Please try again later.",
        success: false,
      });
    }
  };

  const showCalendar = (e) => {
    e.preventDefault();
    const url =
      "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3GEDCwwu04fEVVL3JLwv3t3kFQ0WkuqKXFa4Qsa7PRknd7iMHZsodXgRfUyy5XoZIPV1kOlGv2?gv=true";
    window.open(
      url,
      "calendarWindow",
      "width=700,height=700,top=100,left=100"
    );
  };

  return (
    <>
      ${jsx.trim()}
    </>
  );
}
`;

  return pageCode;
}

// Main execution block
const htmlFiles = getFiles(SOURCE_DIR);
console.log(`Found ${htmlFiles.length} HTML files to migrate.`);

htmlFiles.forEach((file) => {
  const relPath = path.relative(SOURCE_DIR, file);
  const routePath = relPath.replace(/\.html$/, "");
  const targetPageDir = path.join(TARGET_DIR, routePath);
  const targetPageFile = path.join(targetPageDir, "page.js");

  console.log(`Migrating: ${relPath} -> ${targetPageFile}`);

  const htmlContent = fs.readFileSync(file, "utf8");

  // Extract page title
  const titleMatch = htmlContent.match(/<title>([\s\S]*?)<\/title>/i);
  const pageTitle = titleMatch ? titleMatch[1].trim() : "Service details";

  const jsxContent = convertHtmlToJsx(htmlContent, pageTitle, relPath);

  if (jsxContent) {
    fs.mkdirSync(targetPageDir, { recursive: true });
    fs.writeFileSync(targetPageFile, jsxContent, "utf8");
    console.log(`Successfully migrated ${relPath}`);
  } else {
    console.error(`Failed to migrate ${relPath}`);
  }
});
