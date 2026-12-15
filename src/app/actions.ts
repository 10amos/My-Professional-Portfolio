"use server";

import sgMail from "@sendgrid/mail";
import { contactSchema, type ContactState } from "@/lib/contact";

export async function sendInquiry(_previous: ContactState, formData: FormData): Promise<ContactState> {
  const parsed = contactSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { status: "error", message: parsed.error.issues[0]?.message ?? "Please check your details and try again." };
  }

  const { SENDGRID_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL } = process.env;
  if (!SENDGRID_API_KEY || !CONTACT_FROM_EMAIL || !CONTACT_TO_EMAIL) {
    return { status: "error", message: "Email is not configured yet. Please try again later." };
  }

  const { name, email, inquiry, message } = parsed.data;
  try {
    sgMail.setApiKey(SENDGRID_API_KEY);
    await sgMail.send({
      to: CONTACT_TO_EMAIL,
      from: CONTACT_FROM_EMAIL,
      replyTo: email,
      subject: `Portfolio inquiry: ${inquiry}`,
      text: `Name: ${name}\nEmail: ${email}\nInquiry: ${inquiry}\n\n${message}`,
    });
    return { status: "success", message: "Thanks for reaching out. Your message has been sent." };
  } catch (error) {
    console.error("Contact email delivery failed", error);
    return { status: "error", message: "Your message could not be sent. Please try again later." };
  }
}
