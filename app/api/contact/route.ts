import { NextRequest, NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validation/contactForm";
import { contactContent } from "@/content/home/contact";
import { siteContent } from "@/content/site";
import {
  checkRateLimit,
  escapeHtml,
  getClientIp,
  sendResendEmail,
} from "@/lib/server/emailHelpers";

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const rate = checkRateLimit("contact", ip);

  if (!rate.allowed) {
    return NextResponse.json(
      { ok: false, message: contactContent.form.toasts.rateLimitMessage },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSec) },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: contactContent.form.toasts.genericErrorMessage },
      { status: 400 }
    );
  }

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: contactContent.form.toasts.genericErrorMessage,
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const { name, email, phone, service, message, companyWebsite } = parsed.data;

  if (companyWebsite && companyWebsite.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      message: contactContent.form.toasts.successMessage,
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
        message: contactContent.form.toasts.unconfiguredMessage,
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
      subject: `Flyhii Website Inquiry — ${service} (${name})`,
      html: `
        <h2>New Website Contact Submission</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Service:</strong> ${escapeHtml(service)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
      `,
    });

    return NextResponse.json({
      ok: true,
      message: contactContent.form.toasts.successMessage,
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: contactContent.form.toasts.genericErrorMessage },
      { status: 502 }
    );
  }
}
