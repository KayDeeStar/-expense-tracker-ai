"use client";

import { useState, useMemo } from "react";
import Header from "@/components/layout/Header";
import ExpenseFilters from "@/components/expenses/ExpenseFilters";
import ExpenseList from "@/components/expenses/ExpenseList";
import Modal from "@/components/ui/Modal";
import ExpenseForm from "@/components/expenses/ExpenseForm";
import { useExpenses, filterExpenses } from "@/hooks/useExpenses";
import { Expense, ExpenseFormData, ExpenseFilters as IFilters } from "@/types/expense";
import { exportToCSV } from "@/utils/export";
import { getTodayString } from "@/utils/formatting";

const now = new Date();
const defaultDateFrom = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-01`;

const defaultFilters: IFilters = {
  search: "",
  category: "All",
  dateFrom: "",
  dateTo: "",
};

type SortKey = "date" | "amount" | "category";
type SortDir = "asc" | "desc";

export default function ExpensesPage() {
  const { expenses, isLoaded, addExpense, updateExpense, deleteExpense, deleteMultiple } = useExpenses();

  const [filters, setFilters] = useState<IFilters>(defaultFilters);
  const [sortKey, setSortKey] = useState<SortKey>("date");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const [showAddModal, setShowAddModal] = useState(false);
  const [editExpense, setEditExpense] = useState<Expense | null>(null);
  const [successMsg, setSuccessMsg] = useState("");

  function toast(msg: string) {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(""), 3000);
  }

  function handleAddExpense(data: ExpenseFormData) {
    addExpense(data);
    setShowAddModal(false);
    toast("Expense added!");
  }

  function handleEditExpense(data: ExpenseFormData) {
    if (!editExpense) return;
    updateExpense(editExpense.id, data);
    setEditExpense(null);
    toast("Expense updated!");
  }

  function handleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  }

  const filtered = useMemo(() => {
    const f = filterExpenses(expenses, filters);
    return [...f].sort((a, b) => {
      let cmp = 0;
      if (sortKey === "date") cmp = a.date.localeCompare(b.date);
      if (sortKey === "amount") cmp = a.amount - b.amount;
      if (sortKey === "category") cmp = a.category.localeCompare(b.category);
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [expenses, filters, sortKey, sortDir]);

  function handleExport() {
    exportToCSV(filtered);
    toast(`Exported ${filtered.length} expense${filtered.length !== 1 ? "s" : ""}!`);
  }

  const SortIcon = ({ k }: { k: SortKey }) => {
    if (sortKey !== k) return <span className="text-gray-300 ml-1">↕</span>;
    return <span className="text-indigo-500 ml-1">{sortDir === "asc" ? "↑" : "↓"}</span>;
  };

  return (
    <>
      <Header onAddExpense={() => setShowAddModal(true)} />

      <main className="flex-1 p-4 md:p-6 space-y-4 max-w-7xl mx-auto w-full">
        {/* Success toast */}
        {successMsg && (
          <div className="fixed top-20 right-4 z-40 bg-green-600 text-white px-4 py-3 rounded-xl shadow-lg text-sm font-medium flex items-center gap-2 animate-in fade-in slide-in-from-bottom-4">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            {successMsg}
          </div>
        )}

        {/* Filters */}
        <ExpenseFilters
          filters={filters}
          onChange={setFilters}
          onReset={() => setFilters(defaultFilters)}
        />

        {/* Toolbar */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">
              {filtered.length} expense{filtered.length !== 1 ? "s" : ""}
              {filtered.length !== expenses.length && (
                <span className="text-indigo-500"> (filtered from {expenses.length})</span>
              )}
            </span>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* Sort controls */}
            <div className="flex items-center gap-1 bg-white border border-gray-200 rounded-xl px-1 py-1">
              {(["date", "amount", "category"] as SortKey[]).map((k) => (
                <button
                  key={k}
                  onClick={() => handleSort(k)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors capitalize ${
                    sortKey === k
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {k} <SortIcon k={k} />
                </button>
              ))}
            </div>

            {/* Export */}
            <button
              onClick={handleExport}
              disabled={filtered.length === 0}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 bg-white text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Export CSV
            </button>
          </div>
        </div>

        {/* Expense list */}
        <ExpenseList
          expenses={filtered}
          onEdit={setEditExpense}
          onDelete={deleteExpense}
          onDeleteSelected={deleteMultiple}
          isLoaded={isLoaded}
        />
      </main>

      {/* Add modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Expense"
      >
        <ExpenseForm
          onSubmit={handleAddExpense}
          onCancel={() => setShowAddModal(false)}
        />
      </Modal>

      {/* Edit modal */}
      <Modal
        isOpen={!!editExpense}
        onClose={() => setEditExpense(null)}
        title="Edit Expense"
      >
        <ExpenseForm
          onSubmit={handleEditExpense}
          onCancel={() => setEditExpense(null)}
          initialData={editExpense ?? undefined}
        />
      </Modal>
    </>
  );
}
