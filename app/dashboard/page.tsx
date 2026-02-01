"use client";
import { PrimaryButton } from "@/components/PrimaryButton";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();

  const handleLogout = async() =>{
    try{
        const response =await axios.post("/api/logout", {})
        router.push("/login");
    }catch(err){
        console.error("Logout failed:", err);
        router.push("/login");
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center shadow-sm">
        <h1 className="text-xl font-bold text-gray-800">ExpenseTracker</h1>
        <div className="w-28">
          <PrimaryButton
            text="Logout"
            variant="danger"
            onClick={handleLogout}
          ></PrimaryButton>
        </div>
      </header>

      <main className="flex-1 p-6 grid grid-cols-12 gap-6 max-w-7xl mx-auto w-full">
        <section className="col-span-12 lg:col-span-7 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-gray-900">Expense Manager</h2>
            <div className="w-40">
              <PrimaryButton text="+ Add Expense" onClick={() => {}} />
            </div>
          </div>

          <div className="flex-1 border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center bg-gray-50/50">
            <p className="text-gray-400 font-medium">No expenses found</p>
            <p className="text-gray-300 text-sm">
              Click "Add Expense" to start
            </p>
          </div>
        </section>

        <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">
          <section className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-gray-900">Upcoming</h2>
              <button className="text-orange-600 text-sm cursor-pointer font-semibold hover:text-orange-700">
                View All
              </button>
            </div>
            <div className="flex-1 border border-gray-50 rounded-xl bg-gray-50/30"></div>
          </section>

          <section className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-gray-900">Analytics</h2>
              <button className="text-orange-600 text-sm cursor-pointer font-semibold hover:text-orange-700">
                Details
              </button>
            </div>
            <div className="flex-1 border border-gray-50 rounded-xl bg-gray-50/30"></div>
          </section>
        </div>
      </main>
    </div>
  );
}
