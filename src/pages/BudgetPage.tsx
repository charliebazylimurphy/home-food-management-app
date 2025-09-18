import React, { useState } from 'react';
import { DollarSign, TrendingUp, TrendingDown, Calendar, Plus, Receipt, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Budget, Expense } from '../types';

export default function BudgetPage() {
  const { state, dispatch } = useApp();
  const [showAddExpense, setShowAddExpense] = useState(false);
  const [showCreateBudget, setShowCreateBudget] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month'>('month');

  const { budget, expenses } = state;

  // Calculate budget metrics
  const currentPeriodExpenses = expenses.filter(expense => {
    const expenseDate = new Date(expense.date);
    const currentDate = new Date();
    
    if (selectedPeriod === 'month') {
      return expenseDate.getMonth() === currentDate.getMonth() && 
             expenseDate.getFullYear() === currentDate.getFullYear();
    } else {
      // Week calculation (simplified)
      const weekStart = new Date(currentDate);
      weekStart.setDate(currentDate.getDate() - currentDate.getDay());
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekStart.getDate() + 6);
      
      return expenseDate >= weekStart && expenseDate <= weekEnd;
    }
  });

  const totalSpent = currentPeriodExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  const budgetAmount = budget ? budget.totalAmount : 0;
  const remaining = budgetAmount - totalSpent;
  const spentPercentage = budgetAmount > 0 ? (totalSpent / budgetAmount) * 100 : 0;

  // Calculate spending by category
  const spendingByCategory = currentPeriodExpenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {} as Record<string, number>);

  // Recent expenses
  const recentExpenses = expenses
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 10);

  const getBudgetStatus = () => {
    if (spentPercentage >= 100) return { status: 'over', color: 'text-red-600', bgColor: 'bg-red-50' };
    if (spentPercentage >= 80) return { status: 'warning', color: 'text-orange-600', bgColor: 'bg-orange-50' };
    return { status: 'good', color: 'text-green-600', bgColor: 'bg-green-50' };
  };

  const budgetStatus = getBudgetStatus();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Budget & Expenses</h1>
            <p className="text-gray-600">Track your food spending and manage your budget</p>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => setShowAddExpense(true)}
              className="btn btn-outline flex items-center space-x-2"
            >
              <Receipt className="w-4 h-4" />
              <span>Add Expense</span>
            </button>
            <button
              onClick={() => setShowCreateBudget(true)}
              className="btn btn-primary flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>{budget ? 'Edit Budget' : 'Create Budget'}</span>
            </button>
          </div>
        </div>

        {/* Period Selector */}
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-fit">
          <button
            onClick={() => setSelectedPeriod('week')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              selectedPeriod === 'week' 
                ? 'bg-white text-gray-900 shadow-sm' 
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            This Week
          </button>
          <button
            onClick={() => setSelectedPeriod('month')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              selectedPeriod === 'month' 
                ? 'bg-white text-gray-900 shadow-sm' 
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            This Month
          </button>
        </div>
      </div>

      {/* Budget Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Budget Status Card */}
        <div className="lg:col-span-2 card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Budget Overview</h2>
            <div className={`px-3 py-1 rounded-full text-sm font-medium ${budgetStatus.bgColor} ${budgetStatus.color}`}>
              {budgetStatus.status === 'over' ? 'Over Budget' : 
               budgetStatus.status === 'warning' ? 'Near Limit' : 'On Track'}
            </div>
          </div>

          {budget ? (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Budget</span>
                <span className="font-semibold">${budgetAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Spent</span>
                <span className="font-semibold">${totalSpent.toFixed(2)}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className={`h-3 rounded-full transition-all duration-300 ${
                    spentPercentage >= 100 ? 'bg-red-500' : 
                    spentPercentage >= 80 ? 'bg-orange-500' : 'bg-primary-600'
                  }`}
                  style={{ width: `${Math.min(100, spentPercentage)}%` }}
                ></div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Remaining</span>
                <span className={`font-semibold ${remaining < 0 ? 'text-red-600' : 'text-green-600'}`}>
                  ${remaining.toFixed(2)}
                </span>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <DollarSign className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Budget Set</h3>
              <p className="text-gray-500 mb-4">Create a budget to start tracking your food spending</p>
              <button
                onClick={() => setShowCreateBudget(true)}
                className="btn btn-primary"
              >
                Create Budget
              </button>
            </div>
          )}
        </div>

        {/* Quick Stats */}
        <div className="space-y-4">
          <div className="card p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <DollarSign className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Spent</p>
                <p className="text-xl font-bold text-gray-900">${totalSpent.toFixed(2)}</p>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Transactions</p>
                <p className="text-xl font-bold text-gray-900">{currentPeriodExpenses.length}</p>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Calendar className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Avg. Daily</p>
                <p className="text-xl font-bold text-gray-900">
                  ${(totalSpent / (selectedPeriod === 'month' ? 30 : 7)).toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Spending by Category */}
      {Object.keys(spendingByCategory).length > 0 && (
        <div className="card p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Spending by Category</h2>
          <div className="space-y-3">
            {Object.entries(spendingByCategory)
              .sort(([,a], [,b]) => b - a)
              .map(([category, amount]) => (
                <div key={category} className="flex items-center justify-between">
                  <span className="text-gray-600 capitalize">{category}</span>
                  <div className="flex items-center space-x-3">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-primary-600 h-2 rounded-full"
                        style={{ width: `${(amount / totalSpent) * 100}%` }}
                      ></div>
                    </div>
                    <span className="font-semibold text-gray-900 w-20 text-right">
                      ${amount.toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* Recent Expenses */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Recent Expenses</h2>
          <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
            View All
          </button>
        </div>

        {recentExpenses.length === 0 ? (
          <div className="text-center py-8">
            <Receipt className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Expenses Yet</h3>
            <p className="text-gray-500 mb-4">Start tracking your food expenses</p>
            <button
              onClick={() => setShowAddExpense(true)}
              className="btn btn-primary"
            >
              Add First Expense
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {recentExpenses.map((expense) => (
              <div key={expense.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                    <Receipt className="w-5 h-5 text-gray-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{expense.description}</p>
                    <p className="text-sm text-gray-500">{expense.store} • {expense.category}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">${expense.amount.toFixed(2)}</p>
                  <p className="text-sm text-gray-500">
                    {new Date(expense.date).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Budget Alerts */}
      {budget && spentPercentage >= 80 && (
        <div className="mt-6 bg-orange-50 border border-orange-200 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <AlertCircle className="w-5 h-5 text-orange-600" />
            <h3 className="font-medium text-orange-800">
              {spentPercentage >= 100 ? 'Over Budget' : 'Approaching Budget Limit'}
            </h3>
          </div>
          <p className="text-sm text-orange-700 mt-1">
            {spentPercentage >= 100 
              ? `You've exceeded your budget by $${Math.abs(remaining).toFixed(2)}`
              : `You've used ${spentPercentage.toFixed(0)}% of your budget`
            }
          </p>
        </div>
      )}
    </div>
  );
}
