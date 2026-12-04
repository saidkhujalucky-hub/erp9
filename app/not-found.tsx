import Link from "next/link";

export default function NotFound() {
  return (
    <div className="card detail">
      <h1>404 — Topilmadi</h1>
      <p className="muted">Bunday sahifa yoki xarajat mavjud emas.</p>
      <div className="actions"><Link href="/expenses" className="btn">Xarajatlarga qaytish</Link></div>
    </div>
  );
}
