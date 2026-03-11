"use client";

import { useState, useMemo } from "react";
import { useExpenses } from "@/hooks/useExpenses";
import ExpenseForm from "@/components/ExpenseForm";
import ExpenseList from "@/components/ExpenseList";
import ExpenseFilters from "@/components/ExpenseFilters";
import SummaryCards from "@/components/SummaryCards";
import { Category } from "@/types/expense";

export default function Home() {
  const { expenses, isLoaded, addExpense, deleteExpense } = useExpenses();

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<Category | "All">("All");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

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
      <div className="max-w-5xl mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Expense Tracker</h1>
          <p className="text-gray-500 mt-1">
            Manage and track your personal finances
          </p>
        </header>

        <div className="space-y-6">
          <SummaryCards expenses={expenses} />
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
          />
        </div>
      </div>
    </main>
  );
}
