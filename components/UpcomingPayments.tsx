"use client";
import { Expense } from "./ExpenseModal";

interface UpcomingPaymentsProps {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
  onMarkCompleted: (expense: Expense) => void;
  onViewAll: () => void;
}

export const UpcomingPayments = ({
  expenses,
  onEdit,
  onDelete,
  onMarkCompleted,
  onViewAll,
}: UpcomingPaymentsProps) => {
  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "INR",
    }).format(amount);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Overdue (Pending): status === "pending" && dueDate < today
  const overduePayments = expenses.filter((exp) => {
    if (exp.status !== 'pending' || !exp.dueDate) return false;
    const dueDate = new Date(exp.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    return dueDate < today;
  });

  // Scheduled: status === "pending" && dueDate >= today
  const scheduledPayments = expenses.filter((exp) => {
    if (exp.status !== 'pending' || !exp.dueDate) return false;
    const dueDate = new Date(exp.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    return dueDate >= today;
  }).sort((a, b) => {
    const aDate = new Date(a.dueDate!);
    const bDate = new Date(b.dueDate!);
    return aDate.getTime() - bDate.getTime();
  });

  const allUpcoming = [...overduePayments, ...scheduledPayments];
  const totalUpcoming = allUpcoming.reduce((sum, exp) => sum + exp.amount, 0);

  if (allUpcoming.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-400 text-sm">
        No upcoming payments
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Overdue Section - Conditionally Rendered */}
      {overduePayments.length > 0 && (
        <div className="mb-4 pb-4 border-b border-gray-200">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-bold text-red-600 uppercase">
              ⚠️ Overdue
            </span>
            <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-semibold">
              {overduePayments.length}
            </span>
          </div>
          <div className="space-y-2">
            {overduePayments.slice(0, 2).map((payment) => (
              <div
                key={payment._id}
                className="bg-red-50 border border-red-200 rounded-lg p-3"
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-sm text-gray-900 truncate">
                      {payment.title}
                    </h4>
                    <p className="text-xs text-gray-500">
                      Due: {formatDate(payment.dueDate!)}
                    </p>
                  </div>
                  <span className="text-sm font-bold text-red-600">
                    {formatAmount(payment.amount)}
                  </span>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => onMarkCompleted(payment)}
                    className="flex-1 px-2 py-1 text-xs bg-green-500 hover:bg-green-600 text-white font-medium rounded transition-colors"
                  >
                    Mark Completed
                  </button>
                  <button
                    onClick={() => onEdit(payment)}
                    className="px-2 py-1 text-xs bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium rounded transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(payment._id)}
                    className="px-2 py-1 text-xs bg-red-200 hover:bg-red-300 text-red-700 font-medium rounded transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Scheduled Section */}
      <div className="flex-1 overflow-y-auto">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-bold text-blue-600 uppercase">
            Scheduled
          </span>
          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-semibold">
            {scheduledPayments.length}
          </span>
        </div>
        <div className="space-y-2">
          {scheduledPayments.slice(0, 3).map((payment) => (
            <div
              key={payment._id}
              className="bg-blue-50 border border-blue-200 rounded-lg p-3"
            >
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-sm text-gray-900 truncate">
                      {payment.title}
                    </h4>
                    {payment.isRecurring && (
                      <span className="text-xs bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-full font-medium">
                        Recurring
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500">
                    Due: {formatDate(payment.dueDate!)}
                  </p>
                </div>
                <span className="text-sm font-bold text-blue-600">
                  {formatAmount(payment.amount)}
                </span>
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => onMarkCompleted(payment)}
                  className="flex-1 px-2 py-1 text-xs bg-green-500 hover:bg-green-600 text-white font-medium rounded transition-colors"
                >
                  Mark Completed
                </button>
                <button
                  onClick={() => onEdit(payment)}
                  className="px-2 py-1 text-xs bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium rounded transition-colors"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(payment._id)}
                  className="px-2 py-1 text-xs bg-red-200 hover:bg-red-300 text-red-700 font-medium rounded transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-semibold text-gray-700">
            Total Upcoming
          </span>
          <span className="text-lg font-bold text-orange-600">
            {formatAmount(totalUpcoming)}
          </span>
        </div>
        <button
          onClick={onViewAll}
          className="w-full py-2 text-sm bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-colors"
        >
          View All ({allUpcoming.length})
        </button>
      </div>
    </div>
  );
};
