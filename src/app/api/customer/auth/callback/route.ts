import { NextRequest, NextResponse } from "next/server";
import { sanitizeNextPath } from "@/lib/customer-auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseRouteClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const next = sanitizeNextPath(request.nextUrl.searchParams.get("next"));
  const tokenHash = request.nextUrl.searchParams.get("token_hash");
  const response = NextResponse.redirect(new URL("/customer/login?error=confirmation", request.url));
  response.headers.set("cache-control", "private, no-store, max-age=0");

  if (!tokenHash) return response;

  try {
    const supabase = createSupabaseRouteClient(request, response);
    const { data, error } = await supabase.auth.verifyOtp({
      token_hash: tokenHash,
      type: "signup"
    });
    if (error || !data.user) return response;

    const admin = createSupabaseAdminClient();
    const { data: customer, error: customerError } = await admin
      .from("customers")
      .select("id")
      .eq("id", data.user.id)
      .maybeSingle();

    if (customerError) throw customerError;
    if (!customer) {
      await supabase.auth.signOut();
      response.headers.set("location", new URL("/customer/login?error=not-customer", request.url).toString());
      return response;
    }

    response.headers.set("location", new URL(next, request.url).toString());
    return response;
  } catch (error) {
    console.error("Customer confirmation failed.", error instanceof Error ? error.name : "Unknown error");
    return response;
  }
}
