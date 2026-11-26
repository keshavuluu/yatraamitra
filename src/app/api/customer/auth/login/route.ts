import { NextRequest, NextResponse } from "next/server";
import { readJson } from "@/lib/agent-auth";
import { customerLoginSchema } from "@/lib/customer-auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { copySupabaseCookies, createSupabaseRouteClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  const parsed = customerLoginSchema.safeParse(await readJson(request));
  if (!parsed.success) {
    return NextResponse.json({ error: "Enter a valid email address and password." }, { status: 400 });
  }

  const response = NextResponse.json({ error: "Email or password is incorrect." }, { status: 401 });

  try {
    const supabase = createSupabaseRouteClient(request, response);
    const { data, error } = await supabase.auth.signInWithPassword(parsed.data);
    if (error || !data.user) {
      return NextResponse.json({ error: "Email or password is incorrect." }, { status: 401 });
    }

    const admin = createSupabaseAdminClient();
    const { data: customer, error: customerError } = await admin
      .from("customers")
      .select("id")
      .eq("id", data.user.id)
      .maybeSingle();

    if (customerError) throw customerError;
    if (!customer) {
      await supabase.auth.signOut();
      const deniedResponse = NextResponse.json({ error: "This account is not a customer account." }, { status: 403 });
      copySupabaseCookies(response, deniedResponse);
      return deniedResponse;
    }

    const successResponse = NextResponse.json({ success: true });
    copySupabaseCookies(response, successResponse);
    return successResponse;
  } catch (error) {
    console.error("Customer login failed.", error instanceof Error ? error.name : "Unknown error");
    return NextResponse.json({ error: "Customer login is unavailable. Please try again later." }, { status: 503 });
  }
}
