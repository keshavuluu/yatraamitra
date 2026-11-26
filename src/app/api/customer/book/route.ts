import { NextRequest, NextResponse } from "next/server";
import { company } from "@/config/company";
import { sanitizeNextPath } from "@/lib/customer-auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseRouteClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const packageName = request.nextUrl.searchParams.get("package")?.trim();
  if (!packageName || packageName.length > 100) {
    return NextResponse.json({ error: "Choose a valid holiday package." }, { status: 400 });
  }

  const whatsappUrl = new URL(company.whatsappLink);
  whatsappUrl.searchParams.set("text", `Hello, I would like to book the ${packageName} holiday package.`);
  const response = NextResponse.redirect(new URL("/customer/login", request.url));
  response.headers.set("cache-control", "private, no-store, max-age=0");

  try {
    const supabase = createSupabaseRouteClient(request, response);
    const { data: claimsData, error: claimsError } = await supabase.auth.getClaims();
    const customerId = claimsData?.claims?.sub;

    if (claimsError || !customerId) {
      const next = `/api/customer/book?package=${encodeURIComponent(packageName)}`;
      const loginUrl = new URL("/customer/login", request.url);
      loginUrl.searchParams.set("next", sanitizeNextPath(next));
      response.headers.set("location", loginUrl.toString());
      return response;
    }

    const admin = createSupabaseAdminClient();
    const { data: customer, error: customerError } = await admin
      .from("customers")
      .select("id")
      .eq("id", customerId)
      .maybeSingle();

    if (customerError) throw customerError;
    if (!customer) {
      response.headers.set("location", new URL("/customer/login?error=not-customer", request.url).toString());
      return response;
    }

    response.headers.set("location", whatsappUrl.toString());
    return response;
  } catch (error) {
    console.error("Customer package booking gate failed.", error instanceof Error ? error.name : "Unknown error");
    return NextResponse.json({ error: "Booking access is unavailable. Please try again later." }, { status: 503 });
  }
}
