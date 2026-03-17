import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // If Supabase env vars are missing/invalid, skip all auth logic and allow the request
  if (!supabaseUrl || !supabaseKey) {
    return supabaseResponse;
  }

  try {
    const supabase = createServerClient(supabaseUrl, supabaseKey, {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    });

    const { pathname } = request.nextUrl;

    // Refresh session — IMPORTANT: do not remove
    const {
      data: { user },
    } = await supabase.auth.getUser();

    // ── Protected route prefixes ──────────────────────────────────────────
    const protectedPrefixes = ["/student", "/staff", "/admin"];
    const isProtected = protectedPrefixes.some((p) => pathname.startsWith(p));

    // If user is not signed-in and trying to access a protected route → login
    if (!user && isProtected) {
      const url = request.nextUrl.clone();
      url.pathname = "/auth/login";
      url.searchParams.set("redirectTo", pathname);
      return NextResponse.redirect(url);
    }

    // If user IS signed in, enforce role-based access
    if (user && isProtected) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      const role = profile?.role as string | undefined;

      if (role) {
        const allowedPrefix = `/${role}`;
        if (!pathname.startsWith(allowedPrefix)) {
          const url = request.nextUrl.clone();
          const strippedPath = pathname.replace(/^\/(student|staff|admin)/, "");
          url.pathname = `${allowedPrefix}${strippedPath || "/dashboard"}`;
          return NextResponse.redirect(url);
        }
      }
    }

    // If user is signed-in and tries to visit auth pages → redirect to their dashboard
    if (user && pathname.startsWith("/auth/")) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      const role = (profile?.role as string) || "student";
      const url = request.nextUrl.clone();
      url.pathname = `/${role}/dashboard`;
      return NextResponse.redirect(url);
    }
  } catch (err) {
    // If Supabase is unreachable or credentials are invalid,
    // still allow the request to proceed (avoids crashing all routes)
    console.error("[proxy] Supabase error, skipping auth checks:", err);
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    /*
     * Match all request paths EXCEPT:
     * - _next/static (static files)
     * - _next/image (image optimization)
     * - favicon.ico
     * - Public file extensions
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
