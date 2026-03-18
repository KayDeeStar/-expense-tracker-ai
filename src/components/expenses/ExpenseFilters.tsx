"use client";

import { ExpenseFilters as IFilters, CATEGORIES } from "@/types/expense";

interface ExpenseFiltersProps {
  filters: IFilters;
  onChange: (filters: IFilters) => void;
  onReset: () => void;
}

export default function ExpenseFilters({ filters, onChange, onReset }: ExpenseFiltersProps) {
  function set<K extends keyof IFilters>(key: K, value: IFilters[K]) {
    onChange({ ...filters, [key]: value });
  }

  const hasActiveFilters =
    filters.search ||
    filters.category !== "All" ||
    filters.dateFrom ||
    filters.dateTo;

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm space-y-4">
      {/* Search */}
      <div className="relative">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
          fill="none" viewBox="0 0 24 24" stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          value={filters.search}
          onChange={(e) => set("search", e.target.value)}
          placeholder="Search expenses..."
          className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-300 transition-all"
        />
      </div>

      <div className="flex flex-wrap gap-3">
        {/* Category filter */}
        <div className="flex-1 min-w-[140px]">
          <label className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wide">Category</label>
          <select
            value={filters.category}
            onChange={(e) => set("category", e.target.value as IFilters["category"])}
            className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-300 transition-all"
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Date from */}
        <div className="flex-1 min-w-[140px]">
          <label className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wide">From</label>
          <input
            type="date"
            value={filters.dateFrom}
            onChange={(e) => set("dateFrom", e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-300 transition-all"
          />
        </div>

        {/* Date to */}
        <div className="flex-1 min-w-[140px]">
          <label className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wide">To</label>
          <input
            type="date"
            value={filters.dateTo}
            onChange={(e) => set("dateTo", e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-300 transition-all"
          />
        </div>

        {/* Reset */}
        {hasActiveFilters && (
          <div className="flex items-end">
            <button
              onClick={onReset}
              className="px-3 py-2 rounded-xl text-sm text-indigo-600 hover:bg-indigo-50 border border-indigo-200 transition-colors font-medium"
            >
              Reset
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
