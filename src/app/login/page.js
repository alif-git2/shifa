"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") || "").trim();
    const password = String(formData.get("password") || "");

    try {
      const supabase = createClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) {
        setError("ইমেইল অথবা পাসওয়ার্ড সঠিক নয়।");
        return;
      }

      router.replace("/dashboard");
      router.refresh();
    } catch {
      setError("লগইন করা যায়নি। ইন্টারনেট সংযোগ পরীক্ষা করুন।");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-shell">
      <section className="card login-card">
        <header className="login-brand">
          <Image
            className="login-logo"
            src="/shifa-logo.png"
            alt="শিফা রুকাইয়াহ সেন্টার"
            width={282}
            height={330}
            priority
          />
          <p className="page-subtitle">
            শিফা রুকাইয়াহ সেন্টারের নিরাপদ রেকর্ড ব্যবস্থাপনা
          </p>
        </header>

        <form onSubmit={handleSubmit} className="grid-fields">
          <div className="field">
            <label htmlFor="email">ইমেইল ঠিকানা</label>
            <input
              id="email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="username"
              placeholder="admin@example.com"
              required
            />
          </div>

          <div className="field">
            <label htmlFor="password">পাসওয়ার্ড</label>
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="আপনার পাসওয়ার্ড"
              minLength={6}
              required
            />
            <label
              style={{
                display: "flex",
                alignItems: "center",
                gap: 9,
                fontWeight: 500,
                color: "var(--muted)",
              }}
            >
              <input
                type="checkbox"
                checked={showPassword}
                onChange={(event) => setShowPassword(event.target.checked)}
              />
              পাসওয়ার্ড দেখান
            </label>
          </div>

          {error ? <div className="error-box" role="alert">{error}</div> : null}

          <button
            className="button button-primary button-full"
            type="submit"
            disabled={loading}
          >
            {loading ? "লগইন হচ্ছে..." : "লগইন করুন"}
          </button>
        </form>
      </section>
    </main>
  );
}
