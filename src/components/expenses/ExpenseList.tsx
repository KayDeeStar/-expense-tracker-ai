"use client";

import { useState } from "react";
import { Expense, CATEGORY_ICONS, CATEGORY_COLORS } from "@/types/expense";
import { formatCurrency, formatDate } from "@/utils/formatting";

interface ExpenseListProps {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
  onDeleteSelected: (ids: string[]) => void;
  isLoaded: boolean;
}

export default function ExpenseList({
  expenses,
  onEdit,
  onDelete,
  onDeleteSelected,
  isLoaded,
}: ExpenseListProps) {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  function toggleSelect(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  function toggleAll() {
    if (selected.size === expenses.length) {
      setSelected(new Set());
    } else {
      setSelected(new Set(expenses.map((e) => e.id)));
    }
  }

  function handleDeleteSelected() {
    onDeleteSelected(Array.from(selected));
    setSelected(new Set());
  }

  function confirmDelete(id: string) {
    setDeleteConfirm(id);
  }

  function handleConfirmedDelete() {
    if (deleteConfirm) {
      onDelete(deleteConfirm);
      setDeleteConfirm(null);
    }
  }

  if (!isLoaded) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-12 flex items-center justify-center">
        <div className="flex items-center gap-3 text-gray-400">
          <div className="w-5 h-5 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
          <span className="text-sm">Loading expenses...</span>
        </div>
      </div>
    );
  }

  if (expenses.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-12 text-center">
        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <p className="text-gray-900 font-medium mb-1">No expenses found</p>
        <p className="text-gray-500 text-sm">Add your first expense or adjust your filters</p>
      </div>
    );
  }

  const allSelected = selected.size === expenses.length && expenses.length > 0;

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      {/* Bulk actions bar */}
      {selected.size > 0 && (
        <div className="bg-indigo-50 border-b border-indigo-100 px-4 py-3 flex items-center justify-between">
          <span className="text-sm font-medium text-indigo-700">
            {selected.size} selected
          </span>
          <button
            onClick={handleDeleteSelected}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors border border-red-200"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Delete Selected
          </button>
        </div>
      )}

      {/* Table header */}
      <div className="hidden sm:grid grid-cols-[auto_1fr_auto_auto_auto] gap-4 px-4 py-3 bg-gray-50 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wide">
        <div className="flex items-center">
          <input
            type="checkbox"
            checked={allSelected}
            onChange={toggleAll}
            className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500/40"
          />
        </div>
        <div>Expense</div>
        <div className="text-right">Amount</div>
        <div className="text-center">Date</div>
        <div>Actions</div>
      </div>

      {/* Expense rows */}
      <div className="divide-y divide-gray-100">
        {expenses.map((expense) => {
          const icon = CATEGORY_ICONS[expense.category];
          const color = CATEGORY_COLORS[expense.category];
          const isSelected = selected.has(expense.id);

          return (
            <div
              key={expense.id}
              className={`flex sm:grid sm:grid-cols-[auto_1fr_auto_auto_auto] gap-3 sm:gap-4 px-4 py-3.5 items-center transition-colors ${
                isSelected ? "bg-indigo-50/60" : "hover:bg-gray-50/70"
              }`}
            >
              {/* Checkbox */}
              <div className="hidden sm:flex items-center">
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => toggleSelect(expense.id)}
                  className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500/40"
                />
              </div>

              {/* Category icon + description */}
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-base flex-shrink-0"
                  style={{ backgroundColor: color + "20" }}
                >
                  {icon}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{expense.description}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span
                      className="text-xs font-medium px-1.5 py-0.5 rounded-md"
                      style={{ color, backgroundColor: color + "15" }}
                    >
                      {expense.category}
                    </span>
                    <span className="text-xs text-gray-400 sm:hidden">{formatDate(expense.date)}</span>
                  </div>
                </div>
              </div>

              {/* Amount */}
              <div className="text-right">
                <span className="text-sm font-semibold text-gray-900">
                  {formatCurrency(expense.amount)}
                </span>
              </div>

              {/* Date */}
              <div className="hidden sm:block text-center">
                <span className="text-xs text-gray-500">{formatDate(expense.date)}</span>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-1">
                <button
                  onClick={() => onEdit(expense)}
                  className="p-1.5 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                  aria-label="Edit"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
                <button
                  onClick={() => confirmDelete(expense.id)}
                  className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                  aria-label="Delete"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer summary */}
      <div className="px-4 py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
        <span className="text-xs text-gray-500">{expenses.length} expense{expenses.length !== 1 ? "s" : ""}</span>
        <span className="text-sm font-semibold text-gray-900">
          Total: {formatCurrency(expenses.reduce((s, e) => s + e.amount, 0))}
        </span>
      </div>

      {/* Delete confirm overlay */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setDeleteConfirm(null)} />
          <div className="relative bg-white rounded-2xl shadow-2xl p-6 max-w-sm w-full">
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 className="text-center font-semibold text-gray-900 mb-2">Delete Expense?</h3>
            <p className="text-center text-sm text-gray-500 mb-5">This action cannot be undone.</p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 px-4 py-2 rounded-xl border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmedDelete}
                className="flex-1 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-medium transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
