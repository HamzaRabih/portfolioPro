import { NextResponse } from "next/server";
import { z } from "zod";
import { sendContactEmail } from "@/lib/sendEmail";

const contactSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  needType: z.string().min(2),
  budget: z.string().min(2),
  message: z.string().min(10)
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = contactSchema.parse(body);
    await sendContactEmail(data);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Validation ou envoi impossible" }, { status: 400 });
  }
}
