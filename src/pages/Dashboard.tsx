import React from 'react';
import { Package, ChefHat, DollarSign, Calendar, ShoppingCart, AlertTriangle, TrendingUp } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { state } = useApp();
  const { pantryItems, recipes, budget, expenses } = state;

  // Calculate dashboard metrics
  const totalItems = pantryItems.length;
  const expiringSoon = pantryItems.filter(item => 
    item.daysUntilExpiry !== undefined && 
    item.daysUntilExpiry <= 3 && 
    item.daysUntilExpiry > 0
  ).length;
  const expiredItems = pantryItems.filter(item => 
    item.daysUntilExpiry !== undefined && 
    item.daysUntilExpiry < 0
  ).length;
  const totalRecipes = recipes.length;
  const monthlySpent = expenses.reduce((sum, expense) => {
    const expenseDate = new Date(expense.date);
    const currentDate = new Date();
    const isThisMonth = expenseDate.getMonth() === currentDate.getMonth() && 
                       expenseDate.getFullYear() === currentDate.getFullYear();
    return isThisMonth ? sum + expense.amount : sum;
  }, 0);
  const budgetRemaining = budget ? budget.totalAmount - budget.spentAmount : 0;

  const quickActions = [
    {
      title: 'Add Pantry Item',
      description: 'Add new items to your pantry',
      icon: Package,
      link: '/pantry',
      color: 'bg-blue-500',
    },
    {
      title: 'Browse Recipes',
      description: 'Find recipes to cook',
      icon: ChefHat,
      link: '/recipes',
      color: 'bg-green-500',
    },
    {
      title: 'Track Budget',
      description: 'Monitor your food spending',
      icon: DollarSign,
      link: '/budget',
      color: 'bg-purple-500',
    },
    {
      title: 'Plan Meals',
      description: 'Create weekly meal plans',
      icon: Calendar,
      link: '/meal-plan',
      color: 'bg-orange-500',
    },
    {
      title: 'Shopping List',
      description: 'Create shopping lists',
      icon: ShoppingCart,
      link: '/shopping-list',
      color: 'bg-pink-500',
    },
  ];

  const stats = [
    {
      title: 'Total Items',
      value: totalItems,
      icon: Package,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      title: 'Expiring Soon',
      value: expiringSoon,
      icon: AlertTriangle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
    {
      title: 'Recipes',
      value: totalRecipes,
      icon: ChefHat,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      title: 'Monthly Spent',
      value: `$${monthlySpent.toFixed(2)}`,
      icon: DollarSign,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back! Here's what's happening with your food management.</p>
      </div>

      {/* Alerts */}
      {(expiringSoon > 0 || expiredItems > 0) && (
        <div className="mb-6">
          {expiringSoon > 0 && (
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-3">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
                <h3 className="font-medium text-orange-800">
                  {expiringSoon} item{expiringSoon !== 1 ? 's' : ''} expiring soon
                </h3>
              </div>
              <p className="text-sm text-orange-700 mt-1">
                Check your pantry to use these items before they expire.
              </p>
            </div>
          )}
          
          {expiredItems > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <h3 className="font-medium text-red-800">
                  {expiredItems} expired item{expiredItems !== 1 ? 's' : ''}
                </h3>
              </div>
              <p className="text-sm text-red-700 mt-1">
                Consider removing these items from your pantry.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="card p-6">
            <div className="flex items-center">
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Budget Overview */}
      {budget && (
        <div className="card p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Budget Overview</h2>
            <Link to="/budget" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              View Details
            </Link>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Monthly Budget</span>
              <span className="font-semibold">${budget.totalAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Spent</span>
              <span className="font-semibold">${budget.spentAmount.toFixed(2)}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${Math.min(100, (budget.spentAmount / budget.totalAmount) * 100)}%` }}
              ></div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Remaining</span>
              <span className={`font-semibold ${budgetRemaining < 0 ? 'text-red-600' : 'text-green-600'}`}>
                ${budgetRemaining.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {quickActions.map((action, index) => (
            <Link
              key={index}
              to={action.link}
              className="card p-6 hover:shadow-md transition-shadow duration-200 group"
            >
              <div className="text-center">
                <div className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-200`}>
                  <action.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-medium text-gray-900 mb-1">{action.title}</h3>
                <p className="text-sm text-gray-600">{action.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
        <div className="space-y-3">
          {pantryItems.slice(0, 5).map((item, index) => (
            <div key={index} className="flex items-center space-x-3 py-2">
              <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
              <span className="text-sm text-gray-600">
                Added <strong>{item.name}</strong> to pantry
              </span>
              <span className="text-xs text-gray-500 ml-auto">
                {new Date(item.purchaseDate).toLocaleDateString()}
              </span>
            </div>
          ))}
          {pantryItems.length === 0 && (
            <p className="text-gray-500 text-center py-4">No recent activity. Start by adding items to your pantry!</p>
          )}
        </div>
      </div>
    </div>
  );
}
