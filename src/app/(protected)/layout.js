import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AppNavigation from "@/components/AppNavigation";

export const dynamic = "force-dynamic";

export default async function ProtectedLayout({ children }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  return (
    <>
      <AppNavigation email={user.email || "অ্যাডমিন"} />
      <div className="app-shell">{children}</div>
    </>
  );
}
