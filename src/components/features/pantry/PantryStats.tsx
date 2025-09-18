import React from 'react';
import { Package, AlertTriangle, CheckCircle, TrendingUp } from 'lucide-react';
import { PantryItem } from '../../../types';

interface PantryStatsProps {
  items: PantryItem[];
  expiringSoon: PantryItem[];
}

export default function PantryStats({ items, expiringSoon }: PantryStatsProps) {
  // Calculate statistics
  const totalItems = items.length;
  const expiredItems = items.filter(item => 
    item.daysUntilExpiry !== undefined && item.daysUntilExpiry < 0
  ).length;
  const freshItems = items.filter(item => 
    item.daysUntilExpiry === undefined || item.daysUntilExpiry > 7
  ).length;
  const totalValue = items.reduce((sum, item) => sum + item.purchasePrice, 0);

  // Calculate items by category
  const itemsByCategory = items.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const topCategory = Object.entries(itemsByCategory)
    .sort(([,a], [,b]) => b - a)[0];

  const stats = [
    {
      title: 'Total Items',
      value: totalItems,
      icon: Package,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      change: '+2 this week',
      changeType: 'positive' as const,
    },
    {
      title: 'Expiring Soon',
      value: expiringSoon.length,
      icon: AlertTriangle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
      change: expiringSoon.length > 0 ? 'Needs attention' : 'All good',
      changeType: expiringSoon.length > 0 ? 'negative' as const : 'positive' as const,
    },
    {
      title: 'Fresh Items',
      value: freshItems,
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      change: `${Math.round((freshItems / totalItems) * 100)}% of total`,
      changeType: 'neutral' as const,
    },
    {
      title: 'Total Value',
      value: `$${totalValue.toFixed(2)}`,
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      change: 'Inventory value',
      changeType: 'neutral' as const,
    },
  ];

  const getChangeColor = (type: 'positive' | 'negative' | 'neutral') => {
    switch (type) {
      case 'positive':
        return 'text-green-600';
      case 'negative':
        return 'text-red-600';
      case 'neutral':
        return 'text-gray-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div key={index} className="card p-6">
            <div className="flex items-center">
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                <Icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div className="ml-4 flex-1">
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className={`text-xs mt-1 ${getChangeColor(stat.changeType)}`}>
                  {stat.change}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}