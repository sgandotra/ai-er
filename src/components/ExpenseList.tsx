"use client";

import { Expense } from "@/types/expense";
import { formatCurrency, formatDate } from "@/utils/format";

const CATEGORY_COLORS: Record<string, string> = {
  Food: "bg-orange-100 text-orange-700",
  Transportation: "bg-blue-100 text-blue-700",
  Entertainment: "bg-purple-100 text-purple-700",
  Shopping: "bg-pink-100 text-pink-700",
  Bills: "bg-red-100 text-red-700",
  Other: "bg-gray-100 text-gray-700",
};

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => void;
  onEdit?: (expense: Expense) => void;
}

export default function ExpenseList({
  expenses,
  onDelete,
  onEdit,
}: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
        <p className="text-gray-500">
          No expenses yet. Add your first expense above!
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">
          Expenses ({expenses.length})
        </h2>
        <span className="text-sm text-gray-500">
          Total: {formatCurrency(expenses.reduce((s, e) => s + e.amount, 0))}
        </span>
      </div>
      <ul className="divide-y divide-gray-100">
        {expenses.map((expense) => (
          <li
            key={expense.id}
            className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3">
                <p className="font-medium text-gray-900 truncate">
                  {expense.description}
                </p>
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                    CATEGORY_COLORS[expense.category]
                  }`}
                >
                  {expense.category}
                </span>
              </div>
              <p className="text-sm text-gray-500 mt-1">
                {formatDate(expense.date)}
              </p>
            </div>
            <div className="flex items-center gap-3 ml-4">
              <span className="font-semibold text-gray-900">
                {formatCurrency(expense.amount)}
              </span>
              {onEdit && (
                <button
                  onClick={() => onEdit(expense)}
                  className="text-blue-400 hover:text-blue-600 transition-colors text-sm"
                >
                  Edit
                </button>
              )}
              <button
                onClick={() => onDelete(expense.id)}
                className="text-red-400 hover:text-red-600 transition-colors text-sm"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
