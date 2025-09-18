import React, { useState } from 'react';
import { ShoppingCart, Plus, Check, Trash2, Edit, DollarSign, Package, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ShoppingList, ShoppingListItem, FoodCategory } from '../types';

export default function ShoppingListPage() {
  const { state, dispatch } = useApp();
  const [showAddItem, setShowAddItem] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<FoodCategory | 'all'>('all');
  const [sortBy, setSortBy] = useState<'name' | 'category' | 'added'>('name');

  const { shoppingList, pantryItems } = state;

  // Sample shopping list data - in a real app, this would come from state
  const sampleShoppingList: ShoppingList = {
    id: '1',
    name: 'Weekly Groceries',
    items: [
      {
        id: '1',
        name: 'Organic Bananas',
        quantity: 6,
        unit: 'pieces',
        estimatedPrice: 3.50,
        isPurchased: false,
        category: 'produce',
        notes: 'Get ripe ones'
      },
      {
        id: '2',
        name: 'Whole Milk',
        quantity: 1,
        unit: 'gallon',
        estimatedPrice: 4.20,
        isPurchased: true,
        category: 'dairy'
      },
      {
        id: '3',
        name: 'Chicken Breast',
        quantity: 2,
        unit: 'lbs',
        estimatedPrice: 8.50,
        isPurchased: false,
        category: 'meat'
      },
      {
        id: '4',
        name: 'Brown Rice',
        quantity: 1,
        unit: 'bag',
        estimatedPrice: 2.80,
        isPurchased: false,
        category: 'pantry'
      },
      {
        id: '5',
        name: 'Spinach',
        quantity: 1,
        unit: 'bag',
        estimatedPrice: 2.50,
        isPurchased: false,
        category: 'produce'
      }
    ],
    totalEstimatedCost: 21.50,
    createdAt: new Date(),
    isCompleted: false
  };

  const currentShoppingList = shoppingList || sampleShoppingList;

  // Filter and sort items
  const filteredItems = currentShoppingList.items
    .filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'category':
          return a.category.localeCompare(b.category);
        case 'added':
          return 0; // In a real app, this would sort by creation date
        default:
          return 0;
      }
    });

  const purchasedItems = filteredItems.filter(item => item.isPurchased);
  const remainingItems = filteredItems.filter(item => !item.isPurchased);

  const totalEstimatedCost = currentShoppingList.items.reduce((sum, item) => 
    sum + (item.estimatedPrice || 0), 0
  );

  const purchasedCost = purchasedItems.reduce((sum, item) => 
    sum + (item.estimatedPrice || 0), 0
  );

  const remainingCost = remainingItems.reduce((sum, item) => 
    sum + (item.estimatedPrice || 0), 0
  );

  const categories: (FoodCategory | 'all')[] = [
    'all', 'produce', 'dairy', 'meat', 'pantry', 'frozen', 
    'beverages', 'snacks', 'condiments', 'bakery', 'other'
  ];

  const getCategoryIcon = (category: string) => {
    return <Package className="w-4 h-4" />;
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      produce: 'bg-green-100 text-green-800',
      dairy: 'bg-blue-100 text-blue-800',
      meat: 'bg-red-100 text-red-800',
      pantry: 'bg-yellow-100 text-yellow-800',
      frozen: 'bg-cyan-100 text-cyan-800',
      beverages: 'bg-purple-100 text-purple-800',
      snacks: 'bg-pink-100 text-pink-800',
      condiments: 'bg-orange-100 text-orange-800',
      bakery: 'bg-amber-100 text-amber-800',
      other: 'bg-gray-100 text-gray-800',
    };
    return colors[category as keyof typeof colors] || colors.other;
  };

  const toggleItemPurchased = (itemId: string) => {
    // In a real app, this would dispatch an action to update the shopping list
    console.log('Toggle purchased for item:', itemId);
  };

  const deleteItem = (itemId: string) => {
    // In a real app, this would dispatch an action to delete the item
    console.log('Delete item:', itemId);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Shopping List</h1>
            <p className="text-gray-600">Track your grocery shopping</p>
          </div>
          <div className="flex space-x-2">
            <button className="btn btn-outline flex items-center space-x-2">
              <Package className="w-4 h-4" />
              <span>Generate from Pantry</span>
            </button>
            <button
              onClick={() => setShowAddItem(true)}
              className="btn btn-primary flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Add Item</span>
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Progress</span>
            <span className="text-sm text-gray-500">
              {purchasedItems.length} of {currentShoppingList.items.length} items
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-primary-600 h-2 rounded-full transition-all duration-300"
              style={{ 
                width: `${(purchasedItems.length / currentShoppingList.items.length) * 100}%` 
              }}
            ></div>
          </div>
        </div>

        {/* Cost Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="card p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <DollarSign className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Estimated</p>
                <p className="text-lg font-bold text-gray-900">${totalEstimatedCost.toFixed(2)}</p>
              </div>
            </div>
          </div>

          <div className="card p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Check className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Purchased</p>
                <p className="text-lg font-bold text-gray-900">${purchasedCost.toFixed(2)}</p>
              </div>
            </div>
          </div>

          <div className="card p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <AlertCircle className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Remaining</p>
                <p className="text-lg font-bold text-gray-900">${remainingCost.toFixed(2)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="mb-6 space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <ShoppingCart className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search shopping list..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input pl-10 w-full"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2">
          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value as FoodCategory | 'all')}
            className="input w-auto"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category === 'all' ? 'All Categories' : category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </select>

          {/* Sort Filter */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'name' | 'category' | 'added')}
            className="input w-auto"
          >
            <option value="name">Sort by Name</option>
            <option value="category">Sort by Category</option>
            <option value="added">Sort by Added</option>
          </select>
        </div>
      </div>

      {/* Shopping List Items */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-12">
          <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {currentShoppingList.items.length === 0 ? 'Your shopping list is empty' : 'No items found'}
          </h3>
          <p className="text-gray-500 mb-6">
            {currentShoppingList.items.length === 0 
              ? 'Start by adding items to your shopping list'
              : 'Try adjusting your search or filters'
            }
          </p>
          <button
            onClick={() => setShowAddItem(true)}
            className="btn btn-primary"
          >
            Add Your First Item
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Remaining Items */}
          {remainingItems.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">To Buy</h2>
              <div className="space-y-2">
                {remainingItems.map((item) => (
                  <div key={item.id} className="card p-4">
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={() => toggleItemPurchased(item.id)}
                        className="w-5 h-5 border-2 border-gray-300 rounded hover:border-primary-500 transition-colors"
                      >
                        {item.isPurchased && <Check className="w-3 h-3 text-primary-600" />}
                      </button>

                      <div className={`p-2 rounded-lg ${getCategoryColor(item.category)}`}>
                        {getCategoryIcon(item.category)}
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-gray-900">{item.name}</h3>
                        <p className="text-sm text-gray-500">
                          {item.quantity} {item.unit} • {item.category}
                        </p>
                        {item.notes && (
                          <p className="text-xs text-gray-600 mt-1 italic">{item.notes}</p>
                        )}
                      </div>

                      <div className="text-right">
                        <p className="font-semibold text-gray-900">
                          ${item.estimatedPrice?.toFixed(2) || '0.00'}
                        </p>
                      </div>

                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => console.log('Edit item:', item.id)}
                          className="p-1 hover:bg-gray-100 rounded transition-colors"
                        >
                          <Edit className="w-4 h-4 text-gray-400" />
                        </button>
                        <button
                          onClick={() => deleteItem(item.id)}
                          className="p-1 hover:bg-red-100 rounded transition-colors"
                        >
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Purchased Items */}
          {purchasedItems.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Purchased</h2>
              <div className="space-y-2">
                {purchasedItems.map((item) => (
                  <div key={item.id} className="card p-4 bg-green-50 border-green-200">
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={() => toggleItemPurchased(item.id)}
                        className="w-5 h-5 border-2 border-green-500 bg-green-500 rounded flex items-center justify-center"
                      >
                        <Check className="w-3 h-3 text-white" />
                      </button>

                      <div className={`p-2 rounded-lg ${getCategoryColor(item.category)}`}>
                        {getCategoryIcon(item.category)}
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-gray-900 line-through">{item.name}</h3>
                        <p className="text-sm text-gray-500">
                          {item.quantity} {item.unit} • {item.category}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="font-semibold text-gray-900">
                          ${item.estimatedPrice?.toFixed(2) || '0.00'}
                        </p>
                      </div>

                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => console.log('Edit item:', item.id)}
                          className="p-1 hover:bg-gray-100 rounded transition-colors"
                        >
                          <Edit className="w-4 h-4 text-gray-400" />
                        </button>
                        <button
                          onClick={() => deleteItem(item.id)}
                          className="p-1 hover:bg-red-100 rounded transition-colors"
                        >
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
