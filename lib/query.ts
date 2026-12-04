import type { Expense } from "@/types/expense";

export const PAGE_SIZE = 5;

export const SORTS = {
  "date-desc": "Avval yangilari",
  "date-asc": "Avval eskilari",
  "amount-desc": "Summa: kattadan",
  "amount-asc": "Summa: kichikdan",
} as const;

type Sort = keyof typeof SORTS;

const toNumber = (value: string | null) => {
  if (value === null || value.trim() === "") return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
};

export function queryExpenses(list: Expense[], params: URLSearchParams) {
  const search = (params.get("search") ?? "").trim().toLowerCase();
  const category = params.get("category") ?? "";
  const min = toNumber(params.get("minAmount"));
  const max = toNumber(params.get("maxAmount"));
  const rawSort = params.get("sort") ?? "";
  const sort: Sort = Object.hasOwn(SORTS, rawSort) ? (rawSort as Sort) : "date-desc";

  const filtered = list.filter(
    (e) =>
      (!search || e.title.toLowerCase().includes(search) || e.description.toLowerCase().includes(search)) &&
      (!category || e.category === category) &&
      (min === null || e.amount >= min) &&
      (max === null || e.amount <= max),
  );

  const [field, direction] = sort.split("-");
  const sorted = [...filtered].sort((a, b) => {
    const diff = field === "amount" ? a.amount - b.amount : a.date.localeCompare(b.date);
    return direction === "asc" ? diff : -diff;
  });

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const requested = Math.floor(toNumber(params.get("page")) ?? 1);
  const page = Math.min(Math.max(requested, 1), totalPages);

  return {
    items: sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    total: sorted.length,
    sum: sorted.reduce((acc, e) => acc + e.amount, 0),
    totalPages,
    page,
    sort,
  };
}

/** Mavjud parametrlarni saqlagan holda faqat keraklilarini o'zgartiradi. */
export function buildUrl(current: URLSearchParams, changes: Record<string, string>) {
  const next = new URLSearchParams(current.toString());
  for (const [key, value] of Object.entries(changes)) {
    if (value) next.set(key, value);
    else next.delete(key);
  }
  const query = next.toString();
  return query ? `/expenses?${query}` : "/expenses";
}
