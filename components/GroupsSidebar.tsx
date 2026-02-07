"use client";
import { Expense } from "./ExpenseModal";

interface GroupsSidebarProps {
  expenses: Expense[];
  selectedGroup: string | null;
  onSelectGroup: (group: string | null) => void;
  onCreateGroup: () => void;
  allGroups: string[]; // All created groups
}

export const GroupsSidebar = ({
  expenses,
  selectedGroup,
  onSelectGroup,
  onCreateGroup,
  allGroups,
}: GroupsSidebarProps) => {
  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Get all unique groups and calculate totals (only for completed expenses)
  const groupData = expenses
    .filter(expense => expense.status === 'completed') // Only count completed expenses
    .reduce((acc, expense) => {
      const groupName = expense.group || "Ungrouped";
      if (!acc[groupName]) {
        acc[groupName] = { total: 0, count: 0 };
      }
      acc[groupName].total += expense.amount;
      acc[groupName].count += 1;
      return acc;
    }, {} as Record<string, { total: number; count: number }>);

  // Count all transactions (including pending) for display
  const allTransactionCounts = expenses.reduce((acc, expense) => {
    const groupName = expense.group || "Ungrouped";
    if (!acc[groupName]) {
      acc[groupName] = 0;
    }
    acc[groupName] += 1;
    return acc;
  }, {} as Record<string, number>);

  // Add all created groups (even if they have no expenses yet)
  allGroups.forEach(groupName => {
    if (!groupData[groupName]) {
      groupData[groupName] = { total: 0, count: 0 };
    }
  });

  // Sort groups: Ungrouped first, then alphabetically
  const sortedGroups = Object.keys(groupData).sort((a, b) => {
    if (a === "Ungrouped") return -1;
    if (b === "Ungrouped") return 1;
    return a.localeCompare(b);
  });

  // Calculate total for "All" (only completed expenses)
  const allTotal = expenses
    .filter(expense => expense.status === 'completed')
    .reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div className="w-64 bg-[#111827] border-r border-white/[0.06] flex flex-col h-full">
      <div className="p-6 border-b border-white/[0.06]">
        <h2 className="text-lg font-bold text-[#E5E7EB]">Groups</h2>
        <p className="text-xs text-[#9CA3AF] mt-1">Filter by expense group</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {/* All Groups */}
        <button
          onClick={() => onSelectGroup(null)}
          className={`w-full text-left px-4 py-3 rounded-lg mb-2 transition-all cursor-pointer ${
            selectedGroup === null
              ? "bg-[#16A085] text-white"
              : "bg-[#0B1220]/50 hover:bg-[#0B1220] text-[#E5E7EB]"
          }`}
        >
          <div className="flex justify-between items-center">
            <span className="font-semibold">All</span>
            <span className="text-sm">{formatAmount(allTotal)}</span>
          </div>
          <div className="text-xs mt-1 opacity-80">
            {expenses.length} transactions
          </div>
        </button>

        {/* Individual Groups */}
        {sortedGroups.map((groupName) => {
          const data = groupData[groupName];
          const totalCount = allTransactionCounts[groupName] || 0;
          const isSelected = selectedGroup === groupName;

          return (
            <button
              key={groupName}
              onClick={() => onSelectGroup(groupName)}
              className={`w-full text-left px-4 py-3 rounded-lg mb-2 transition-all cursor-pointer ${
                isSelected
                  ? "bg-[#16A085] text-white"
                  : "bg-[#0B1220]/50 hover:bg-[#0B1220] text-[#E5E7EB]"
              }`}
            >
              <div className="flex justify-between items-center">
                <span className="font-semibold truncate">{groupName}</span>
                <span className="text-sm">{formatAmount(data.total)}</span>
              </div>
              <div className="text-xs mt-1 opacity-80">
                {totalCount} transaction{totalCount !== 1 ? "s" : ""}
              </div>
            </button>
          );
        })}
      </div>

      {/* Create New Group Button */}
      <div className="p-4 border-t border-white/[0.06]">
        <button
          onClick={onCreateGroup}
          className="w-full px-4 py-3 bg-[#16A085] hover:bg-[#138D75] text-white font-semibold rounded-lg transition-all cursor-pointer flex items-center justify-center gap-2"
        >
          <span className="text-lg">+</span>
          <span>New Group</span>
        </button>
      </div>
    </div>
  );
};
