import { NextResponse } from "next/server";
import { z } from "zod";
import { siteConfig } from "@/config/site";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name."),
  email: z.string().trim().email("Enter a valid work email address."),
  company: z.string().trim().min(2, "Enter your company name."),
  website: z
    .string()
    .trim()
    .min(3, "Enter your primary website domain.")
    .max(200),
  focus: z.enum([
    "audit",
    "partner",
    "scale",
    "chatgpt-ads-management",
    "chatgpt-shopping-product-feeds",
    "chatgpt-ads-tracking-attribution",
    "conversational-landing-pages",
    "chatgpt-ads-geo-audit",
  ]),
  monthlyBudget: z.string().trim().min(1, "Select an estimated budget range."),
  notes: z
    .string()
    .trim()
    .min(12, "Share a brief summary of your campaign goals (at least 12 characters).")
    .max(2500),
});

export async function POST(request: Request) {
  try {
    const raw = await request.json();
    const parsed = contactSchema.safeParse(raw);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please check the highlighted fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const referenceId = `CAA-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        receivedAt: new Date().toISOString(),
        summary: {
          name: parsed.data.name,
          company: parsed.data.company,
          website: parsed.data.website,
          focus: parsed.data.focus,
        },
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: `Unable to parse request payload. Please try again or email ${siteConfig.email} directly.`,
      },
      { status: 400 }
    );
  }
}
