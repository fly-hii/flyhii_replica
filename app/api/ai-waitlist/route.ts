import { NextRequest, NextResponse } from "next/server";
import { aiWaitlistSchema } from "@/lib/validation/aiWaitlist";
import { siteContent } from "@/content/site";
import {
  checkRateLimit,
  escapeHtml,
  getClientIp,
  sendResendEmail,
} from "@/lib/server/emailHelpers";

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const rate = checkRateLimit("ai-waitlist", ip);

  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message: "Too many submissions from your connection. Please try again later.",
      },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = aiWaitlistSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please review the highlighted fields and try again.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const { name, email, company, role, useCase, companyWebsite } = parsed.data;
  if (companyWebsite && companyWebsite.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      message: "Thank you—your request has been recorded for Flyhii AI early access.",
    });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;
  const toEmail = process.env.CONTACT_TO_EMAIL ?? siteContent.contact.email;

  if (!resendApiKey || !fromEmail || !toEmail) {
    return NextResponse.json(
      {
        ok: false,
        code: "EMAIL_NOT_CONFIGURED",
        message: `Automated email delivery is not configured on this server yet. Please reach us directly at ${siteContent.contact.email}.`,
      },
      { status: 503 }
    );
  }

  try {
    await sendResendEmail({
      apiKey: resendApiKey,
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `Flyhii AI Waitlist / Demo Request — ${company} (${name})`,
      html: `
        <h2>New Flyhii AI Waitlist / Demo Request</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Company:</strong> ${escapeHtml(company)}</p>
        <p><strong>Role:</strong> ${escapeHtml(role)}</p>
        <p><strong>Intended Use Case:</strong></p>
        <p>${escapeHtml(useCase).replace(/\n/g, "<br />")}</p>
      `,
    });

    return NextResponse.json({
      ok: true,
      message: "Thanks! We have received your Flyhii AI demo & early-access request.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: `Could not submit right now. Please email ${siteContent.contact.email} directly.`,
      },
      { status: 502 }
    );
  }
}
