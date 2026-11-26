import { NextRequest, NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { getIndianPhone, getMsg91Config, phoneRequestSchema, readJson } from "@/lib/agent-auth";

export async function POST(request: NextRequest) {
  const parsed = phoneRequestSchema.safeParse(await readJson(request));
  if (!parsed.success) {
    return NextResponse.json({ error: "Enter a valid 10-digit mobile number." }, { status: 400 });
  }

  try {
    const admin = createSupabaseAdminClient();
    const { authKey, templateId } = getMsg91Config();
    const mobile = getIndianPhone(parsed.data.phone);
    const { data: agent, error: lookupError } = await admin
      .from("agents")
      .select("id")
      .eq("phone", `+${mobile}`)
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

    const url = new URL("https://control.msg91.com/api/v5/otp");
    url.searchParams.set("template_id", templateId);
    url.searchParams.set("mobile", mobile);
    url.searchParams.set("otp_length", "4");
    url.searchParams.set("otp_expiry", "5");

    const msg91Response = await fetch(url, {
      method: "POST",
      headers: {
        authkey: authKey,
        "content-type": "application/json"
      },
      body: JSON.stringify({}),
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
      return NextResponse.json({ error: "We couldn't send an OTP. Please try again later." }, { status: 502 });
    }

    return NextResponse.json({ message: "OTP sent. It expires in 5 minutes." });
  } catch (error) {
    console.error("Agent OTP send failed.", error instanceof Error ? error.name : "Unknown error");
    return NextResponse.json({ error: "OTP service is unavailable. Please try again later." }, { status: 503 });
  }
}
