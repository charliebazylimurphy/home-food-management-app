import React, { useState } from 'react';
import { Plus, Search, Filter, Camera, FileText, AlertTriangle, Package } from 'lucide-react';
import { useApp } from '../context/AppContext';
import PantryItemCard from '../components/features/pantry/PantryItemCard';
import AddItemModal from '../components/features/pantry/AddItemModal';
import ReceiptScannerModal from '../components/features/pantry/ReceiptScannerModal';
import PantryStats from '../components/features/pantry/PantryStats';
import { PantryItem, FoodCategory } from '../types';

export default function PantryPage() {
  const { state, dispatch } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<FoodCategory | 'all'>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [sortBy, setSortBy] = useState<'name' | 'expiry' | 'category'>('name');

  const { pantryItems } = state;

  // Filter and sort items
  const filteredItems = pantryItems
    .filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'expiry':
          if (!a.expirationDate && !b.expirationDate) return 0;
          if (!a.expirationDate) return 1;
          if (!b.expirationDate) return -1;
          return a.expirationDate.getTime() - b.expirationDate.getTime();
        case 'category':
          return a.category.localeCompare(b.category);
        default:
          return 0;
      }
    });

  // Get expiring soon items (within 3 days)
  const expiringSoon = pantryItems.filter(item => 
    item.expirationDate && 
    item.daysUntilExpiry !== undefined && 
    item.daysUntilExpiry <= 3 && 
    item.daysUntilExpiry > 0
  );

  const categories: (FoodCategory | 'all')[] = [
    'all', 'produce', 'dairy', 'meat', 'pantry', 'frozen', 
    'beverages', 'snacks', 'condiments', 'bakery', 'other'
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Smart Pantry</h1>
            <p className="text-gray-600">Track your inventory, reduce waste</p>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => setShowReceiptModal(true)}
              className="btn btn-outline flex items-center space-x-2"
            >
              <Camera className="w-4 h-4" />
              <span>Scan Receipt</span>
            </button>
            <button
              onClick={() => setShowAddModal(true)}
              className="btn btn-primary flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Add Item</span>
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <PantryStats items={pantryItems} expiringSoon={expiringSoon} />
      </div>

      {/* Expiring Soon Alert */}
      {expiringSoon.length > 0 && (
        <div className="mb-6 bg-warning-50 border border-warning-200 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-warning-600" />
            <h3 className="font-medium text-warning-800">
              {expiringSoon.length} item{expiringSoon.length !== 1 ? 's' : ''} expiring soon
            </h3>
          </div>
          <p className="text-sm text-warning-700 mt-1">
            Use these items in your next meal to reduce waste
          </p>
        </div>
      )}

      {/* Search and Filters */}
      <div className="mb-6 space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search your pantry..."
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
            onChange={(e) => setSortBy(e.target.value as 'name' | 'expiry' | 'category')}
            className="input w-auto"
          >
            <option value="name">Sort by Name</option>
            <option value="expiry">Sort by Expiry</option>
            <option value="category">Sort by Category</option>
          </select>
        </div>
      </div>

      {/* Pantry Items Grid */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-12">
          <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {pantryItems.length === 0 ? 'Your pantry is empty' : 'No items found'}
          </h3>
          <p className="text-gray-500 mb-6">
            {pantryItems.length === 0 
              ? 'Start by adding items to your pantry or scanning a receipt'
              : 'Try adjusting your search or filters'
            }
          </p>
          <button
            onClick={() => setShowAddModal(true)}
            className="btn btn-primary"
          >
            Add Your First Item
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredItems.map((item) => (
            <PantryItemCard
              key={item.id}
              item={item}
              onEdit={(item) => {
                // TODO: Implement edit functionality
                console.log('Edit item:', item);
              }}
              onDelete={(id) => {
                dispatch({ type: 'DELETE_PANTRY_ITEM', payload: id });
              }}
              onUse={(id, quantity) => {
                // TODO: Implement use functionality
                console.log('Use item:', id, quantity);
              }}
            />
          ))}
        </div>
      )}

      {/* Modals */}
      {showAddModal && (
        <AddItemModal
          onClose={() => setShowAddModal(false)}
          onAdd={(item) => {
            dispatch({ type: 'ADD_PANTRY_ITEM', payload: item });
            setShowAddModal(false);
          }}
        />
      )}

      {showReceiptModal && (
        <ReceiptScannerModal
          onClose={() => setShowReceiptModal(false)}
          onItemsAdded={(items) => {
            items.forEach(item => {
              dispatch({ type: 'ADD_PANTRY_ITEM', payload: item });
            });
            setShowReceiptModal(false);
          }}
        />
      )}
    </div>
  );
}
