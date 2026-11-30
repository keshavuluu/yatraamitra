import { NextRequest, NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { getIndianPhoneE164, otpVerificationSchema, readJson } from "@/lib/agent-auth";
import { copySupabaseCookies, createSupabaseRouteClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  const parsed = otpVerificationSchema.safeParse(await readJson(request));
  if (!parsed.success) {
    return NextResponse.json({ error: "Enter a valid mobile number and 4-digit OTP." }, { status: 400 });
  }

  const response = NextResponse.json({ error: "OTP verification failed." }, { status: 401 });

  try {
    const admin = createSupabaseAdminClient();
    const phone = getIndianPhoneE164(parsed.data.phone);
    const { data: agent, error: lookupError } = await admin
      .from("agents")
      .select("id, email")
      .eq("phone", phone)
      .eq("status", "approved")
      .maybeSingle();

    if (lookupError) throw lookupError;
    if (!agent) {
      return NextResponse.json({ error: "No approved agent account was found for this number." }, { status: 404 });
    }

    const supabase = createSupabaseRouteClient(request, response);
    const { data, error } = await supabase.auth.verifyOtp({
      phone,
      token: parsed.data.otp,
      type: "sms"
    });
    if (error || !data.user) {
      return response;
    }

    if (data.user.id !== agent.id) {
      await supabase.auth.signOut();
      const deniedResponse = NextResponse.json(
        { error: "This phone number is not linked to the approved agent account." },
        { status: 403 }
      );
      copySupabaseCookies(response, deniedResponse);
      return deniedResponse;
    }

    const successResponse = NextResponse.json({ success: true });
    copySupabaseCookies(response, successResponse);
    return successResponse;
  } catch (error) {
    console.error("Agent OTP verification failed.", error instanceof Error ? error.name : "Unknown error");
    return NextResponse.json({ error: "Agent authentication is temporarily unavailable." }, { status: 503 });
  }
}
