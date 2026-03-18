import { Expense } from "@/types/expense";

const STORAGE_KEY = "expense_tracker_expenses";

export function loadExpenses(): Expense[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultExpenses();
    return JSON.parse(raw) as Expense[];
  } catch {
    return [];
  }
}

export function saveExpenses(expenses: Expense[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

function getDefaultExpenses(): Expense[] {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");

  const sample: Omit<Expense, "id" | "createdAt">[] = [
    { date: `${year}-${month}-01`, amount: 45.5, category: "Food", description: "Weekly groceries" },
    { date: `${year}-${month}-02`, amount: 12.0, category: "Transportation", description: "Subway pass top-up" },
    { date: `${year}-${month}-03`, amount: 89.99, category: "Shopping", description: "New shoes" },
    { date: `${year}-${month}-05`, amount: 15.0, category: "Entertainment", description: "Netflix subscription" },
    { date: `${year}-${month}-06`, amount: 120.0, category: "Bills", description: "Electricity bill" },
    { date: `${year}-${month}-07`, amount: 32.5, category: "Food", description: "Restaurant dinner" },
    { date: `${year}-${month}-08`, amount: 55.0, category: "Transportation", description: "Gas fill-up" },
    { date: `${year}-${month}-10`, amount: 9.99, category: "Entertainment", description: "Spotify subscription" },
    { date: `${year}-${month}-12`, amount: 200.0, category: "Bills", description: "Internet bill" },
    { date: `${year}-${month}-14`, amount: 68.0, category: "Food", description: "Meal prep ingredients" },
  ];

  const expenses = sample.map((e, i) => ({
    ...e,
    id: `default_${i}_${Date.now()}`,
    createdAt: new Date().toISOString(),
  }));

  saveExpenses(expenses);
  return expenses;
}
