"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { buildUrl } from "@/lib/query";

export default function Pagination({ page, totalPages }: { page: number; totalPages: number }) {
  const params = useSearchParams();
  if (totalPages <= 1) return null;
  const href = (n: number) => buildUrl(params, { page: String(n) });

  return (
    <nav className="pagination" aria-label="Sahifalar">
      {page > 1 ? <Link href={href(page - 1)}>← Oldingi</Link> : <span className="disabled">← Oldingi</span>}
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
        <Link key={n} href={href(n)} className={n === page ? "active" : ""} aria-current={n === page ? "page" : undefined}>{n}</Link>
      ))}
      {page < totalPages ? <Link href={href(page + 1)}>Keyingi →</Link> : <span className="disabled">Keyingi →</span>}
    </nav>
  );
}
