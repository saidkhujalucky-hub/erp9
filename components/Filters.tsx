"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { buildUrl, SORTS } from "@/lib/query";
import { CATEGORIES } from "@/types/expense";

export default function Filters({ sort }: { sort: string }) {
  const router = useRouter();
  const params = useSearchParams();

  function apply(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = (name: string) => String(form.get(name) ?? "").trim();
    router.push(buildUrl(params, {
      search: value("search"),
      category: value("category"),
      minAmount: value("minAmount"),
      maxAmount: value("maxAmount"),
      page: "", // filter o'zgarsa 1-sahifaga qaytamiz
    }));
  }

  return (
    <div className="card">
      {/* key: URL o'zgarganda (masalan, Orqaga tugmasi) inputlar ham yangilanadi */}
      <form key={params.toString()} onSubmit={apply} className="filters">
        <label>Qidiruv
          <input name="search" placeholder="Masalan: taxi" defaultValue={params.get("search") ?? ""} />
        </label>
        <label>Kategoriya
          <select name="category" defaultValue={params.get("category") ?? ""}>
            <option value="">Barchasi</option>
            {Object.entries(CATEGORIES).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
        <label>Min summa
          <input name="minAmount" type="number" min="0" defaultValue={params.get("minAmount") ?? ""} />
        </label>
        <label>Max summa
          <input name="maxAmount" type="number" min="0" defaultValue={params.get("maxAmount") ?? ""} />
        </label>
        <div className="actions">
          <button className="btn" type="submit">Qidirish</button>
          <button className="btn secondary" type="button" onClick={() => router.push(buildUrl(new URLSearchParams(), { sort: params.get("sort") ?? "" }))}>
            Tozalash
          </button>
        </div>
      </form>
      <label className="sort">Saralash
        <select value={sort} onChange={(e) => router.push(buildUrl(params, { sort: e.target.value, page: "" }))}>
          {Object.entries(SORTS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </label>
    </div>
  );
}
