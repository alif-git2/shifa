import Link from "next/link";
import MemberForm from "@/components/MemberForm";

export default function NewMemberFormPage() {
  return (
    <main className="page">
      <div style={{ marginBottom: 18 }}>
        <Link href="/dashboard" className="back-link">← ড্যাশবোর্ড</Link>
        <h1 className="page-title">সদস্য ফর্ম</h1>
        <p className="page-subtitle">
          PDF-এর ঘর অনুযায়ী তথ্য লিখুন। সংরক্ষণের পর একই ডিজাইনে PDF ডাউনলোড করা যাবে।
        </p>
      </div>
      <MemberForm />
    </main>
  );
}
