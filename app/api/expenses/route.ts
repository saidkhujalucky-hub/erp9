import { createExpense, getExpenses } from "@/lib/store";
import { validateExpense } from "@/lib/validate";
import type { ExpenseInput } from "@/types/expense";

export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json(getExpenses());
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "JSON formati noto‘g‘ri." }, { status: 400 });
  }
  const { data, errors, valid } = validateExpense(body);
  if (!valid) return Response.json({ error: Object.values(errors).join(" "), errors }, { status: 400 });
  return Response.json(createExpense(data as ExpenseInput), { status: 201 });
}
