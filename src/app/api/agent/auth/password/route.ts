import { NextRequest, NextResponse } from "next/server";
import { passwordLoginSchema, readJson } from "@/lib/agent-auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { copySupabaseCookies, createSupabaseRouteClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  const parsed = passwordLoginSchema.safeParse(await readJson(request));
  if (!parsed.success) {
    return NextResponse.json({ error: "Enter a valid email address and password." }, { status: 400 });
  }

  const response = NextResponse.json({ error: "Email or password is incorrect." }, { status: 401 });

  try {
    const supabase = createSupabaseRouteClient(request, response, parsed.data.rememberMe);
    const { data, error } = await supabase.auth.signInWithPassword({
      email: parsed.data.email,
      password: parsed.data.password
    });
    if (error || !data.user) {
      return NextResponse.json({ error: "Email or password is incorrect." }, { status: 401 });
    }

    const admin = createSupabaseAdminClient();
    const { data: agent, error: agentError } = await admin
      .from("agents")
      .select("id")
      .eq("id", data.user.id)
      .eq("status", "approved")
      .maybeSingle();

    if (agentError) throw agentError;
    if (!agent) {
      await supabase.auth.signOut();
      const deniedResponse = NextResponse.json({ error: "This account is not an approved agent account." }, { status: 403 });
      copySupabaseCookies(response, deniedResponse);
      return deniedResponse;
    }

    const successResponse = NextResponse.json({ success: true });
    copySupabaseCookies(response, successResponse);
    return successResponse;
  } catch (error) {
    console.error("Agent password login failed.", error instanceof Error ? error.name : "Unknown error");
    return NextResponse.json({ error: "Agent authentication is temporarily unavailable." }, { status: 503 });
  }
}
