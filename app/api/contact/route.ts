import { NextResponse } from "next/server";
import { Resend } from "resend";

const escapeHtml = (value: string) =>
  value.replace(/[&<>'\"]/g, (character) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[character]!
  );

export async function POST(req: Request) {
  try {
    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json({ success: false, error: "Email service is not configured." }, { status: 503 });
    }

    const { name, email, projectType, brief } = await req.json();
    if (
      typeof name !== "string" || !name.trim() ||
      typeof email !== "string" || !/^\S+@\S+\.\S+$/.test(email) ||
      typeof projectType !== "string" || typeof brief !== "string"
    ) {
      return NextResponse.json({ success: false, error: "Please provide valid contact details." }, { status: 400 });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      // In production, set RESEND_FROM_EMAIL to an address on a verified domain.
      from: process.env.RESEND_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
      // Keep the destination outside source code so it cannot accidentally point to an old inbox.
      to: process.env.RESEND_TO_EMAIL ?? "aryanvinaypandey20@gmail.com",
      replyTo: email.trim(),
      subject: `New portfolio inquiry — ${projectType.trim()}`,
      html: `
        <h2>New Project Inquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(name.trim())}</p>
        <p><strong>Email:</strong> ${escapeHtml(email.trim())}</p>
        <p><strong>Project Type:</strong> ${escapeHtml(projectType.trim())}</p>
        <h3>Project Brief</h3>
        <p>${escapeHtml(brief.trim()).replace(/\n/g, "<br />")}</p>
      `,
    });

    if (error) {
      console.error("Resend email error:", error);
      return NextResponse.json({ success: false, error: "Unable to send your message." }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);

    return NextResponse.json({ success: false, error: "Unable to send your message." }, { status: 500 });
  }
}
