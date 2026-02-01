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
  const today = new Date().toISOString().split("T")[0];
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
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Mark as Completed
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="bg-gray-50 rounded-lg p-4 mb-2">
            <h3 className="font-semibold text-gray-900 mb-1">{expense.title}</h3>
            <p className="text-sm text-gray-600">{expense.category}</p>
            <p className="text-lg font-bold text-orange-600 mt-2">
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

          <p className="text-xs text-gray-500 -mt-2">
            You can select an earlier date if the payment was made before today
          </p>

          <div className="flex gap-3 mt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 px-4 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-xl transition-all duration-200"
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
