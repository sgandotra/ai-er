"use client";

import { Expense } from "@/types/expense";
import { CATEGORIES } from "@/types/expense";
import { formatCurrency } from "@/utils/format";

interface SpendingChartProps {
  expenses: Expense[];
}

const CHART_COLORS: Record<string, string> = {
  Food: "bg-orange-500",
  Transportation: "bg-blue-500",
  Entertainment: "bg-purple-500",
  Shopping: "bg-pink-500",
  Bills: "bg-red-500",
  Other: "bg-gray-500",
};

export default function SpendingChart({ expenses }: SpendingChartProps) {
  const categoryTotals = CATEGORIES.map((cat) => ({
    category: cat,
    total: expenses
      .filter((e) => e.category === cat)
      .reduce((sum, e) => sum + e.amount, 0),
  })).filter((c) => c.total > 0);

  const maxTotal = Math.max(...categoryTotals.map((c) => c.total), 1);

  // Monthly trend (last 6 months)
  const monthlyData: { label: string; total: number }[] = [];
  const now = new Date();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const month = d.getMonth();
    const year = d.getFullYear();
    const label = d.toLocaleDateString("en-US", {
      month: "short",
      year: "2-digit",
    });
    const total = expenses
      .filter((e) => {
        const ed = new Date(e.date);
        return ed.getMonth() === month && ed.getFullYear() === year;
      })
      .reduce((sum, e) => sum + e.amount, 0);
    monthlyData.push({ label, total });
  }
  const maxMonthly = Math.max(...monthlyData.map((m) => m.total), 1);

  if (expenses.length === 0) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Category breakdown */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Spending by Category
        </h3>
        <div className="space-y-3">
          {categoryTotals.map(({ category, total }) => (
            <div key={category}>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium text-gray-700">{category}</span>
                <span className="text-gray-500">{formatCurrency(total)}</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-3">
                <div
                  className={`h-3 rounded-full ${CHART_COLORS[category]} transition-all duration-500`}
                  style={{ width: `${(total / maxTotal) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Monthly trend */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Monthly Trend
        </h3>
        <div className="flex items-end gap-2 h-48">
          {monthlyData.map(({ label, total }) => (
            <div
              key={label}
              className="flex-1 flex flex-col items-center justify-end h-full"
            >
              <span className="text-xs text-gray-500 mb-1">
                {total > 0 ? formatCurrency(total) : ""}
              </span>
              <div
                className="w-full bg-blue-500 rounded-t-md transition-all duration-500 min-h-[4px]"
                style={{
                  height: `${total > 0 ? (total / maxMonthly) * 80 : 2}%`,
                }}
              />
              <span className="text-xs text-gray-500 mt-2">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
