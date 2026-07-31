import { updateSession } from "@/lib/supabase/proxy";

export async function proxy(request) {
  return updateSession(request);
}

export const config = {
  matcher: [
    // Do not run authentication work for Next.js internals, public templates,
    // or static files. In particular, /_not-found must remain untouched while
    // Next.js prerenders its internal 404 page during a production build.
    "/((?!_next|_not-found|_global-error|templates|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|map|woff|woff2|ttf)$).*)",
  ],
};
