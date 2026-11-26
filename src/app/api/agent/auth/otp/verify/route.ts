import { NextRequest, NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { getIndianPhone, getMsg91Config, otpVerificationSchema, readJson } from "@/lib/agent-auth";
import { copySupabaseCookies, createSupabaseRouteClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  const parsed = otpVerificationSchema.safeParse(await readJson(request));
  if (!parsed.success) {
    return NextResponse.json({ error: "Enter a valid mobile number and 4-digit OTP." }, { status: 400 });
  }

  const response = NextResponse.json({ error: "OTP verification failed." }, { status: 401 });

  try {
    const admin = createSupabaseAdminClient();
    const { authKey } = getMsg91Config();
    const mobile = getIndianPhone(parsed.data.phone);
    const { data: agent, error: lookupError } = await admin
      .from("agents")
      .select("id, email")
      .eq("phone", `+${mobile}`)
      .eq("status", "approved")
      .maybeSingle();

    if (lookupError) throw lookupError;
    if (!agent) {
      return NextResponse.json({ error: "No approved agent account was found for this number." }, { status: 404 });
    }

    const verifyUrl = new URL("https://control.msg91.com/api/v5/otp/verify");
    verifyUrl.searchParams.set("mobile", mobile);
    verifyUrl.searchParams.set("otp", parsed.data.otp);
    const msg91Response = await fetch(verifyUrl, {
      headers: { authkey: authKey },
      signal: AbortSignal.timeout(10000)
    });
    const result: unknown = await msg91Response.json();
    if (
      !msg91Response.ok ||
      typeof result !== "object" ||
      result === null ||
      !("type" in result) ||
      result.type !== "success"
    ) {
      return NextResponse.json({ error: "The OTP is incorrect or expired. Please try again." }, { status: 401 });
    }

    const { data: linkData, error: linkError } = await admin.auth.admin.generateLink({
      type: "magiclink",
      email: agent.email
    });
    if (linkError) throw linkError;

    const tokenHash = linkData.properties?.hashed_token;
    if (!tokenHash) {
      throw new Error("Supabase did not return a sign-in token.");
    }

    const supabase = createSupabaseRouteClient(request, response);
    const { error: sessionError } = await supabase.auth.verifyOtp({
      token_hash: tokenHash,
      type: "magiclink"
    });
    if (sessionError) throw sessionError;

    const successResponse = NextResponse.json({ success: true });
    copySupabaseCookies(response, successResponse);
    return successResponse;
  } catch (error) {
    console.error("Agent OTP verification failed.", error instanceof Error ? error.name : "Unknown error");
    return NextResponse.json({ error: "Agent authentication is temporarily unavailable." }, { status: 503 });
  }
}
