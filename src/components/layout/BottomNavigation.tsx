import React from 'react';
import { Home, Package, ChefHat, DollarSign, Calendar, ShoppingCart } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface BottomNavigationProps {
  activeTab: 'pantry' | 'recipes' | 'budget';
  onTabChange: (tab: 'pantry' | 'recipes' | 'budget') => void;
}

export default function BottomNavigation({ activeTab, onTabChange }: BottomNavigationProps) {
  const location = useLocation();

  const navigation = [
    {
      name: 'Dashboard',
      href: '/dashboard',
      icon: Home,
      key: 'dashboard' as const,
    },
    {
      name: 'Pantry',
      href: '/pantry',
      icon: Package,
      key: 'pantry' as const,
    },
    {
      name: 'Recipes',
      href: '/recipes',
      icon: ChefHat,
      key: 'recipes' as const,
    },
    {
      name: 'Budget',
      href: '/budget',
      icon: DollarSign,
      key: 'budget' as const,
    },
    {
      name: 'Meal Plan',
      href: '/meal-plan',
      icon: Calendar,
      key: 'meal-plan' as const,
    },
    {
      name: 'Shopping',
      href: '/shopping-list',
      icon: ShoppingCart,
      key: 'shopping' as const,
    },
  ];

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const handleTabClick = (key: string, href: string) => {
    // Update the active tab if it's one of the main tabs
    if (key === 'pantry' || key === 'recipes' || key === 'budget') {
      onTabChange(key);
    }
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-6 gap-1">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            
            return (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => handleTabClick(item.key, item.href)}
                className={`flex flex-col items-center justify-center py-2 px-1 text-xs font-medium transition-colors ${
                  active
                    ? 'text-primary-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Icon className={`w-5 h-5 mb-1 ${active ? 'text-primary-600' : 'text-gray-500'}`} />
                <span className="truncate">{item.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}