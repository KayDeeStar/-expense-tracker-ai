"use client";

import { useState, useEffect, useCallback } from "react";
import { Expense, ExpenseFormData, ExpenseFilters, Category } from "@/types/expense";
import { loadExpenses, saveExpenses } from "@/utils/storage";
import { getTodayString } from "@/utils/formatting";

export function useExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setExpenses(loadExpenses());
    setIsLoaded(true);
  }, []);

  const addExpense = useCallback((data: ExpenseFormData) => {
    const newExpense: Expense = {
      id: `exp_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
      date: data.date,
      amount: parseFloat(data.amount),
      category: data.category,
      description: data.description.trim(),
      createdAt: new Date().toISOString(),
    };
    setExpenses((prev) => {
      const updated = [newExpense, ...prev];
      saveExpenses(updated);
      return updated;
    });
    return newExpense;
  }, []);

  const updateExpense = useCallback((id: string, data: ExpenseFormData) => {
    setExpenses((prev) => {
      const updated = prev.map((e) =>
        e.id === id
          ? {
              ...e,
              date: data.date,
              amount: parseFloat(data.amount),
              category: data.category,
              description: data.description.trim(),
            }
          : e
      );
      saveExpenses(updated);
      return updated;
    });
  }, []);

  const deleteExpense = useCallback((id: string) => {
    setExpenses((prev) => {
      const updated = prev.filter((e) => e.id !== id);
      saveExpenses(updated);
      return updated;
    });
  }, []);

  const deleteMultiple = useCallback((ids: string[]) => {
    const idSet = new Set(ids);
    setExpenses((prev) => {
      const updated = prev.filter((e) => !idSet.has(e.id));
      saveExpenses(updated);
      return updated;
    });
  }, []);

  return {
    expenses,
    isLoaded,
    addExpense,
    updateExpense,
    deleteExpense,
    deleteMultiple,
  };
}

export function filterExpenses(
  expenses: Expense[],
  filters: ExpenseFilters
): Expense[] {
  return expenses.filter((e) => {
    if (filters.search) {
      const q = filters.search.toLowerCase();
      if (
        !e.description.toLowerCase().includes(q) &&
        !e.category.toLowerCase().includes(q)
      ) {
        return false;
      }
    }
    if (filters.category !== "All" && e.category !== filters.category) {
      return false;
    }
    if (filters.dateFrom && e.date < filters.dateFrom) return false;
    if (filters.dateTo && e.date > filters.dateTo) return false;
    return true;
  });
}

export function getMonthlySpending(expenses: Expense[]): number {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const prefix = `${year}-${month}`;
  return expenses
    .filter((e) => e.date.startsWith(prefix))
    .reduce((sum, e) => sum + e.amount, 0);
}

export function getTopCategory(expenses: Expense[]): { category: Category | null; amount: number } {
  const totals: Partial<Record<Category, number>> = {};
  for (const e of expenses) {
    totals[e.category] = (totals[e.category] ?? 0) + e.amount;
  }
  let topCat: Category | null = null;
  let topAmt = 0;
  for (const [cat, amt] of Object.entries(totals) as [Category, number][]) {
    if (amt > topAmt) {
      topAmt = amt;
      topCat = cat;
    }
  }
  return { category: topCat, amount: topAmt };
}

export function getCategoryTotals(
  expenses: Expense[]
): { name: Category; value: number }[] {
  const totals: Partial<Record<Category, number>> = {};
  for (const e of expenses) {
    totals[e.category] = (totals[e.category] ?? 0) + e.amount;
  }
  return Object.entries(totals)
    .map(([name, value]) => ({ name: name as Category, value: value as number }))
    .sort((a, b) => b.value - a.value);
}

export function getMonthlyData(
  expenses: Expense[]
): { month: string; amount: number }[] {
  const monthTotals: Record<string, number> = {};
  for (const e of expenses) {
    const d = new Date(e.date + "T00:00:00");
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    monthTotals[key] = (monthTotals[key] ?? 0) + e.amount;
  }
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return Object.entries(monthTotals)
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-6)
    .map(([key, amount]) => {
      const [year, mon] = key.split("-");
      return { month: `${months[parseInt(mon) - 1]} ${year}`, amount };
    });
}

export function getDefaultFilterDates(): { dateFrom: string; dateTo: string } {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  return {
    dateFrom: `${year}-${month}-01`,
    dateTo: getTodayString(),
  };
}
