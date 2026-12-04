"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { formatDate, formatMoney } from "@/lib/format";
import { CATEGORIES, type Expense } from "@/types/expense";

export default function Summary() {
  const [expenses, setExpenses] = useState<Expense[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api<Expense[]>("/api/expenses").then(setExpenses).catch((e: Error) => setError(e.message));
  }, []);

  if (error) return <div className="card error">{error}</div>;
  if (!expenses) return <div className="card muted">Yuklanmoqda...</div>;

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  const latest = [...expenses].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

  return (
    <div className="card summary">
      <p className="muted">Hozirgi holat</p>
      <p className="big">{formatMoney(total)}</p>
      <p className="muted">{expenses.length} ta xarajat</p>
      <ul>
        {latest.map((e) => (
          <li key={e.id}>
            <Link href={`/expenses/${e.id}`}>
              <span>{e.title}<small>{CATEGORIES[e.category]} · {formatDate(e.date)}</small></span>
              <strong>{formatMoney(e.amount)}</strong>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
