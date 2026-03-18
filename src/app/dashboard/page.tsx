"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import SummaryCards from "@/components/dashboard/SummaryCards";
import CategoryPieChart from "@/components/dashboard/CategoryPieChart";
import MonthlyBarChart from "@/components/dashboard/MonthlyBarChart";
import RecentExpenses from "@/components/dashboard/RecentExpenses";
import Modal from "@/components/ui/Modal";
import ExpenseForm from "@/components/expenses/ExpenseForm";
import { useExpenses } from "@/hooks/useExpenses";
import { ExpenseFormData } from "@/types/expense";

export default function DashboardPage() {
  const { expenses, isLoaded, addExpense } = useExpenses();
  const [showAddModal, setShowAddModal] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  function handleAddExpense(data: ExpenseFormData) {
    addExpense(data);
    setShowAddModal(false);
    setSuccessMsg("Expense added successfully!");
    setTimeout(() => setSuccessMsg(""), 3000);
  }

  return (
    <>
      <Header onAddExpense={() => setShowAddModal(true)} />

      <main className="flex-1 p-4 md:p-6 space-y-6 max-w-7xl mx-auto w-full">
        {/* Success toast */}
        {successMsg && (
          <div className="fixed top-20 right-4 z-40 bg-green-600 text-white px-4 py-3 rounded-xl shadow-lg text-sm font-medium flex items-center gap-2 animate-in fade-in slide-in-from-bottom-4">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            {successMsg}
          </div>
        )}

        {/* Summary cards */}
        <SummaryCards expenses={expenses} isLoaded={isLoaded} />

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CategoryPieChart expenses={expenses} />
          <MonthlyBarChart expenses={expenses} />
        </div>

        {/* Recent expenses */}
        <RecentExpenses expenses={expenses} />
      </main>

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
    </>
  );
}
