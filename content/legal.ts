import { siteContent } from "@/content/site";

export interface LegalSectionItem {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalDocumentContent {
  seo: {
    title: string;
    description: string;
  };
  title: string;
  eyebrow: string;
  lastUpdated: string;
  reviewNotice: string;
  intro: string;
  sections: LegalSectionItem[];
}

export const privacyPolicyContent: LegalDocumentContent = {
  seo: {
    title: "Privacy Policy | Flyhii Solutions Private Limited",
    description:
      "How Flyhii Solutions Private Limited collects, uses, retains, and safeguards personal information submitted through flyhii.in.",
  },
  eyebrow: "Legal & Data Practices",
  title: "Privacy Policy",
  lastUpdated: "[CONFIRM: legal review & effective date]",
  reviewNotice:
    "[CONFIRM: legal review required — have legal counsel review and confirm final effective dates, retention durations, and DPO/grievance officer details before publishing.]",
  intro: `This Privacy Policy explains how ${siteContent.companyName} ("Flyhii", "we", "our") handles personal information collected via our website, contact forms, waitlist submissions, and career applications.`,
  sections: [
    {
      id: "information-collected",
      heading: "1. Information We Collect",
      paragraphs: [
        "When you voluntarily submit a demo booking, inquiry form, waitlist form, or job application, we collect only the details needed to respond to your request:",
      ],
      bullets: [
        "Contact details: full name, work email address, telephone or WhatsApp number, and company name.",
        "Project context: selected service or solution interest and inquiry message.",
        "Recruitment materials: PDF resumes, portfolio URLs, experience summary, and cover notes submitted on our Careers page.",
        "Technical request metadata: basic server logs (such as IP address for abuse rate-limiting) processed transiently.",
      ],
    },
    {
      id: "how-we-use-data",
      heading: "2. How We Use Information",
      paragraphs: [
        "We process submitted data strictly for legitimate business communication and recruitment evaluation:",
      ],
      bullets: [
        "Responding to software consulting, AI architecture, or solution demo requests.",
        "Coordinating Flyhii AI early-access walkthroughs requested via the waitlist.",
        "Evaluating candidate applications submitted to our careers team.",
        "Maintaining site reliability and preventing automated spam submissions.",
      ],
    },
    {
      id: "analytics-and-cookies",
      heading: "3. Cookies & Analytics",
      paragraphs: [
        "[CONFIRM: legal review — list active first-party or third-party analytics/cookies if enabled on production deployment; currently forms operate without advertising trackers.]",
      ],
    },
    {
      id: "data-sharing",
      heading: "4. Service Providers & Sharing",
      paragraphs: [
        "We do not sell personal information to third-party data brokers. Website form submissions may be transmitted through our configured email delivery processor strictly to deliver messages to our team at " +
          siteContent.contact.email +
          ".",
      ],
    },
    {
      id: "retention-and-security",
      heading: "5. Data Retention & Security Practices",
      paragraphs: [
        "We retain inquiry and recruitment submissions only as long as necessary for the stated communication or hiring process [CONFIRM: exact retention period in months under internal policy]. Submissions are transmitted over encrypted HTTPS connections.",
      ],
    },
    {
      id: "your-rights",
      heading: "6. Your Choices & Rights",
      paragraphs: [
        `Applicable data protection frameworks (including India's Digital Personal Data Protection Act rules as notified) provide rights to request access, correction, or deletion of personal information you submitted. Write to us at ${siteContent.contact.email} to submit a request [CONFIRM: designated Grievance Officer details if required].`,
      ],
    },
    {
      id: "contact-privacy",
      heading: "7. Contact Information",
      paragraphs: [
        `${siteContent.companyName}, ${siteContent.contact.address}. Email: ${siteContent.contact.email} | Phone: ${siteContent.contact.phone}.`,
      ],
    },
  ],
};

export const termsContent: LegalDocumentContent = {
  seo: {
    title: "Terms & Conditions | Flyhii Solutions Private Limited",
    description:
      "Terms and conditions governing use of the Flyhii Solutions Private Limited website and interactive demonstrations.",
  },
  eyebrow: "Legal & Usage Terms",
  title: "Terms & Conditions",
  lastUpdated: "[CONFIRM: legal review & effective date]",
  reviewNotice:
    "[CONFIRM: legal review required — have corporate counsel verify limitation of liability, intellectual property notices, and jurisdiction text before commercial rollout.]",
  intro: `By accessing or using this website operated by ${siteContent.companyName}, you agree to these website Terms & Conditions. Commercial software engineering, consulting, and enterprise licensing remain governed exclusively by separately executed written agreements (MSA/SOW).`,
  sections: [
    {
      id: "website-purpose",
      heading: "1. Informational & Illustrative Scope",
      paragraphs: [
        "All service descriptions, capability summaries, interactive 'Sample data' previews, and test/demo-environment benchmarks presented on this website are illustrative only. They do not constitute a binding service-level warranty, legal advice, financial advice, or medical diagnosis tool.",
      ],
    },
    {
      id: "intellectual-property",
      heading: "2. Intellectual Property",
      paragraphs: [
        `Unless explicitly noted otherwise, the Flyhii name, original visual assets, site copy, and code examples published on this website belong to ${siteContent.companyName}. Client-owned project IP under paid engagements is governed strictly by your signed Master Services Agreement.`,
      ],
    },
    {
      id: "acceptable-use",
      heading: "3. Acceptable Use of Forms & Demos",
      paragraphs: [
        "You agree not to submit unlawful, malicious, or confidential third-party records into public contact, waitlist, or career forms, and not to attempt automated scraping, stress-testing, or bypassing of rate-limiting safeguards.",
      ],
    },
    {
      id: "third-party-links",
      heading: "4. External Links",
      paragraphs: [
        "References to third-party platforms (such as Google Maps, WhatsApp, LinkedIn, or Instagram) lead to external properties governed by those providers' own terms and privacy policies.",
      ],
    },
    {
      id: "disclaimers-liability",
      heading: "5. Disclaimers & Limitation of Liability",
      paragraphs: [
        `To the maximum extent permitted by applicable law, this informational website is provided "as is" without implied warranties of uninterrupted availability. ${siteContent.companyName} shall not be liable for indirect or consequential damages arising solely from informational website browsing [CONFIRM: counsel review of liability cap wording].`,
      ],
    },
    {
      id: "governing-law",
      heading: "6. Governing Law & Jurisdiction",
      paragraphs: [
        "These website terms are governed by the laws of India, with disputes subject to the courts having jurisdiction in Hyderabad, Telangana, India [CONFIRM: legal review].",
      ],
    },
    {
      id: "contact-terms",
      heading: "7. Questions Regarding These Terms",
      paragraphs: [
        `Please direct legal or terms inquiries to ${siteContent.contact.email} or write to ${siteContent.companyName}, ${siteContent.contact.address}.`,
      ],
    },
  ],
};
