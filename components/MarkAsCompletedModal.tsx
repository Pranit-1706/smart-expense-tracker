"use client";
import { useState, useEffect } from "react";
import { InputBox } from "./InputBox";
import { PrimaryButton } from "./PrimaryButton";
import { Expense } from "./ExpenseModal";

interface MarkAsCompletedModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (expenseId: string, paymentDate: string) => void;
  expense: Expense | null;
  isLoading?: boolean;
}

export const MarkAsCompletedModal = ({
  isOpen,
  onClose,
  onSave,
  expense,
  isLoading = false,
}: MarkAsCompletedModalProps) => {
  // Get today's date in IST timezone
  const getISTDate = () => {
    const now = new Date();
    const istOffset = 5.5 * 60 * 60 * 1000; // IST is UTC+5:30
    const istDate = new Date(now.getTime() + istOffset);
    return istDate.toISOString().split("T")[0];
  };

  const today = getISTDate();
  const [paymentDate, setPaymentDate] = useState(today);

  useEffect(() => {
    if (expense) {
      setPaymentDate(today);
    }
  }, [expense, isOpen, today]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (expense) {
      onSave(expense._id, paymentDate);
    }
  };

  if (!isOpen || !expense) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-[#111827] rounded-2xl shadow-2xl w-full max-w-md p-6 border border-white/[0.06]">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-[#E5E7EB]">
            Mark as Completed
          </h2>
          <button
            onClick={onClose}
            className="text-[#9CA3AF] hover:text-[#E5E7EB] text-2xl transition-colors cursor-pointer"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="bg-[#0B1220]/50 border border-white/[0.06] rounded-lg p-4 mb-2">
            <h3 className="font-semibold text-[#E5E7EB] mb-1">{expense.title}</h3>
            <p className="text-sm text-[#9CA3AF]">{expense.category}</p>
            <p className="text-lg font-bold text-[#22C55E] mt-2">
              ₹{expense.amount.toFixed(2)}
            </p>
          </div>

          <InputBox
            label="Payment Date"
            type="date"
            placeholder=""
            value={paymentDate}
            max={today}
            onChange={(e) => setPaymentDate(e.target.value)}
          />

          <p className="text-xs text-[#6B7280] -mt-2">
            You can select an earlier date if the payment was made before today
          </p>

          <div className="flex gap-3 mt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 px-4 bg-transparent border border-white/10 hover:bg-white/5 text-[#E5E7EB] font-semibold rounded-xl transition-all duration-200 cursor-pointer"
            >
              Cancel
            </button>
            <div className="flex-1">
              <PrimaryButton
                text="Mark Completed"
                type="submit"
                isLoading={isLoading}
                disabled={isLoading}
              />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
