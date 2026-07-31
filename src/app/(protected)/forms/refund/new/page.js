import Link from "next/link";
import RefundForm from "@/components/RefundForm";

export default function NewRefundFormPage() {
  return (
    <main className="page">
      <div style={{ marginBottom: 18 }}>
        <Link href="/dashboard" className="back-link">← ড্যাশবোর্ড</Link>
        <h1 className="page-title">টাকা ফেরত ফর্ম</h1>
        <p className="page-subtitle">
          টাকা ফেরতের সব তথ্য লিখুন। সংরক্ষণের পর মূল ডিজাইনে PDF তৈরি হবে।
        </p>
      </div>
      <RefundForm />
    </main>
  );
}
