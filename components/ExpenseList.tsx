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
      <div className="flex-1 border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center bg-gray-50/50 py-12">
        <p className="text-gray-400 font-medium">No expenses found</p>
        <p className="text-gray-300 text-sm">Click "Add Expense" to start</p>
      </div>
    );
  }

  // Filter to show only completed expenses
  const completedExpenses = expenses.filter((exp) => exp.status === 'completed');

  if (completedExpenses.length === 0) {
    return (
      <div className="flex-1 border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center bg-gray-50/50 py-12">
        <p className="text-gray-400 font-medium">No completed expenses yet</p>
        <p className="text-gray-300 text-sm">Add expenses to track your spending</p>
      </div>
    );
  }

  const groupedExpenses = groupExpensesByMonth(completedExpenses);
  const sortedMonths = Object.keys(groupedExpenses).sort().reverse();

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="space-y-6">
        {sortedMonths.map((monthKey) => {
          const monthExpenses = groupedExpenses[monthKey];
          const monthTotal = calculateMonthTotal(monthExpenses);

          return (
            <div key={monthKey} className="space-y-3">
              <div className="sticky top-0 bg-gray-50 py-2 px-1 flex justify-between items-center">
                <h3 className="text-sm font-bold text-gray-600 uppercase tracking-wide">
                  {formatMonthYear(monthKey)}
                </h3>
                <span className="text-sm font-semibold text-orange-600">
                  Total: {formatAmount(monthTotal)}
                </span>
              </div>

              {monthExpenses.map((expense) => (
                <div
                  key={expense._id}
                  className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow duration-200"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-gray-900 truncate">
                          {expense.title}
                        </h3>
                        {expense.isRecurring && (
                          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">
                            Recurring
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-500 mb-2">
                        {expense.category} • {formatDate(expense.date)}
                      </p>
                      <p className="text-lg font-bold text-orange-600">
                        {formatAmount(expense.amount)}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => onEdit(expense)}
                        className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-lg transition-colors duration-200"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => onDelete(expense._id)}
                        disabled={isDeleting === expense._id}
                        className="px-3 py-1.5 text-sm bg-red-100 hover:bg-red-200 text-red-700 font-medium rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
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
