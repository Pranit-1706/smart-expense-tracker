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
  mode?: 'expense' | 'upcoming';
  existingGroups?: string[]; // List of existing groups for dropdown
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
  group?: string;
}

export interface Expense extends ExpenseFormData {
  _id: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
  originalId?: string;
  dueDate?: string;
  status: 'completed' | 'pending';
  group?: string;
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
  existingGroups = [],
}: ExpenseModalProps) => {
  // Get today's date in IST timezone
  const getISTDate = () => {
    const now = new Date();
    const istOffset = 5.5 * 60 * 60 * 1000; // IST is UTC+5:30
    const istDate = new Date(now.getTime() + istOffset);
    return istDate.toISOString().split("T")[0];
  };

  const today = getISTDate();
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
    group: "",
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
        group: expense.group || "",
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
        group: "",
      });
      setAmountInput("");
    }
  }, [expense, isOpen, mode, today, tomorrowStr]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("ExpenseModal - Submitting form data:", formData); // Debug log
    onSave(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-[#111827] rounded-2xl shadow-2xl w-full max-w-md p-6 max-h-[90vh] overflow-y-auto border border-white/[0.06]">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-[#E5E7EB]">
            {expense ? (mode === 'expense' ? "Edit Expense" : "Edit Upcoming Payment") : (mode === 'expense' ? "Add Expense" : "Add Upcoming Payment")}
          </h2>
          <button
            onClick={onClose}
            className="text-[#9CA3AF] hover:text-[#E5E7EB] text-2xl transition-colors cursor-pointer"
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
            <label className="text-sm font-semibold text-[#9CA3AF] ml-1">
              Category
            </label>
            <select
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
              className="w-full px-2 py-2.5 bg-[#0B1220] border border-white/[0.06] rounded-xl text-[#E5E7EB] outline-none transition-all duration-200 focus:border-[#16A085] focus:ring-2 focus:ring-[#16A085]/20 hover:border-white/10 pr-10 cursor-pointer"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-[#9CA3AF] ml-1">
              Group (Optional)
            </label>
            <select
              value={formData.group || "__none__"}
              onChange={(e) => {
                const value = e.target.value;
                console.log("Group dropdown changed to:", value); // Debug log
                if (value === "__none__") {
                  setFormData({ ...formData, group: "" });
                } else {
                  setFormData({ ...formData, group: value });
                }
              }}
              className="w-full px-2 py-2.5 bg-[#0B1220] border border-white/[0.06] rounded-xl text-[#E5E7EB] outline-none transition-all duration-200 focus:border-[#16A085] focus:ring-2 focus:ring-[#16A085]/20 hover:border-white/10 pr-10 cursor-pointer"
            >
              <option value="__none__">No Group</option>
              {existingGroups.map((group) => (
                <option key={group} value={group}>
                  {group}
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
                className="w-4 h-4 text-[#16A085] bg-[#0B1220] border-white/10 rounded focus:ring-[#16A085] focus:ring-offset-[#111827]"
              />
              <label
                htmlFor="isRecurring"
                className="text-sm text-[#9CA3AF] cursor-pointer"
              >
                Recurring Payment
              </label>
            </div>
          )}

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
