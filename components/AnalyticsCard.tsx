"use client";
import { Expense } from "./ExpenseModal";

interface AnalyticsCardProps {
  expenses: Expense[];
  onViewDetails: () => void;
}

export const AnalyticsCard = ({ expenses, onViewDetails }: AnalyticsCardProps) => {
  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "INR",
    }).format(amount);
  };

  // Get current month data
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  const currentMonthExpenses = expenses.filter((exp) => {
    if (exp.status !== 'completed' || !exp.date) return false;
    const expDate = new Date(exp.date);
    return expDate.getMonth() === currentMonth && expDate.getFullYear() === currentYear;
  });

  const currentMonthTotal = currentMonthExpenses.reduce((sum, exp) => sum + exp.amount, 0);
  const currentMonthCount = currentMonthExpenses.length;

  // Get previous month data for comparison
  const prevMonth = currentMonth === 0 ? 11 : currentMonth - 1;
  const prevYear = currentMonth === 0 ? currentYear - 1 : currentYear;

  const prevMonthExpenses = expenses.filter((exp) => {
    if (exp.status !== 'completed' || !exp.date) return false;
    const expDate = new Date(exp.date);
    return expDate.getMonth() === prevMonth && expDate.getFullYear() === prevYear;
  });

  const prevMonthTotal = prevMonthExpenses.reduce((sum, exp) => sum + exp.amount, 0);

  // Calculate percentage change
  const percentageChange = prevMonthTotal > 0 
    ? ((currentMonthTotal - prevMonthTotal) / prevMonthTotal) * 100 
    : 0;

  // Get top category
  const categoryTotals: { [key: string]: number } = {};
  currentMonthExpenses.forEach((exp) => {
    categoryTotals[exp.category] = (categoryTotals[exp.category] || 0) + exp.amount;
  });

  const topCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 space-y-4">
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-4">
          <p className="text-xs text-orange-600 font-semibold uppercase mb-1">
            This Month
          </p>
          <p className="text-2xl font-bold text-gray-900">
            {formatAmount(currentMonthTotal)}
          </p>
          <p className="text-xs text-gray-600 mt-1">
            {currentMonthCount} transaction{currentMonthCount !== 1 ? 's' : ''}
          </p>
        </div>

        {prevMonthTotal > 0 && (
          <div className="flex items-center gap-2 px-2">
            <div className={`flex items-center gap-1 text-sm font-semibold ${
              percentageChange > 0 ? 'text-red-600' : percentageChange < 0 ? 'text-green-600' : 'text-gray-600'
            }`}>
              {percentageChange > 0 ? '↑' : percentageChange < 0 ? '↓' : '→'}
              <span>{Math.abs(percentageChange).toFixed(1)}%</span>
            </div>
            <span className="text-xs text-gray-500">vs last month</span>
          </div>
        )}

        {topCategory && (
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-500 mb-1">Top Category</p>
            <p className="text-sm font-semibold text-gray-900">{topCategory[0]}</p>
            <p className="text-xs text-orange-600 font-medium">
              {formatAmount(topCategory[1])}
            </p>
          </div>
        )}
      </div>

      <button
        onClick={onViewDetails}
        className="w-full mt-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-colors text-sm"
      >
        View Details
      </button>
    </div>
  );
};
