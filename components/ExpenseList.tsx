"use client";
import { Expense } from "./ExpenseModal";

interface ExpenseListProps {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
  isDeleting?: string | null;
}

interface GroupedExpenses {
  [key: string]: Expense[];
}

export const ExpenseList = ({
  expenses,
  onEdit,
  onDelete,
  isDeleting,
}: ExpenseListProps) => {
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "INR",
    }).format(amount);
  };

  const getMonthYearKey = (date: string) => {
    const d = new Date(date);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
  };

  const formatMonthYear = (key: string) => {
    const [year, month] = key.split("-");
    const date = new Date(parseInt(year), parseInt(month) - 1);
    return date.toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });
  };

  const groupExpensesByMonth = (expenses: Expense[]): GroupedExpenses => {
    return expenses.reduce((groups: GroupedExpenses, expense) => {
      const key = getMonthYearKey(expense.date);
      if (!groups[key]) {
        groups[key] = [];
      }
      groups[key].push(expense);
      return groups;
    }, {});
  };

  const calculateMonthTotal = (expenses: Expense[]) => {
    return expenses.reduce((total, expense) => total + expense.amount, 0);
  };

  if (expenses.length === 0) {
    return (
      <div className="flex-1 border-2 border-dashed border-white/[0.06] rounded-2xl flex flex-col items-center justify-center bg-[#0B1220]/50 py-12">
        <p className="text-[#6B7280] font-medium">No expenses found</p>
        <p className="text-[#4B5563] text-sm">Click "Add Expense" to start</p>
      </div>
    );
  }

  // Filter to show only completed expenses
  const completedExpenses = expenses.filter((exp) => exp.status === 'completed');

  if (completedExpenses.length === 0) {
    return (
      <div className="flex-1 border-2 border-dashed border-white/[0.06] rounded-2xl flex flex-col items-center justify-center bg-[#0B1220]/50 py-12">
        <p className="text-[#6B7280] font-medium">No completed expenses yet</p>
        <p className="text-[#4B5563] text-sm">Add expenses to track your spending</p>
      </div>
    );
  }

  const groupedExpenses = groupExpensesByMonth(completedExpenses);
  const sortedMonths = Object.keys(groupedExpenses).sort().reverse();

  return (
    <div className="flex-1 overflow-y-auto max-h-[1000px] px-6">
      <div className="space-y-6">
        {sortedMonths.map((monthKey) => {
          const monthExpenses = groupedExpenses[monthKey];
          // Sort expenses within the month by payment date (newest first)
          // If payment dates are equal, sort by updatedAt (most recently modified first)
          const sortedMonthExpenses = monthExpenses.sort((a, b) => {
            const dateA = new Date(a.date).getTime();
            const dateB = new Date(b.date).getTime();
            
            // Primary sort: by payment date
            if (dateB !== dateA) {
              return dateB - dateA; // Newest payment date first
            }
            
            // Secondary sort: if dates are equal, sort by updatedAt (most recently modified)
            const updatedA = new Date(a.updatedAt).getTime();
            const updatedB = new Date(b.updatedAt).getTime();
            return updatedB - updatedA; // Most recently updated first
          });
          const monthTotal = calculateMonthTotal(monthExpenses);

          return (
            <div key={monthKey} className="space-y-3">
              <div className="sticky top-0 bg-[#111827]/90 backdrop-blur-sm py-2 px-1 flex justify-between items-center border-b border-white/[0.06]">
                <h3 className="text-sm font-bold text-[#9CA3AF] uppercase tracking-wide">
                  {formatMonthYear(monthKey)}
                </h3>
                <span className="text-sm font-semibold text-[#22C55E]">
                  Total: {formatAmount(monthTotal)}
                </span>
              </div>

              {sortedMonthExpenses.map((expense) => (
                <div
                  key={expense._id}
                  className="bg-[#0B1220]/50 border border-white/[0.06] rounded-xl p-4 hover:bg-[#0B1220]/80 hover:border-white/10 transition-all duration-200"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-[#E5E7EB] truncate">
                          {expense.title}
                        </h3>
                        {expense.isRecurring && (
                          <span className="text-xs bg-[#1E3A8A]/30 text-[#60A5FA] border border-[#1E3A8A]/50 px-2 py-0.5 rounded-full font-medium">
                            Recurring
                          </span>
                        )}
                        {expense.group && (
                          <span className="text-xs bg-[#16A085]/20 text-[#16A085] border border-[#16A085]/30 px-2 py-0.5 rounded-full font-medium">
                            {expense.group}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-[#9CA3AF] mb-2">
                        {expense.category} • {formatDate(expense.date)}
                      </p>
                      <p className="text-lg font-bold text-[#22C55E]">
                        {formatAmount(expense.amount)}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => onEdit(expense)}
                        className="px-3 py-1.5 text-sm bg-transparent border border-white/10 hover:bg-white/5 text-[#E5E7EB] font-medium rounded-lg transition-colors duration-200 cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => onDelete(expense._id)}
                        disabled={isDeleting === expense._id}
                        className="px-3 py-1.5 text-sm bg-[#7F1D1D]/20 hover:bg-[#7F1D1D]/30 border border-[#7F1D1D]/30 text-[#FCA5A5] font-medium rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                      >
                        {isDeleting === expense._id ? "..." : "Delete"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
};
