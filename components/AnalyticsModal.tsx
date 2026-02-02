"use client";
import { useState } from "react";
import { Expense } from "./ExpenseModal";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface AnalyticsModalProps {
  isOpen: boolean;
  onClose: () => void;
  expenses: Expense[];
}

const COLORS = ['#16A085', '#3B82F6', '#8B5CF6', '#F59E0B', '#EC4899', '#14B8A6', '#10B981', '#F43F5E'];

export const AnalyticsModal = ({ isOpen, onClose, expenses }: AnalyticsModalProps) => {
  const now = new Date();
  const currentMonthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const [selectedMonth, setSelectedMonth] = useState<string>(currentMonthKey);

  if (!isOpen) return null;

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Get completed expenses only
  const completedExpenses = expenses.filter(exp => exp.status === 'completed');

  // Group by month for bar chart (last 6 months)
  const monthlyData: { [key: string]: number } = {};
  
  // Generate last 6 months
  for (let i = 5; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    monthlyData[key] = 0;
  }

  completedExpenses.forEach((exp) => {
    if (!exp.date) return;
    const expDate = new Date(exp.date);
    const key = `${expDate.getFullYear()}-${String(expDate.getMonth() + 1).padStart(2, '0')}`;
    if (monthlyData.hasOwnProperty(key)) {
      monthlyData[key] += exp.amount;
    }
  });

  const barChartData = Object.entries(monthlyData).map(([key, value]) => {
    const [year, month] = key.split('-');
    const date = new Date(parseInt(year), parseInt(month) - 1);
    return {
      month: date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
      fullMonth: date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      amount: value,
      key: key,
    };
  });

  // Category breakdown for selected month
  const selectedMonthExpenses = completedExpenses.filter((exp) => {
    if (!exp.date) return false;
    const expDate = new Date(exp.date);
    const expKey = `${expDate.getFullYear()}-${String(expDate.getMonth() + 1).padStart(2, '0')}`;
    return expKey === selectedMonth;
  });

  const categoryTotals: { [key: string]: number } = {};
  selectedMonthExpenses.forEach((exp) => {
    categoryTotals[exp.category] = (categoryTotals[exp.category] || 0) + exp.amount;
  });

  const pieChartData = Object.entries(categoryTotals)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  const totalSelectedMonth = pieChartData.reduce((sum, item) => sum + item.value, 0);

  const selectedMonthName = barChartData.find(d => d.key === selectedMonth)?.fullMonth || 'Selected Month';

  const handleBarClick = (data: any) => {
    if (data && data.key) {
      setSelectedMonth(data.key);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-[#111827] rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] flex flex-col border border-white/[0.06]">
        <div className="flex justify-between items-center p-6 border-b border-white/[0.06]">
          <div>
            <h2 className="text-2xl font-bold text-[#E5E7EB]">Analytics</h2>
            <p className="text-sm text-[#9CA3AF] mt-1">
              Spending insights and trends
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-[#9CA3AF] hover:text-[#E5E7EB] text-2xl transition-colors cursor-pointer"
          >
            ×
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* Monthly Comparison Bar Chart */}
          <div>
            <h3 className="text-lg font-bold text-[#E5E7EB] mb-2">
              Monthly Spending Trend
            </h3>
            <p className="text-xs text-[#9CA3AF] mb-4">
              Click on any month to view its breakdown
            </p>
            <div className="bg-[#0B1220]/50 border border-white/[0.06] rounded-xl p-4 overflow-x-auto">
              <div style={{ minWidth: '600px', height: '300px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis 
                      dataKey="month" 
                      tick={{ fill: '#9CA3AF', fontSize: 12 }}
                    />
                    <YAxis 
                      tick={{ fill: '#9CA3AF', fontSize: 12 }}
                      tickFormatter={(value) => `₹${value / 1000}k`}
                    />
                    <Tooltip 
                      formatter={(value: number | undefined) => value ? formatAmount(value) : '₹0'}
                      contentStyle={{ 
                        backgroundColor: '#111827', 
                        border: '1px solid rgba(255,255,255,0.06)',
                        borderRadius: '8px',
                        color: '#E5E7EB'
                      }}
                      labelStyle={{ color: '#E5E7EB' }}
                      itemStyle={{ color: '#E5E7EB' }}
                    />
                    <Bar 
                      dataKey="amount" 
                      radius={[8, 8, 0, 0]}
                      onClick={(data) => handleBarClick(data)}
                    >
                      {barChartData.map((entry, index) => (
                        <Cell 
                          key={`cell-${index}`} 
                          fill={entry.key === selectedMonth ? '#138D75' : '#16A085'}
                          style={{ cursor: 'pointer' }}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              {/* Clickable month buttons below chart */}
              <div className="flex justify-around mt-2 px-8">
                {barChartData.map((entry) => (
                  <button
                    key={entry.key}
                    onClick={() => setSelectedMonth(entry.key)}
                    className={`cursor-pointer px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                      entry.key === selectedMonth
                        ? 'bg-[#16A085] text-white'
                        : 'bg-transparent border border-white/10 text-[#9CA3AF] hover:bg-white/5'
                    }`}
                  >
                    {entry.month}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Category Breakdown */}
          {pieChartData.length > 0 ? (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-[#E5E7EB]">
                  Category Breakdown
                </h3>
                <span className="text-sm font-semibold text-[#16A085] bg-[#16A085]/10 border border-[#16A085]/30 px-3 py-1 rounded-full">
                  {selectedMonthName}
                </span>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Pie Chart */}
                <div className="bg-[#0B1220]/50 border border-white/[0.06] rounded-xl p-4">
                  <div style={{ height: '300px' }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pieChartData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => 
                            (percent && percent > 0.05) ? `${name} ${(percent * 100).toFixed(0)}%` : ''
                          }
                          outerRadius={100}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {pieChartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip 
                          formatter={(value: number | undefined) => value ? formatAmount(value) : '₹0'}
                          contentStyle={{ 
                            backgroundColor: '#111827', 
                            border: '1px solid rgba(255,255,255,0.06)',
                            borderRadius: '8px',
                            color: '#E5E7EB'
                          }}
                          labelStyle={{ color: '#E5E7EB' }}
                          itemStyle={{ color: '#E5E7EB' }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Cost Breakdown Table */}
                <div className="bg-[#0B1220]/50 border border-white/[0.06] rounded-xl p-4">
                  <h4 className="text-sm font-semibold text-[#9CA3AF] mb-3">
                    Cost Breakdown
                  </h4>
                  <div className="space-y-2 max-h-[268px] overflow-y-auto">
                    {pieChartData.map((item, index) => {
                      const percentage = (item.value / totalSelectedMonth) * 100;
                      return (
                        <div key={item.name} className="flex items-center gap-3">
                          <div
                            className="w-3 h-3 rounded-full flex-shrink-0"
                            style={{ backgroundColor: COLORS[index % COLORS.length] }}
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-[#E5E7EB] truncate">
                              {item.name}
                            </p>
                            <div className="flex items-center gap-2 mt-1">
                              <div className="flex-1 bg-[#374151] rounded-full h-1.5">
                                <div
                                  className="h-1.5 rounded-full"
                                  style={{
                                    width: `${percentage}%`,
                                    backgroundColor: COLORS[index % COLORS.length],
                                  }}
                                />
                              </div>
                              <span className="text-xs text-[#6B7280] w-12 text-right">
                                {percentage.toFixed(0)}%
                              </span>
                            </div>
                          </div>
                          <p className="text-sm font-semibold text-[#E5E7EB] flex-shrink-0">
                            {formatAmount(item.value)}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-4 pt-4 border-t border-white/[0.06]">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold text-[#E5E7EB]">Total</span>
                      <span className="text-lg font-bold text-[#22C55E]">
                        {formatAmount(totalSelectedMonth)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-[#6B7280] bg-[#0B1220]/50 border border-white/[0.06] rounded-xl">
              <p className="font-medium">No expenses in {selectedMonthName}</p>
              <p className="text-sm mt-1">Click on another month to view its breakdown</p>
            </div>
          )}

          {completedExpenses.length === 0 && (
            <div className="text-center py-12 text-[#6B7280]">
              <p className="font-medium">No expense data yet</p>
              <p className="text-sm mt-1">Start adding expenses to see analytics</p>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-white/[0.06]">
          <button
            onClick={onClose}
            className="w-full py-3 px-4 bg-transparent border border-white/10 hover:bg-white/5 text-[#E5E7EB] font-semibold rounded-xl transition-all duration-200 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
