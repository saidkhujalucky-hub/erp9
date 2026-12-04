import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Xarajatlar",
  description: "Xarajatlarni yozing, qidiring va saralang",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz">
      <body>
        <Navbar />
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
