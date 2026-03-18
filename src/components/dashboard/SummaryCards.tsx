"use client";

import { Expense } from "@/types/expense";
import { formatCurrency } from "@/utils/formatting";
import { getMonthlySpending, getTopCategory } from "@/hooks/useExpenses";

interface SummaryCardsProps {
  expenses: Expense[];
  isLoaded: boolean;
}

interface CardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ReactNode;
  gradient: string;
  isLoaded: boolean;
}

function SummaryCard({ title, value, subtitle, icon, gradient, isLoaded }: CardProps) {
  return (
    <div className={`rounded-2xl p-5 text-white ${gradient} shadow-lg`}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-white/70 text-xs font-medium uppercase tracking-wide">{title}</p>
          {isLoaded ? (
            <p className="text-2xl font-bold mt-1 tracking-tight">{value}</p>
          ) : (
            <div className="h-8 w-28 bg-white/20 rounded-lg mt-1 animate-pulse" />
          )}
        </div>
        <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0">
          {icon}
        </div>
      </div>
      <p className="text-white/60 text-xs">{subtitle}</p>
    </div>
  );
}

export default function SummaryCards({ expenses, isLoaded }: SummaryCardsProps) {
  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const monthly = getMonthlySpending(expenses);
  const { category: topCat, amount: topAmt } = getTopCategory(expenses);

  const avgPerExpense = expenses.length > 0 ? total / expenses.length : 0;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <SummaryCard
        title="Total Spending"
        value={formatCurrency(total)}
        subtitle={`Across ${expenses.length} expense${expenses.length !== 1 ? "s" : ""}`}
        gradient="bg-gradient-to-br from-indigo-600 to-indigo-800"
        isLoaded={isLoaded}
        icon={
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        }
      />

      <SummaryCard
        title="This Month"
        value={formatCurrency(monthly)}
        subtitle="Current month spending"
        gradient="bg-gradient-to-br from-violet-600 to-purple-800"
        isLoaded={isLoaded}
        icon={
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        }
      />

      <SummaryCard
        title="Top Category"
        value={topCat ?? "—"}
        subtitle={topCat ? `${formatCurrency(topAmt)} total` : "No expenses yet"}
        gradient="bg-gradient-to-br from-fuchsia-600 to-pink-700"
        isLoaded={isLoaded}
        icon={
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
          </svg>
        }
      />

      <SummaryCard
        title="Avg per Expense"
        value={formatCurrency(avgPerExpense)}
        subtitle="Average transaction value"
        gradient="bg-gradient-to-br from-indigo-500 to-violet-700"
        isLoaded={isLoaded}
        icon={
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        }
      />
    </div>
  );
}
