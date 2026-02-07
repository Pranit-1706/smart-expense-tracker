"use client";
import { useState, useEffect } from "react";
import { InputBox } from "./InputBox";
import { PrimaryButton } from "./PrimaryButton";

interface GroupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (groupName: string) => void;
  existingGroups: string[];
  isLoading?: boolean;
}

export const GroupModal = ({
  isOpen,
  onClose,
  onSave,
  existingGroups,
  isLoading = false,
}: GroupModalProps) => {
  const [groupName, setGroupName] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen) {
      setGroupName("");
      setError("");
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!groupName.trim()) {
      setError("Group name is required");
      return;
    }

    if (existingGroups.includes(groupName.trim())) {
      setError("Group already exists");
      return;
    }

    onSave(groupName.trim());
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-[#111827] rounded-2xl shadow-2xl w-full max-w-md p-6 border border-white/[0.06]">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-[#E5E7EB]">Create New Group</h2>
          <button
            onClick={onClose}
            className="text-[#9CA3AF] hover:text-[#E5E7EB] text-2xl transition-colors cursor-pointer"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <InputBox
            label="Group Name"
            placeholder="e.g., Goa Trip 2026, Office Expenses"
            value={groupName}
            onChange={(e) => {
              setGroupName(e.target.value);
              setError("");
            }}
          />

          {error && (
            <p className="text-sm text-[#FCA5A5] -mt-2">{error}</p>
          )}

          <p className="text-xs text-[#6B7280]">
            Create a group to organize related expenses together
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
                text="Create Group"
                type="submit"
                isLoading={isLoading}
                disabled={isLoading || !groupName.trim()}
              />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
