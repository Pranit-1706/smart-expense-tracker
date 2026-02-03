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

  // Get today's date in IST timezone (YYYY-MM-DD format)
  const getISTDateString = () => {
    const now = new Date();
    const istOffset = 5.5 * 60 * 60 * 1000; // IST is UTC+5:30
    const istDate = new Date(now.getTime() + istOffset);
    return istDate.toISOString().split('T')[0]; // Returns YYYY-MM-DD
  };

  const todayIST = getISTDateString();

  // Overdue (Pending): status === "pending" && dueDate < today (strictly less than, not today)
  const overduePayments = expenses.filter((exp) => {
    if (exp.status !== 'pending' || !exp.dueDate) return false;
    const dueDateString = exp.dueDate.split('T')[0]; // Get YYYY-MM-DD part only
    return dueDateString < todayIST;
  });

  // Scheduled: status === "pending" && dueDate >= today (includes today and future)
  const scheduledPayments = expenses.filter((exp) => {
    if (exp.status !== 'pending' || !exp.dueDate) return false;
    const dueDateString = exp.dueDate.split('T')[0]; // Get YYYY-MM-DD part only
    return dueDateString >= todayIST; // Today or future
  }).sort((a, b) => {
    const aDate = new Date(a.dueDate!);
    const bDate = new Date(b.dueDate!);
    return aDate.getTime() - bDate.getTime();
  });

  const allUpcoming = [...overduePayments, ...scheduledPayments];
  const totalUpcoming = allUpcoming.reduce((sum, exp) => sum + exp.amount, 0);

  if (allUpcoming.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center text-[#6B7280] text-sm">
        No upcoming payments
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Overdue Section - Conditionally Rendered */}
      {overduePayments.length > 0 && (
        <div className="pb-4 border-b border-white/[0.06] flex-shrink-0">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-bold text-[#FCA5A5] uppercase">
              ⚠️ Overdue
            </span>
            <span className="text-xs bg-[#7F1D1D]/20 text-[#FCA5A5] border border-[#7F1D1D]/30 px-2 py-0.5 rounded-full font-semibold">
              {overduePayments.length}
            </span>
          </div>
          <div className="space-y-2">
            {overduePayments.slice(0, 2).map((payment) => (
              <div
                key={payment._id}
                className="bg-[#7F1D1D]/10 border border-[#7F1D1D]/30 rounded-lg p-3"
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-sm text-[#E5E7EB] truncate">
                      {payment.title}
                    </h4>
                    <p className="text-xs text-[#9CA3AF]">
                      Due: {formatDate(payment.dueDate!)}
                    </p>
                  </div>
                  <span className="text-sm font-bold text-[#FCA5A5]">
                    {formatAmount(payment.amount)}
                  </span>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => onMarkCompleted(payment)}
                    className="flex-1 px-2 py-1 text-xs bg-[#16A085] hover:bg-[#138D75] text-white font-medium rounded transition-colors cursor-pointer"
                  >
                    Mark Completed
                  </button>
                  <button
                    onClick={() => onEdit(payment)}
                    className="px-2 py-1 text-xs bg-transparent border border-white/10 hover:bg-white/5 text-[#E5E7EB] font-medium rounded transition-colors cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(payment._id)}
                    className="px-2 py-1 text-xs bg-[#7F1D1D]/20 hover:bg-[#7F1D1D]/30 border border-[#7F1D1D]/30 text-[#FCA5A5] font-medium rounded transition-colors cursor-pointer"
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
      <div className="flex-1 overflow-y-auto min-h-0 mb-4">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-bold text-[#60A5FA] uppercase">
            Scheduled
          </span>
          <span className="text-xs bg-[#1E3A8A]/30 text-[#60A5FA] border border-[#1E3A8A]/50 px-2 py-0.5 rounded-full font-semibold">
            {scheduledPayments.length}
          </span>
        </div>
        <div className="space-y-2">
          {scheduledPayments.slice(0, 3).map((payment) => (
            <div
              key={payment._id}
              className="bg-[#1E3A8A]/10 border border-[#1E3A8A]/30 rounded-lg p-3"
            >
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-sm text-[#E5E7EB] truncate">
                      {payment.title}
                    </h4>
                    {payment.isRecurring && (
                      <span className="text-xs bg-[#1E3A8A]/30 text-[#60A5FA] border border-[#1E3A8A]/50 px-1.5 py-0.5 rounded-full font-medium">
                        Recurring
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#9CA3AF]">
                    Due: {formatDate(payment.dueDate!)}
                  </p>
                </div>
                <span className="text-sm font-bold text-[#60A5FA]">
                  {formatAmount(payment.amount)}
                </span>
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => onMarkCompleted(payment)}
                  className="flex-1 px-2 py-1 text-xs bg-[#16A085] hover:bg-[#138D75] text-white font-medium rounded transition-colors cursor-pointer"
                >
                  Mark Completed
                </button>
                <button
                  onClick={() => onEdit(payment)}
                  className="px-2 py-1 text-xs bg-transparent border border-white/10 hover:bg-white/5 text-[#E5E7EB] font-medium rounded transition-colors cursor-pointer"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(payment._id)}
                  className="px-2 py-1 text-xs bg-[#7F1D1D]/20 hover:bg-[#7F1D1D]/30 border border-[#7F1D1D]/30 text-[#FCA5A5] font-medium rounded transition-colors cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer - Always visible at bottom */}
      <div className="pt-4 border-t border-white/[0.06] flex-shrink-0 mt-auto">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm font-semibold text-[#9CA3AF]">
            Total Upcoming
          </span>
          <span className="text-lg font-bold text-[#22C55E]">
            {formatAmount(totalUpcoming)}
          </span>
        </div>
        <button
          onClick={onViewAll}
          className="w-full py-2 text-sm bg-transparent border border-white/10 hover:bg-white/5 text-[#E5E7EB] font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
        >
          View All ({allUpcoming.length})
        </button>
      </div>
    </div>
  );
};
