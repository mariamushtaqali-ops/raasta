import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { COUNTRIES, INTERESTS } from "@/lib/constants";
import { getSupabaseAdmin } from "@/lib/supabase";

const schema = z.object({
  email: z.string().trim().email().max(254).transform((value) => value.toLowerCase()),
  country: z.enum(COUNTRIES),
  interest: z.enum(INTERESTS),
  challenge: z.string().trim().max(1000).optional().transform((value) => value || null),
  website: z.string().max(0).optional(),
});

export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) return NextResponse.json({ message: "Invalid request." }, { status: 415 });
    const body: unknown = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ message: "Please check the required fields and try again." }, { status: 400 });
    const { website: _honeypot, ...entry } = parsed.data;
    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from("waitlist").upsert(entry, { onConflict: "email", ignoreDuplicates: false });
    if (error) {
      console.error("Waitlist insertion failed", error.code);
      return NextResponse.json({ message: "We couldn't save your signup. Please try again shortly." }, { status: 500 });
    }
    return NextResponse.json({ message: "Signup successful." }, { status: 201 });
  } catch (error) {
    console.error("Waitlist request failed", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ message: "We couldn't save your signup. Please try again shortly." }, { status: 500 });
  }
}

export function GET() { return NextResponse.json({ message: "Method not allowed." }, { status: 405 }); }
