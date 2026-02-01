"use client";
import { useState, useEffect } from "react";
import { InputBox } from "./InputBox";
import { PrimaryButton } from "./PrimaryButton";

interface ExpenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (expense: ExpenseFormData) => void;
  expense?: Expense | null;
  isLoading?: boolean;
  mode?: 'expense' | 'upcoming'; // New prop to determine form type
}

export interface ExpenseFormData {
  title: string;
  amount: number;
  category: string;
  date: string;
  dueDate?: string;
  status: 'completed' | 'pending';
  isRecurring: boolean;
  isPaid: boolean;
}

export interface Expense extends ExpenseFormData {
  _id: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
  originalId?: string;
  dueDate?: string;
  status: 'completed' | 'pending';
}

const CATEGORIES = [
  "Food & Dining",
  "Transportation",
  "Shopping",
  "Entertainment",
  "Bills & Utilities",
  "Healthcare",
  "Education",
  "Travel",
  "Other",
];

export const ExpenseModal = ({
  isOpen,
  onClose,
  onSave,
  expense,
  isLoading = false,
  mode = 'expense',
}: ExpenseModalProps) => {
  const today = new Date().toISOString().split("T")[0];
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split("T")[0];
  
  const [formData, setFormData] = useState<ExpenseFormData>({
    title: "",
    amount: 0,
    category: CATEGORIES[0],
    date: mode === 'expense' ? today : "",
    dueDate: mode === 'upcoming' ? tomorrowStr : "",
    status: mode === 'expense' ? 'completed' : 'pending',
    isRecurring: false,
    isPaid: true,
  });
  const [amountInput, setAmountInput] = useState("");

  useEffect(() => {
    if (expense) {
      setFormData({
        title: expense.title,
        amount: expense.amount,
        category: expense.category,
        date: expense.date ? new Date(expense.date).toISOString().split("T")[0] : today,
        dueDate: expense.dueDate ? new Date(expense.dueDate).toISOString().split("T")[0] : "",
        status: expense.status || 'completed',
        isRecurring: expense.isRecurring,
        isPaid: expense.isPaid,
      });
      setAmountInput(expense.amount.toString());
    } else {
      setFormData({
        title: "",
        amount: 0,
        category: CATEGORIES[0],
        date: mode === 'expense' ? today : "",
        dueDate: mode === 'upcoming' ? tomorrowStr : "",
        status: mode === 'expense' ? 'completed' : 'pending',
        isRecurring: false,
        isPaid: true,
      });
      setAmountInput("");
    }
  }, [expense, isOpen, mode, today, tomorrowStr]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            {expense ? (mode === 'expense' ? "Edit Expense" : "Edit Upcoming Payment") : (mode === 'expense' ? "Add Expense" : "Add Upcoming Payment")}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <InputBox
            label="Title"
            placeholder="e.g., Grocery Shopping"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
          />

          <InputBox
            label="Amount"
            type="number"
            placeholder="0.00"
            value={amountInput}
            onChange={(e) => {
              const value = e.target.value;
              setAmountInput(value);
              setFormData({ ...formData, amount: Number(value) || 0 });
            }}
          />

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-gray-700 ml-1">
              Category
            </label>
            <select
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
              className="w-full px-2 py-2.5 bg-white border border-gray-300 rounded-xl text-gray-900 outline-none transition-all duration-200 focus:border-orange-500 focus:ring-4 focus:ring-orange-100 hover:border-gray-400 pr-10"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {mode === 'expense' ? (
            <InputBox
              label="Payment Date"
              type="date"
              placeholder=""
              value={formData.date}
              max={today}
              onChange={(e) =>
                setFormData({ ...formData, date: e.target.value, status: 'completed' })
              }
            />
          ) : (
            <InputBox
              label="Due Date"
              type="date"
              placeholder=""
              value={formData.dueDate || ""}
              min={tomorrowStr}
              onChange={(e) =>
                setFormData({ ...formData, dueDate: e.target.value, status: 'pending' })
              }
            />
          )}

          {mode === 'upcoming' && (
            <div className="flex items-center gap-2 ml-1">
              <input
                type="checkbox"
                id="isRecurring"
                checked={formData.isRecurring}
                onChange={(e) =>
                  setFormData({ ...formData, isRecurring: e.target.checked })
                }
                className="w-4 h-4 text-orange-500 border-gray-300 rounded focus:ring-orange-500"
              />
              <label
                htmlFor="isRecurring"
                className="text-sm font-medium text-gray-700"
              >
                Recurring Payment
              </label>
            </div>
          )}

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
                text={expense ? "Update" : "Add"}
                type="submit"
                isLoading={isLoading}
                disabled={isLoading || !formData.title || formData.amount <= 0}
              />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
