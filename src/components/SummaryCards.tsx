"use client";

import { Expense } from "@/types/expense";
import { formatCurrency } from "@/utils/format";

interface SummaryCardsProps {
  expenses: Expense[];
}

export default function SummaryCards({ expenses }: SummaryCardsProps) {
  const totalSpending = expenses.reduce((sum, e) => sum + e.amount, 0);

  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  const monthlySpending = expenses
    .filter((e) => {
      const d = new Date(e.date);
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    })
    .reduce((sum, e) => sum + e.amount, 0);

  const categoryTotals = expenses.reduce(
    (acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + e.amount;
      return acc;
    },
    {} as Record<string, number>
  );

  const topCategory =
    Object.entries(categoryTotals).sort(([, a], [, b]) => b - a)[0] ?? null;

  const avgExpense =
    expenses.length > 0 ? totalSpending / expenses.length : 0;

  const cards = [
    {
      label: "Total Spending",
      value: formatCurrency(totalSpending),
      color: "bg-blue-50 border-blue-200 text-blue-700",
    },
    {
      label: "This Month",
      value: formatCurrency(monthlySpending),
      color: "bg-green-50 border-green-200 text-green-700",
    },
    {
      label: "Top Category",
      value: topCategory ? topCategory[0] : "N/A",
      color: "bg-purple-50 border-purple-200 text-purple-700",
    },
    {
      label: "Avg. Expense",
      value: formatCurrency(avgExpense),
      color: "bg-orange-50 border-orange-200 text-orange-700",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className={`rounded-xl border p-4 ${card.color}`}
        >
          <p className="text-sm font-medium opacity-80">{card.label}</p>
          <p className="text-xl font-bold mt-1">{card.value}</p>
        </div>
      ))}
    </div>
  );
}
