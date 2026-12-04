"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { api } from "@/lib/api";
import { validateExpense, type Errors } from "@/lib/validate";
import { CATEGORIES, type Expense } from "@/types/expense";

export default function ExpenseForm({ expense }: { expense?: Expense }) {
  const router = useRouter();
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState("");
  const [saving, setSaving] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const raw = Object.fromEntries(new FormData(event.currentTarget));
    const { data, errors, valid } = validateExpense({ ...raw, amount: Number(raw.amount) });
    setErrors(errors);
    setServerError("");
    if (!valid) return;

    setSaving(true);
    try {
      const saved = await api<Expense>(expense ? `/api/expenses/${expense.id}` : "/api/expenses", {
        method: expense ? "PATCH" : "POST",
        body: JSON.stringify(data),
      });
      router.push(expense ? `/expenses/${saved.id}` : "/expenses");
    } catch (e) {
      setServerError((e as Error).message);
      setSaving(false);
    }
  }

  const error = (key: keyof Errors) => errors[key] && <span className="field-error">{errors[key]}</span>;

  return (
    <form onSubmit={submit} className="card form" noValidate>
      <label>Nomi
        <input name="title" defaultValue={expense?.title} placeholder="Masalan: Taxi" />
        {error("title")}
      </label>
      <label>Summa (so‘m)
        <input name="amount" type="number" min="1" defaultValue={expense?.amount} />
        {error("amount")}
      </label>
      <label>Kategoriya
        <select name="category" defaultValue={expense?.category ?? ""}>
          <option value="" disabled>Tanlang</option>
          {Object.entries(CATEGORIES).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
        {error("category")}
      </label>
      <label>Sana
        <input name="date" type="date" defaultValue={expense?.date} />
        {error("date")}
      </label>
      <label>Izoh
        <textarea name="description" rows={3} defaultValue={expense?.description} />
        {error("description")}
      </label>
      {serverError && <p className="error" role="alert">{serverError}</p>}
      <div className="actions">
        <button className="btn" disabled={saving}>{saving ? "Saqlanmoqda..." : "Saqlash"}</button>
        <Link href="/expenses" className="btn secondary">Bekor qilish</Link>
      </div>
    </form>
  );
}
