"use client";

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell,
} from "recharts";
import { Expense } from "@/types/expense";
import { getMonthlyData } from "@/hooks/useExpenses";
import { formatCurrency } from "@/utils/formatting";

interface MonthlyBarChartProps {
  expenses: Expense[];
}

export default function MonthlyBarChart({ expenses }: MonthlyBarChartProps) {
  const data = getMonthlyData(expenses);

  if (data.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Monthly Spending</h3>
        <div className="h-48 flex items-center justify-center text-gray-400 text-sm">
          No data yet
        </div>
      </div>
    );
  }

  const maxMonth = data.reduce((max, d) => (d.amount > max.amount ? d : max), data[0]);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
      <h3 className="text-sm font-semibold text-gray-700 mb-1">Monthly Spending</h3>
      <p className="text-xs text-gray-400 mb-4">Last 6 months</p>

      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} barSize={32} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: "#9ca3af" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: "#9ca3af" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `$${v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v}`}
            width={42}
          />
          <Tooltip
            formatter={(value: number) => [formatCurrency(value), "Spending"]}
            contentStyle={{
              borderRadius: "12px",
              border: "1px solid #e5e7eb",
              boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
              padding: "8px 12px",
            }}
            cursor={{ fill: "#f5f3ff", radius: 8 }}
          />
          <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
            {data.map((entry) => (
              <Cell
                key={entry.month}
                fill={entry.month === maxMonth.month ? "#6366f1" : "#c7d2fe"}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Highest month callout */}
      {data.length > 1 && (
        <div className="mt-3 flex items-center gap-2 text-xs text-gray-500 bg-indigo-50 rounded-xl px-3 py-2">
          <svg className="w-4 h-4 text-indigo-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
          <span>
            Highest: <strong className="text-indigo-700">{maxMonth.month}</strong> —{" "}
            {formatCurrency(maxMonth.amount)}
          </span>
        </div>
      )}
    </div>
  );
}
