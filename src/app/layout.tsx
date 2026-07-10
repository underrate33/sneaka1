import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import LocaleSync from "@/components/LocaleSync";

export const metadata: Metadata = {
  title: "SNEAKA | Streetwear & Sneakers",
  description: "มัลติแบรนด์สตรีทแวร์และสนีกเกอร์ จัดส่งทั่วประเทศไทย",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <body>
        <LocaleSync />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
