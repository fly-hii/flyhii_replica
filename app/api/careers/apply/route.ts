import { NextRequest, NextResponse } from "next/server";
import {
  jobApplicationSchema,
  MAX_RESUME_BYTES,
} from "@/lib/validation/jobApplication";
import { siteContent } from "@/content/site";
import {
  checkRateLimit,
  escapeHtml,
  getClientIp,
  sendResendEmail,
} from "@/lib/server/emailHelpers";

function isPdfMagicBytes(bytes: Uint8Array): boolean {
  // %PDF- = 0x25 0x50 0x44 0x46 0x2D
  return (
    bytes.length >= 5 &&
    bytes[0] === 0x25 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x44 &&
    bytes[3] === 0x46 &&
    bytes[4] === 0x2d
  );
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const rate = checkRateLimit("careers-apply", ip, 4);

  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message: "Too many application submissions. Please try again later.",
      },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid multipart form upload." },
      { status: 400 }
    );
  }

  const rawFields = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    roleId: String(formData.get("roleId") ?? ""),
    roleTitle: String(formData.get("roleTitle") ?? ""),
    experienceYears: String(formData.get("experienceYears") ?? ""),
    portfolioUrl: String(formData.get("portfolioUrl") ?? ""),
    coverNote: String(formData.get("coverNote") ?? ""),
    companyWebsite: String(formData.get("companyWebsite") ?? ""),
  };

  if (rawFields.companyWebsite.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      message: "Your application has been submitted.",
    });
  }

  const parsed = jobApplicationSchema.safeParse(rawFields);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please check your form details and try again.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const uploadedFile = formData.get("resume");
  if (!(uploadedFile instanceof File)) {
    return NextResponse.json(
      { ok: false, message: "Please attach your resume as a PDF file." },
      { status: 400 }
    );
  }

  if (uploadedFile.size <= 0 || uploadedFile.size > MAX_RESUME_BYTES) {
    return NextResponse.json(
      { ok: false, message: "Resume PDF must be non-empty and 5 MB or smaller." },
      { status: 400 }
    );
  }

  const arrayBuffer = await uploadedFile.arrayBuffer();
  const byteArray = new Uint8Array(arrayBuffer);

  if (!isPdfMagicBytes(byteArray)) {
    return NextResponse.json(
      { ok: false, message: "Uploaded file is not a valid PDF document." },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;
  const toEmail =
    process.env.CAREERS_TO_EMAIL ??
    process.env.CONTACT_TO_EMAIL ??
    siteContent.contact.careersEmail;

  if (!resendApiKey || !fromEmail || !toEmail) {
    return NextResponse.json(
      {
        ok: false,
        code: "EMAIL_NOT_CONFIGURED",
        message: `Automated careers email delivery is not configured yet. Please send your resume directly to ${siteContent.contact.careersEmail}.`,
      },
      { status: 503 }
    );
  }

  const safeFilename =
    uploadedFile.name.replace(/[^a-zA-Z0-9._-]/g, "_") || "resume.pdf";
  const base64Pdf = Buffer.from(byteArray).toString("base64");

  const { name, email, phone, roleTitle, experienceYears, portfolioUrl, coverNote } =
    parsed.data;

  try {
    await sendResendEmail({
      apiKey: resendApiKey,
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `Careers Application — ${roleTitle} (${name})`,
      html: `
        <h2>New Careers Application</h2>
        <p><strong>Role:</strong> ${escapeHtml(roleTitle)}</p>
        <p><strong>Candidate:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Experience:</strong> ${escapeHtml(experienceYears)}</p>
        <p><strong>Portfolio / LinkedIn:</strong> ${
          portfolioUrl ? escapeHtml(portfolioUrl) : "Not provided"
        }</p>
        <p><strong>Note:</strong></p>
        <p>${escapeHtml(coverNote).replace(/\n/g, "<br />")}</p>
      `,
      attachments: [
        {
          filename: safeFilename.endsWith(".pdf") ? safeFilename : `${safeFilename}.pdf`,
          content: base64Pdf,
        },
      ],
    });

    return NextResponse.json({
      ok: true,
      message: "Thank you! Your application and PDF resume have been submitted.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: `Unable to transmit application right now. Please email ${siteContent.contact.careersEmail}.`,
      },
      { status: 502 }
    );
  }
}
