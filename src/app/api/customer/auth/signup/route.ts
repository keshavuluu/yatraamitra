import { NextRequest, NextResponse } from "next/server";
import { readJson } from "@/lib/agent-auth";
import { customerSignupSchema, sanitizeNextPath } from "@/lib/customer-auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { copySupabaseCookies, createSupabaseRouteClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  const parsed = customerSignupSchema.safeParse(await readJson(request));
  if (!parsed.success) {
    return NextResponse.json({ error: "Enter your name, a valid email, and a password with at least 8 characters." }, { status: 400 });
  }

  const response = NextResponse.json({ error: "Could not create your account." }, { status: 503 });

  try {
    const next = sanitizeNextPath(new URL(request.url).searchParams.get("next"));
    const callbackUrl = new URL("/api/customer/auth/callback", request.url);
    callbackUrl.searchParams.set("next", next);

    const supabase = createSupabaseRouteClient(request, response);
    const { data, error } = await supabase.auth.signUp({
      email: parsed.data.email,
      password: parsed.data.password,
      options: {
        data: { full_name: parsed.data.fullName },
        emailRedirectTo: callbackUrl.toString()
      }
    });

    if (error || !data.user?.id || data.user.email?.toLowerCase() !== parsed.data.email.toLowerCase()) {
      return NextResponse.json(
        { error: "Could not create this account. Check the email or sign in if you already registered." },
        { status: 400 }
      );
    }

    const admin = createSupabaseAdminClient();
    const { error: profileError } = await admin.from("customers").upsert(
      {
        id: data.user.id,
        email: parsed.data.email.toLowerCase(),
        full_name: parsed.data.fullName
      },
      { onConflict: "id" }
    );
    if (profileError) throw profileError;

    const successResponse = NextResponse.json({
      success: true,
      requiresEmailConfirmation: !data.session
    });
    copySupabaseCookies(response, successResponse);
    return successResponse;
  } catch (error) {
    console.error("Customer signup failed.", error instanceof Error ? error.name : "Unknown error");
    return NextResponse.json({ error: "Customer sign-up is unavailable. Please try again later." }, { status: 503 });
  }
}
