"use client";

import { useExpenses } from "@/hooks/useExpenses";
import ExpenseForm from "@/components/ExpenseForm";
import ExpenseList from "@/components/ExpenseList";
import { formatCurrency } from "@/utils/format";

export default function Home() {
  const { expenses, isLoaded, addExpense, deleteExpense } = useExpenses();

  const totalSpending = expenses.reduce((sum, e) => sum + e.amount, 0);

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Expense Tracker</h1>
          <p className="text-gray-500 mt-1">
            Total spending: {formatCurrency(totalSpending)}
          </p>
        </header>

        <div className="space-y-6">
          <ExpenseForm onAdd={addExpense} />
          <ExpenseList expenses={expenses} onDelete={deleteExpense} />
        </div>
      </div>
    </main>
  );
}
