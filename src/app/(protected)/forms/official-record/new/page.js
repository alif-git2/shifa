import Link from "next/link";
import OfficialRecordForm from "@/components/OfficialRecordForm";

export default function NewOfficialRecordPage() {
  return (
    <main className="page">
      <div style={{ marginBottom: 18 }}>
        <Link href="/dashboard" className="back-link">← ড্যাশবোর্ড</Link>
        <h1 className="page-title">অফিসিয়াল রেকর্ড ফর্ম</h1>
        <p className="page-subtitle">
          প্রয়োজনীয় তথ্য লিখে সংরক্ষণ করুন। এরপর মূল ডিজাইনে PDF ডাউনলোড করা যাবে।
        </p>
      </div>
      <OfficialRecordForm />
    </main>
  );
}
