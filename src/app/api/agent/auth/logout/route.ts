import { NextRequest, NextResponse } from "next/server";
import { createSupabaseRouteClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  const response = NextResponse.json({ success: true });

  try {
    const supabase = createSupabaseRouteClient(request, response);
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error("Agent logout failed.", error.name);
      return NextResponse.json({ error: "Could not end the session. Please try again." }, { status: 503 });
    }
    return response;
  } catch (error) {
    console.error("Agent logout failed.", error instanceof Error ? error.name : "Unknown error");
    return NextResponse.json({ error: "Could not end the session. Please try again." }, { status: 503 });
  }
}
