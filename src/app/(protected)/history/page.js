import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { FORM_META, FORM_TYPES, getFormMeta } from "@/lib/forms";

const PAGE_SIZE = 20;

export default async function HistoryPage({ searchParams }) {
  const params = await searchParams;
  const search = String(params?.q || "").trim();
  const formType = String(params?.type || "");
  const page = Math.max(Number.parseInt(params?.page || "1", 10) || 1, 1);
  const from = (page - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  const supabase = await createClient();
  let query = supabase
    .from("submissions")
    .select("id, patient_id, patient_name, phone, form_type, created_at", { count: "exact" })
    .order("created_at", { ascending: false })
    .range(from, to);

  if (search) {
    const safeSearch = search.replace(/[^\p{L}\p{N}\s+\-]/gu, "").slice(0, 80);
    query = query.or(`patient_name.ilike.%${safeSearch}%,patient_id.ilike.%${safeSearch}%,phone.ilike.%${safeSearch}%`);
  }
  if (Object.values(FORM_TYPES).includes(formType)) query = query.eq("form_type", formType);

  const { data: submissions, count, error } = await query;
  const totalPages = Math.max(Math.ceil((count || 0) / PAGE_SIZE), 1);

  function pageHref(nextPage) {
    const queryParams = new URLSearchParams();
    if (search) queryParams.set("q", search);
    if (formType) queryParams.set("type", formType);
    queryParams.set("page", String(nextPage));
    return `/history?${queryParams.toString()}`;
  }

  return (
    <main className="page">
      <section style={{ marginBottom: 17 }}>
        <h1 className="page-title">রেকর্ডের ইতিহাস</h1>
        <p className="page-subtitle">রোগীর নাম, রেকর্ড আইডি, মোবাইল বা ফর্মের ধরন দিয়ে খুঁজুন।</p>
      </section>

      <form method="get" className="card section-card history-filter">
        <div className="field">
          <label htmlFor="q">রেকর্ড খুঁজুন</label>
          <input id="q" name="q" type="search" defaultValue={search} placeholder="নাম / আইডি / মোবাইল" />
        </div>
        <div className="field">
          <label htmlFor="type">ফর্মের ধরন</label>
          <select id="type" name="type" defaultValue={formType}>
            <option value="">সব ফর্ম</option>
            <option value={FORM_TYPES.MEMBER}>{FORM_META[FORM_TYPES.MEMBER].title}</option>
            <option value={FORM_TYPES.OFFICIAL}>{FORM_META[FORM_TYPES.OFFICIAL].title}</option>
            <option value={FORM_TYPES.REFUND}>{FORM_META[FORM_TYPES.REFUND].title}</option>
          </select>
        </div>
        <button className="button button-primary" type="submit">খুঁজুন</button>
      </form>

      {error ? <div className="error-box">রেকর্ড লোড করা যায়নি।</div> : null}

      <section className="grid-fields">
        {submissions?.length ? submissions.map((item) => {
          const meta = getFormMeta(item.form_type);
          return (
            <article key={item.id} className="card record-card">
              <div>
                <span className="record-type-badge">{meta.shortTitle}</span>
                <div className="record-id-small">{item.patient_id}</div>
                <h2>{item.patient_name}</h2>
              </div>
              <div className="record-meta">
                <div>মোবাইল<strong>{item.phone || "—"}</strong></div>
                <div>তারিখ<strong>{new Intl.DateTimeFormat("bn-BD", { dateStyle: "medium" }).format(new Date(item.created_at))}</strong></div>
              </div>
              <Link href={`/history/${item.id}`} className="button button-secondary button-full">বিস্তারিত ও PDF</Link>
            </article>
          );
        }) : (
          <div className="card section-card page-subtitle">{search || formType ? "এই তথ্য দিয়ে কোনো রেকর্ড পাওয়া যায়নি।" : "এখনো কোনো রেকর্ড নেই।"}</div>
        )}
      </section>

      {totalPages > 1 ? (
        <nav className="pagination" aria-label="রেকর্ড পৃষ্ঠা">
          {page > 1 ? <Link className="button button-secondary" href={pageHref(page - 1)}>← আগের</Link> : <span />}
          <span>পৃষ্ঠা {page} / {totalPages}</span>
          {page < totalPages ? <Link className="button button-secondary" href={pageHref(page + 1)}>পরের →</Link> : <span />}
        </nav>
      ) : null}
    </main>
  );
}
