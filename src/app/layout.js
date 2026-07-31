import { Hind_Siliguri } from "next/font/google";
import "./globals.css";

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "শিফা রুকাইয়াহ সেন্টার",
  description: "সদস্য, অফিসিয়াল রেকর্ড ও টাকা ফেরত ফর্ম ব্যবস্থাপনা",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
  themeColor: "#064e3b",
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn">
      <body className={hindSiliguri.className}>{children}</body>
    </html>
  );
}
