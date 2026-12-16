import { OAuth2Client } from "google-auth-library";
import nodemailer from "nodemailer";
import { parseInquiry } from "@/lib/inquiry";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return Response.json({ error: "Please submit the form as JSON." }, { status: 415 });
  }

  let body: unknown;
  try {
    const reader = request.body?.getReader();
    const decoder = new TextDecoder();
    let text = "";
    let size = 0;
    if (reader) {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > 32_000) {
          await reader.cancel();
          return Response.json({ error: "Your message is too long." }, { status: 413 });
        }
        text += decoder.decode(value, { stream: true });
      }
      text += decoder.decode();
    }
    body = JSON.parse(text);
  } catch {
    return Response.json({ error: "Please check your inquiry and try again." }, { status: 400 });
  }

  const inquiry = parseInquiry(body);
  if (!inquiry) {
    return Response.json({ error: "Please check your inquiry and try again." }, { status: 400 });
  }

  const user = process.env.GMAIL_USER;
  const clientId = process.env.GMAIL_CLIENT_ID;
  const clientSecret = process.env.GMAIL_CLIENT_SECRET;
  const refreshToken = process.env.GMAIL_REFRESH_TOKEN;
  if (!user || !clientId || !clientSecret || !refreshToken) {
    console.error("Contact form email is not configured.");
    return Response.json({ error: "The contact form is temporarily unavailable. Please email directly." }, { status: 503 });
  }

  try {
    const transport = nodemailer.createTransport({ streamTransport: true, buffer: true, newline: "windows", disableFileAccess: true, disableUrlAccess: true });
    const mail = await transport.sendMail({
      from: user,
      to: "amosiqout818@gmail.com",
      replyTo: { name: inquiry.name, address: inquiry.email },
      subject: `Portfolio inquiry: ${inquiry.scope}`,
      text: `Name: ${inquiry.name}\nEmail: ${inquiry.email}\nOrganization: ${inquiry.organization || "Not provided"}\n\n${inquiry.message}`,
    });
    const auth = new OAuth2Client(clientId, clientSecret);
    auth.setCredentials({ refresh_token: refreshToken });
    const { token } = await auth.getAccessToken();
    if (!token) throw new Error("Gmail access token was not returned.");
    const response = await fetch("https://gmail.googleapis.com/gmail/v1/users/me/messages/send", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ raw: mail.message.toString("base64url") }),
      signal: AbortSignal.timeout(15_000),
    });
    if (!response.ok) {
      console.error("Gmail API rejected the contact inquiry:", response.status);
      return Response.json({ error: "Your inquiry could not be sent. Please try again or email directly." }, { status: 502 });
    }
    const result: unknown = await response.json();
    if (!result || typeof result !== "object" || !("id" in result) || typeof result.id !== "string" || !result.id) {
      throw new Error("Gmail API did not confirm the message.");
    }
  } catch (error) {
    console.error("Contact form email failed:", error instanceof Error ? error.name : "Unknown mail error");
    return Response.json({ error: "Your inquiry could not be sent. Please try again or email directly." }, { status: 502 });
  }

  return Response.json({ message: "Your inquiry has been sent. Thank you for getting in touch." });
}
