"use client";
import { Expense } from "./ExpenseModal";

interface UpcomingPaymentsModalProps {
  isOpen: boolean;
  onClose: () => void;
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
  onMarkCompleted: (expense: Expense) => void;
}

interface GroupedPayments {
  [key: string]: Expense[];
}

export const UpcomingPaymentsModal = ({
  isOpen,
  onClose,
  expenses,
  onEdit,
  onDelete,
  onMarkCompleted,
}: UpcomingPaymentsModalProps) => {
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
      year: "numeric",
    });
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

  if (!isOpen) return null;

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
  });

  const allUpcoming = [...overduePayments, ...scheduledPayments];

  const groupByMonth = (payments: Expense[]): GroupedPayments => {
    return payments.reduce((groups: GroupedPayments, payment) => {
      const key = getMonthYearKey(payment.dueDate!);
      if (!groups[key]) {
        groups[key] = [];
      }
      groups[key].push(payment);
      return groups;
    }, {});
  };

  const totalAmount = allUpcoming.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col">
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Upcoming Payments
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              {allUpcoming.length} payment{allUpcoming.length !== 1 ? "s" : ""}{" "}
              • Total: {formatAmount(totalAmount)}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {overduePayments.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-4">
                <h3 className="text-lg font-bold text-red-600">
                  ⚠️ Overdue Payments
                </h3>
                <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full font-semibold">
                  {overduePayments.length}
                </span>
              </div>
              <div className="space-y-3">
                {overduePayments.map((payment) => (
                  <div
                    key={payment._id}
                    className="bg-red-50 border border-red-200 rounded-xl p-4"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold text-gray-900">
                            {payment.title}
                          </h4>
                          {payment.isRecurring && (
                            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">
                              Recurring
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-500 mt-1">
                          {payment.category} • Due: {formatDate(payment.dueDate!)}
                        </p>
                        <p className="text-lg font-bold text-red-600 mt-2">
                          {formatAmount(payment.amount)}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => onMarkCompleted(payment)}
                        className="flex-1 px-4 py-2 text-sm bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-colors"
                      >
                        Mark Completed
                      </button>
                      <button
                        onClick={() => onEdit(payment)}
                        className="px-4 py-2 text-sm bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-lg transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => onDelete(payment._id)}
                        className="px-4 py-2 text-sm bg-red-200 hover:bg-red-300 text-red-700 font-semibold rounded-lg transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {scheduledPayments.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <h3 className="text-lg font-bold text-blue-600">
                  Scheduled Payments
                </h3>
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-semibold">
                  {scheduledPayments.length}
                </span>
              </div>
              <div className="space-y-6">
                {Object.entries(groupByMonth(scheduledPayments))
                  .sort(([a], [b]) => a.localeCompare(b))
                  .map(([monthKey, monthPayments]) => {
                    const monthTotal = monthPayments.reduce(
                      (sum, p) => sum + p.amount,
                      0
                    );

                    return (
                      <div key={monthKey}>
                        <div className="flex justify-between items-center mb-3">
                          <h4 className="text-sm font-bold text-gray-600 uppercase">
                            {formatMonthYear(monthKey)}
                          </h4>
                          <span className="text-sm font-semibold text-blue-600">
                            {formatAmount(monthTotal)}
                          </span>
                        </div>
                        <div className="space-y-3">
                          {monthPayments.map((payment) => (
                            <div
                              key={payment._id}
                              className="bg-blue-50 border border-blue-200 rounded-xl p-4"
                            >
                              <div className="flex justify-between items-start mb-3">
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <h4 className="font-semibold text-gray-900">
                                      {payment.title}
                                    </h4>
                                    {payment.isRecurring && (
                                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">
                                        Recurring
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-sm text-gray-500">
                                    {payment.category} • Due: {formatDate(payment.dueDate!)}
                                  </p>
                                  <p className="text-lg font-bold text-blue-600 mt-2">
                                    {formatAmount(payment.amount)}
                                  </p>
                                </div>
                              </div>
                              <div className="flex gap-2">
                                <button
                                  onClick={() => onMarkCompleted(payment)}
                                  className="flex-1 px-4 py-2 text-sm bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-colors"
                                >
                                  Mark Completed
                                </button>
                                <button
                                  onClick={() => onEdit(payment)}
                                  className="px-4 py-2 text-sm bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-lg transition-colors"
                                >
                                  Edit
                                </button>
                                <button
                                  onClick={() => onDelete(payment._id)}
                                  className="px-4 py-2 text-sm bg-red-200 hover:bg-red-300 text-red-700 font-semibold rounded-lg transition-colors"
                                >
                                  Delete
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}

          {allUpcoming.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <p className="font-medium">No upcoming payments</p>
              <p className="text-sm mt-1">All caught up!</p>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="w-full py-3 px-4 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-xl transition-all duration-200"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
