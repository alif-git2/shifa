import Link from "next/link";
import LogoutButton from "./LogoutButton";

export default function AppNavigation({ email }) {
  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand-small">
            <strong>শিফা রুকাইয়াহ সেন্টার</strong>
            <span>{email}</span>
          </div>
          <LogoutButton />
        </div>
      </header>

      <nav className="bottom-nav" aria-label="প্রধান নেভিগেশন">
        <Link href="/dashboard"><span aria-hidden="true">⌂</span><span>হোম</span></Link>
        <Link href="/dashboard#forms"><span aria-hidden="true">＋</span><span>ফর্ম</span></Link>
        <Link href="/history"><span aria-hidden="true">☷</span><span>ইতিহাস</span></Link>
        {/* <Link href="/tools/pdf-layout"><span aria-hidden="true">⌖</span><span>PDF সেটিং</span></Link> */}
      </nav>
    </>
  );
}
