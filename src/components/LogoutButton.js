"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function logout() {
    setLoading(true);
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace("/login");
    router.refresh();
  }

  return (
    <button
      type="button"
      className="button button-secondary"
      style={{ minHeight: 42, padding: "8px 13px" }}
      onClick={logout}
      disabled={loading}
    >
      {loading ? "..." : "লগআউট"}
    </button>
  );
}
