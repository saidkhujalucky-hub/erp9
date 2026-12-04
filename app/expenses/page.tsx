import Link from "next/link";
import { Suspense } from "react";
import ExpenseList from "@/components/ExpenseList";

export default function ExpensesPage() {
  return (
    <>
      <div className="page-head">
        <h1>Xarajatlar</h1>
        <Link href="/expenses/add" className="btn">+ Xarajat qo‘shish</Link>
      </div>
      <Suspense fallback={<p className="muted">Yuklanmoqda...</p>}>
        <ExpenseList />
      </Suspense>
    </>
  );
}
