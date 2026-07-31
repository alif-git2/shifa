import Link from "next/link";

export default function NotFound() {
  return (
    <main className="login-shell">
      <section className="card login-card" style={{ textAlign: "center" }}>
        <div style={{ fontSize: "2.5rem" }}>🔎</div>
        <h1 className="page-title" style={{ marginTop: 10 }}>
          তথ্য পাওয়া যায়নি
        </h1>
        <p className="page-subtitle" style={{ marginBottom: 18 }}>
          রেকর্ডটি মুছে ফেলা হয়েছে অথবা লিংকটি সঠিক নয়।
        </p>
        <Link href="/dashboard" className="button button-primary button-full">
          ড্যাশবোর্ড
        </Link>
      </section>
    </main>
  );
}
