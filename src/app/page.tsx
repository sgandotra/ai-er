"use client";

import { useState, useMemo } from "react";
import { useExpenses } from "@/hooks/useExpenses";
import ExpenseForm from "@/components/ExpenseForm";
import ExpenseList from "@/components/ExpenseList";
import ExpenseFilters from "@/components/ExpenseFilters";
import SummaryCards from "@/components/SummaryCards";
import SpendingChart from "@/components/SpendingChart";
import EditExpenseModal from "@/components/EditExpenseModal";
import { Category, Expense } from "@/types/expense";
import { exportToCSV } from "@/utils/csv";

export default function Home() {
  const { expenses, isLoaded, addExpense, updateExpense, deleteExpense } =
    useExpenses();

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<Category | "All">("All");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [activeTab, setActiveTab] = useState<"expenses" | "analytics">(
    "expenses"
  );

  const filteredExpenses = useMemo(() => {
    return expenses.filter((e) => {
      if (
        search &&
        !e.description.toLowerCase().includes(search.toLowerCase())
      ) {
        return false;
      }
      if (categoryFilter !== "All" && e.category !== categoryFilter) {
        return false;
      }
      if (dateFrom && e.date < dateFrom) return false;
      if (dateTo && e.date > dateTo) return false;
      return true;
    });
  }, [expenses, search, categoryFilter, dateFrom, dateTo]);

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-gray-400">Loading expenses...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <header className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Expense Tracker
            </h1>
            <p className="text-gray-500 mt-1">
              Manage and track your personal finances
            </p>
          </div>
          <button
            onClick={() => exportToCSV(filteredExpenses)}
            disabled={filteredExpenses.length === 0}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed text-sm"
          >
            Export CSV
          </button>
        </header>

        <SummaryCards expenses={expenses} />

        {/* Tab navigation */}
        <div className="mt-6 border-b border-gray-200">
          <nav className="flex gap-6">
            <button
              onClick={() => setActiveTab("expenses")}
              className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === "expenses"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              Expenses
            </button>
            <button
              onClick={() => setActiveTab("analytics")}
              className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === "analytics"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              Analytics
            </button>
          </nav>
        </div>

        <div className="mt-6 space-y-6">
          {activeTab === "expenses" ? (
            <>
              <ExpenseForm onAdd={addExpense} />
              <ExpenseFilters
                search={search}
                onSearchChange={setSearch}
                categoryFilter={categoryFilter}
                onCategoryFilterChange={setCategoryFilter}
                dateFrom={dateFrom}
                onDateFromChange={setDateFrom}
                dateTo={dateTo}
                onDateToChange={setDateTo}
              />
              <ExpenseList
                expenses={filteredExpenses}
                onDelete={deleteExpense}
                onEdit={setEditingExpense}
              />
            </>
          ) : (
            <SpendingChart expenses={expenses} />
          )}
        </div>
      </div>

      {editingExpense && (
        <EditExpenseModal
          expense={editingExpense}
          onSave={updateExpense}
          onClose={() => setEditingExpense(null)}
        />
      )}
    </main>
  );
}
