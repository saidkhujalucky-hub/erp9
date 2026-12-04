"use client";

import { useEffect, useState } from "react";
import { api, ApiError } from "@/lib/api";
import type { Expense } from "@/types/expense";

export function useExpense(id: string) {
  const [expense, setExpense] = useState<Expense | null>(null);
  const [error, setError] = useState<ApiError | Error | null>(null);

  useEffect(() => {
    api<Expense>(`/api/expenses/${encodeURIComponent(id)}`).then(setExpense).catch(setError);
  }, [id]);

  const missing = error instanceof ApiError && error.status === 404;
  return { expense, error, missing };
}
