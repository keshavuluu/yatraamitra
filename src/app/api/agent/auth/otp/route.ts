import { NextRequest, NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { getIndianPhoneE164, phoneRequestSchema, readJson } from "@/lib/agent-auth";
import { createSupabaseRouteClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  const parsed = phoneRequestSchema.safeParse(await readJson(request));
  if (!parsed.success) {
    return NextResponse.json({ error: "Enter a valid 10-digit mobile number." }, { status: 400 });
  }

  try {
    const admin = createSupabaseAdminClient();
    const phone = getIndianPhoneE164(parsed.data.phone);
    const { data: agent, error: lookupError } = await admin
      .from("agents")
      .select("id")
      .eq("phone", phone)
      .eq("status", "approved")
      .maybeSingle();

    if (lookupError) throw lookupError;
    if (!agent) {
      return NextResponse.json({ error: "No approved agent account was found for this number." }, { status: 404 });
    }

    const { data: allowed, error: rateLimitError } = await admin.rpc("claim_agent_otp_send", {
      p_agent_id: agent.id
    });
    if (rateLimitError) throw rateLimitError;
    if (allowed !== true) {
      return NextResponse.json({ error: "Please wait 30 seconds before requesting another OTP." }, { status: 429 });
    }

    const response = NextResponse.json({ message: "OTP sent to your phone." });
    const supabase = createSupabaseRouteClient(request, response);
    const { error } = await supabase.auth.signInWithOtp({
      phone,
      options: { shouldCreateUser: false }
    });
    if (error) {
      return NextResponse.json({ error: "We couldn't send an OTP. Please try again later." }, { status: 502 });
    }

    return response;
  } catch (error) {
    console.error("Agent OTP send failed.", error instanceof Error ? error.name : "Unknown error");
    return NextResponse.json({ error: "OTP service is unavailable. Please try again later." }, { status: 503 });
  }
}
