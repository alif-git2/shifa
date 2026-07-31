import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { FORM_META, FORM_TYPES, getFormMeta } from "@/lib/forms";

const forms = [
  FORM_META[FORM_TYPES.MEMBER],
  FORM_META[FORM_TYPES.OFFICIAL],
  FORM_META[FORM_TYPES.REFUND],
];

export default async function DashboardPage() {
  const supabase = await createClient();

  const [{ count }, { data: latest }] = await Promise.all([
    supabase.from("submissions").select("*", { count: "exact", head: true }),
    supabase
      .from("submissions")
      .select("id, patient_id, patient_name, form_type, created_at")
      .order("created_at", { ascending: false })
      .limit(3),
  ]);

  return (
    <main className="page">
      <section style={{ marginBottom: 20 }}>
        <h1 className="page-title">ড্যাশবোর্ড</h1>
        <p className="page-subtitle">
          ফর্ম নির্বাচন করুন, তথ্য সংরক্ষণ করুন এবং মূল ডিজাইনের PDF ডাউনলোড করুন।
        </p>
      </section>

      <section className="card section-card dashboard-stats" style={{ marginBottom: 18 }}>
        <div>
          <div className="stat-label">মোট রেকর্ড</div>
          <strong className="stat-value">{count ?? 0}</strong>
        </div>
        <div>
          <div className="stat-label">সক্রিয় ফর্ম</div>
          <strong className="stat-value">৩</strong>
        </div>
      </section>

      <section id="forms" className="form-card-grid" aria-label="ফর্মসমূহ">
        {forms.map((form, index) => (
          <article key={form.title} className="card section-card form-choice-card">
            <div className="form-choice-head">
              <div className="form-choice-number">{index + 1}</div>
              <span className="status-active">সক্রিয়</span>
            </div>
            <h2>{form.title}</h2>
            <p className="page-subtitle">{form.description}</p>
            <Link href={form.href} className="button button-primary button-full">
              ফর্ম খুলুন
            </Link>
          </article>
        ))}
      </section>

      <section style={{ marginTop: 22 }}>
        <div className="section-heading-row">
          <h2>সাম্প্রতিক রেকর্ড</h2>
          <Link href="/history">সব দেখুন</Link>
        </div>

        <div className="grid-fields">
          {latest?.length ? (
            latest.map((item) => {
              const meta = getFormMeta(item.form_type);
              return (
                <Link key={item.id} href={`/history/${item.id}`} className="card recent-record">
                  <span className="record-type-badge">{meta.shortTitle}</span>
                  <strong>{item.patient_name}</strong>
                  <div>
                    {item.patient_id} · {new Intl.DateTimeFormat("bn-BD", { dateStyle: "medium" }).format(new Date(item.created_at))}
                  </div>
                </Link>
              );
            })
          ) : (
            <div className="card section-card page-subtitle">এখনো কোনো রেকর্ড সংরক্ষণ করা হয়নি।</div>
          )}
        </div>
      </section>
    </main>
  );
}
