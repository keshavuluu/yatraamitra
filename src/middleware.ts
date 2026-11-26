import { createServerClient } from "@supabase/ssr";
import { NextRequest, NextResponse } from "next/server";

export async function middleware(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key) {
    return new NextResponse("Supabase authentication is not configured.", { status: 503 });
  }

  const response = NextResponse.next({ request });
  response.headers.set("cache-control", "private, no-store, max-age=0");
  const supabase = createServerClient(url, key, {
    cookieOptions: {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production"
    },
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value, options }) => {
          request.cookies.set(name, value);
          response.cookies.set(name, value, {
            ...options,
            httpOnly: true,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production"
          });
        });
      }
    }
  });

  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims?.sub) {
    const loginResponse = NextResponse.redirect(new URL("/agent/login", request.url));
    loginResponse.headers.set("cache-control", "private, no-store, max-age=0");
    response.cookies.getAll().forEach((cookie) => loginResponse.cookies.set(cookie));
    return loginResponse;
  }

  return response;
}

export const config = {
  matcher: ["/agent/dashboard/:path*"]
};
