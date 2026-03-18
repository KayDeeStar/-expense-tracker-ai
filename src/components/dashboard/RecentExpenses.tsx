"use client";

import Link from "next/link";
import { Expense, CATEGORY_ICONS, CATEGORY_COLORS } from "@/types/expense";
import { formatCurrency, formatDate } from "@/utils/formatting";

interface RecentExpensesProps {
  expenses: Expense[];
}

export default function RecentExpenses({ expenses }: RecentExpensesProps) {
  const sorted = [...expenses]
    .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt))
    .slice(0, 5);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-gray-700">Recent Expenses</h3>
          <p className="text-xs text-gray-400">Latest transactions</p>
        </div>
        <Link
          href="/expenses"
          className="text-xs font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
        >
          View all →
        </Link>
      </div>

      {sorted.length === 0 ? (
        <div className="text-center py-8 text-gray-400 text-sm">
          No expenses yet. Add your first one!
        </div>
      ) : (
        <div className="space-y-3">
          {sorted.map((expense) => {
            const icon = CATEGORY_ICONS[expense.category];
            const color = CATEGORY_COLORS[expense.category];
            return (
              <div key={expense.id} className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-base flex-shrink-0"
                  style={{ backgroundColor: color + "20" }}
                >
                  {icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">{expense.description}</p>
                  <p className="text-xs text-gray-400">{formatDate(expense.date)}</p>
                </div>
                <span className="text-sm font-semibold text-gray-900 flex-shrink-0">
                  {formatCurrency(expense.amount)}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
