"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function useSubmissionForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submitSubmission(payload) {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "তথ্য সংরক্ষণ করা যায়নি।");
      }

      router.push(`/history/${result.submission.id}?new=1`);
      router.refresh();
      return true;
    } catch (submitError) {
      setError(submitError.message || "তথ্য সংরক্ষণ করা যায়নি।");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return false;
    } finally {
      setLoading(false);
    }
  }

  return { loading, error, submitSubmission };
}
