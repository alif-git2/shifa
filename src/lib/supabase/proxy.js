import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";

function isPublicOrInternalPath(pathname) {
  return (
    pathname.startsWith("/_next/") ||
    pathname === "/_not-found" ||
    pathname.startsWith("/_not-found/") ||
    pathname === "/_global-error" ||
    pathname.startsWith("/_global-error/") ||
    pathname.startsWith("/templates/") ||
    pathname === "/favicon.ico" ||
    /\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|map|woff|woff2|ttf)$/i.test(
      pathname
    )
  );
}

export async function updateSession(request) {
  const pathname = request.nextUrl.pathname;

  // Return before creating a Supabase client. Internal and static requests do
  // not need authentication and should never participate in session refreshes.
  if (isPublicOrInternalPath(pathname)) {
    return NextResponse.next({ request });
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value);
          });

          response = NextResponse.next({ request });

          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, options);
          });
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isLoginPage = pathname === "/login";

  if (!user && !isLoginPage) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("পরবর্তী", pathname);
    return NextResponse.redirect(url);
  }

  if (user && isLoginPage) {
    const url = request.nextUrl.clone();
    url.pathname = "/dashboard";
    url.search = "";
    return NextResponse.redirect(url);
  }

  return response;
}
