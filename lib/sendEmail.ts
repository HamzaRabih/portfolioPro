import { Resend } from "resend";

export type ContactPayload = {
  fullName: string;
  email: string;
  needType: string;
  budget: string;
  message: string;
};

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function sendContactEmail(payload: ContactPayload) {
  if (!resend) {
    return { ok: true, skipped: true };
  }

  const from = process.env.RESEND_FROM_EMAIL ?? "Hamza RABIH Portfolio <onboarding@resend.dev>";
  const to = process.env.RESEND_TO_EMAIL ?? "hamzarabih98@gmail.com";

  await resend.emails.send({
    from,
    to,
    subject: `Nouveau message portfolio - ${payload.fullName}`,
    replyTo: payload.email,
    text: [
      `Nom: ${payload.fullName}`,
      `Email: ${payload.email}`,
      `Besoin: ${payload.needType}`,
      `Budget: ${payload.budget}`,
      "",
      payload.message
    ].join("\n")
  });

  return { ok: true };
}
