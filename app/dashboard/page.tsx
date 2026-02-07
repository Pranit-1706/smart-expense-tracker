"use client";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ExpenseModal, Expense, ExpenseFormData } from "@/components/ExpenseModal";
import { ExpenseList } from "@/components/ExpenseList";
import { UpcomingPayments } from "@/components/UpcomingPayments";
import { UpcomingPaymentsModal } from "@/components/UpcomingPaymentsModal";
import { MarkAsCompletedModal } from "@/components/MarkAsCompletedModal";
import { AnalyticsCard } from "@/components/AnalyticsCard";
import { AnalyticsModal } from "@/components/AnalyticsModal";
import { GroupsSidebar } from "@/components/GroupsSidebar";
import { GroupModal } from "@/components/GroupModal";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function DashboardPage() {
  const router = useRouter();
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'expense' | 'upcoming'>('expense');
  const [isUpcomingModalOpen, setIsUpcomingModalOpen] = useState(false);
  const [isMarkCompletedModalOpen, setIsMarkCompletedModalOpen] = useState(false);
  const [isAnalyticsModalOpen, setIsAnalyticsModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [completingExpense, setCompletingExpense] = useState<Expense | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null);
  const [isGroupModalOpen, setIsGroupModalOpen] = useState(false);
  const [groups, setGroups] = useState<string[]>([]);

  useEffect(() => {
    fetchExpenses();
    fetchGroups();
  }, []);

  const fetchExpenses = async () => {
    try {
      setIsFetching(true);
      const response = await axios.get("/api/expenses");
      setExpenses(response.data.expense);
    } catch (err) {
      console.error("Failed to fetch expenses:", err);
    } finally {
      setIsFetching(false);
    }
  };

  const fetchGroups = async () => {
    try {
      const response = await axios.get("/api/groups");
      setGroups(response.data.groups.map((g: any) => g.name));
    } catch (err) {
      console.error("Failed to fetch groups:", err);
    }
  };

  const handleLogout = async () => {
    try {
      await axios.post("/api/logout", {});
      router.push("/login");
    } catch (err) {
      console.error("Logout failed:", err);
      router.push("/login");
    }
  };

  const handleAddExpense = () => {
    setEditingExpense(null);
    setModalMode('expense');
    setIsModalOpen(true);
  };

  const handleAddUpcomingPayment = () => {
    setEditingExpense(null);
    setModalMode('upcoming');
    setIsModalOpen(true);
  };

  const handleCreateGroup = () => {
    setIsGroupModalOpen(true);
  };

  const handleSaveGroup = async (groupName: string) => {
    try {
      setIsLoading(true);
      await axios.post("/api/groups", { name: groupName });
      await fetchGroups(); // Refresh groups list
      setIsGroupModalOpen(false);
    } catch (err: any) {
      console.error("Failed to create group:", err);
      if (err.response?.data?.error) {
        alert(err.response.data.error);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditExpense = (expense: Expense) => {
    setEditingExpense(expense);
    setModalMode(expense.status === 'completed' ? 'expense' : 'upcoming');
    setIsModalOpen(true);
  };

  const handleSaveExpense = async (formData: ExpenseFormData) => {
    try {
      setIsLoading(true);
      console.log("Saving expense with data:", formData); // Debug log
      if (editingExpense) {
        console.log("Updating expense ID:", editingExpense._id); // Debug log
        const response = await axios.put(`/api/expenses/${editingExpense._id}`, formData);
        console.log("Update response:", response.data); // Debug log
      } else {
        await axios.post("/api/expenses", formData);
      }
      await fetchExpenses();
      await fetchGroups(); // Refresh groups list
      setIsModalOpen(false);
      setEditingExpense(null);
    } catch (err) {
      console.error("Failed to save expense:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteExpense = async (id: string) => {
    try {
      setDeletingId(id);
      await axios.delete(`/api/expenses/${id}`);
      await fetchExpenses();
    } catch (err) {
      console.error("Failed to delete expense:", err);
    } finally {
      setDeletingId(null);
    }
  };

  const handleMarkCompleted = (expense: Expense) => {
    setCompletingExpense(expense);
    setIsMarkCompletedModalOpen(true);
  };

  const handleSaveCompleted = async (expenseId: string, paymentDate: string) => {
    try {
      setIsLoading(true);
      
      // Get the expense details first to check if it's recurring
      const expenseToComplete = expenses.find(exp => exp._id === expenseId);
      
      // Mark current payment as completed
      await axios.put(`/api/expenses/${expenseId}`, {
        status: 'completed',
        date: paymentDate,
      });

      // If it's a recurring payment, create next month's payment
      if (expenseToComplete?.isRecurring && expenseToComplete.dueDate) {
        const nextMonthDate = new Date(expenseToComplete.dueDate);
        nextMonthDate.setMonth(nextMonthDate.getMonth() + 1);
        
        await axios.post("/api/expenses", {
          title: expenseToComplete.title,
          amount: expenseToComplete.amount,
          category: expenseToComplete.category,
          dueDate: nextMonthDate.toISOString().split('T')[0],
          status: 'pending',
          isRecurring: true,
          isPaid: false,
          group: expenseToComplete.group, // Preserve group
        });
      }

      await fetchExpenses();
      setIsMarkCompletedModalOpen(false);
      setCompletingExpense(null);
    } catch (err: any) {
      console.error("Failed to mark as completed:", err);
      if (err.response?.status === 401) {
        alert("Session expired. Please log in again.");
        router.push("/login");
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Get existing groups for dropdown (combine created groups + groups from expenses)
  const expenseGroups = Array.from(
    new Set(expenses.map(exp => exp.group).filter(Boolean))
  ) as string[];
  const existingGroups = Array.from(new Set([...groups, ...expenseGroups])).sort();

  // Filter expenses by selected group
  const filteredExpenses = selectedGroup === null 
    ? expenses 
    : selectedGroup === "Ungrouped"
    ? expenses.filter(exp => !exp.group)
    : expenses.filter(exp => exp.group === selectedGroup);

  return (
    <div className="min-h-screen bg-[#0B1220] flex flex-col">
      <header className="bg-[#111827] border-b border-white/[0.06] px-8 py-4 flex justify-between items-center shadow-lg">
        <h1 className="text-xl font-bold text-[#E5E7EB]">ExpenseTracker</h1>
        <div className="w-28">
          <PrimaryButton
            text="Logout"
            variant="danger"
            onClick={handleLogout}
          />
        </div>
      </header>

      <div className="flex-1 flex">
        {/* Groups Sidebar */}
        <GroupsSidebar
          expenses={expenses}
          selectedGroup={selectedGroup}
          onSelectGroup={setSelectedGroup}
          onCreateGroup={handleCreateGroup}
          allGroups={existingGroups}
        />

        {/* Main Content */}
        <main className="flex-1 p-6 grid grid-cols-12 gap-6 max-w-7xl mx-auto w-full overflow-y-auto">
        <section className="col-span-12 lg:col-span-7 bg-[#111827] rounded-2xl shadow-xl border border-white/[0.06] p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-[#E5E7EB]">Expense Manager</h2>
            <div className="w-40">
              <PrimaryButton text="+ Add Expense" onClick={handleAddExpense} />
            </div>
          </div>

          {isFetching ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="w-8 h-8 border-4 border-[#16A085]/20 border-t-[#16A085] rounded-full animate-spin"></div>
            </div>
          ) : (
            <ExpenseList
              expenses={filteredExpenses}
              onEdit={handleEditExpense}
              onDelete={handleDeleteExpense}
              isDeleting={deletingId}
            />
          )}
        </section>

        <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">
          <section className="bg-[#111827] rounded-2xl shadow-xl border border-white/[0.06] p-6 flex flex-col min-h-[400px] max-h-[600px]">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-[#E5E7EB]">Upcoming Payments</h2>
              <div className="w-48">
                <PrimaryButton text="+ Add Payment" onClick={handleAddUpcomingPayment} />
              </div>
            </div>
            {isFetching ? (
              <div className="flex-1 flex items-center justify-center">
                <div className="w-6 h-6 border-4 border-[#16A085]/20 border-t-[#16A085] rounded-full animate-spin"></div>
              </div>
            ) : (
              <UpcomingPayments
                expenses={filteredExpenses}
                onEdit={handleEditExpense}
                onDelete={handleDeleteExpense}
                onMarkCompleted={handleMarkCompleted}
                onViewAll={() => setIsUpcomingModalOpen(true)}
              />
            )}
          </section>

          <section className="flex-1 bg-[#111827] rounded-2xl shadow-xl border border-white/[0.06] p-6 flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-[#E5E7EB]">Analytics</h2>
            </div>
            {isFetching ? (
              <div className="flex-1 flex items-center justify-center">
                <div className="w-6 h-6 border-4 border-[#16A085]/20 border-t-[#16A085] rounded-full animate-spin"></div>
              </div>
            ) : (
              <AnalyticsCard 
                expenses={filteredExpenses} 
                onViewDetails={() => setIsAnalyticsModalOpen(true)}
              />
            )}
          </section>
        </div>
      </main>
      </div>

      <GroupModal
        isOpen={isGroupModalOpen}
        onClose={() => setIsGroupModalOpen(false)}
        onSave={handleSaveGroup}
        existingGroups={existingGroups}
        isLoading={isLoading}
      />

      <ExpenseModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingExpense(null);
        }}
        onSave={handleSaveExpense}
        expense={editingExpense}
        isLoading={isLoading}
        mode={modalMode}
        existingGroups={existingGroups}
      />

      <MarkAsCompletedModal
        isOpen={isMarkCompletedModalOpen}
        onClose={() => {
          setIsMarkCompletedModalOpen(false);
          setCompletingExpense(null);
        }}
        onSave={handleSaveCompleted}
        expense={completingExpense}
        isLoading={isLoading}
      />

      <UpcomingPaymentsModal
        isOpen={isUpcomingModalOpen}
        onClose={() => setIsUpcomingModalOpen(false)}
        expenses={filteredExpenses}
        onEdit={handleEditExpense}
        onDelete={handleDeleteExpense}
        onMarkCompleted={handleMarkCompleted}
      />
      <AnalyticsModal
        isOpen={isAnalyticsModalOpen}
        onClose={() => setIsAnalyticsModalOpen(false)}
        expenses={filteredExpenses}
      />
    </div>
  );
}
