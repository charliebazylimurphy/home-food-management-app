import React, { useState } from 'react';
import { X, Camera, Package } from 'lucide-react';
import { PantryItem, FoodCategory } from '../../../types';

interface AddItemModalProps {
  onClose: () => void;
  onAdd: (item: PantryItem) => void;
}

export default function AddItemModal({ onClose, onAdd }: AddItemModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    category: 'other' as FoodCategory,
    quantity: 1,
    unit: 'pieces',
    expirationDate: '',
    purchaseDate: new Date().toISOString().split('T')[0],
    purchasePrice: 0,
    brand: '',
    location: 'pantry' as 'pantry' | 'fridge' | 'freezer',
    notes: '',
    barcode: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const categories: FoodCategory[] = [
    'produce', 'dairy', 'meat', 'pantry', 'frozen', 
    'beverages', 'snacks', 'condiments', 'bakery', 'other'
  ];

  const units = [
    'pieces', 'lbs', 'kg', 'oz', 'g', 'cups', 'ml', 'l', 'gal', 'qt', 'pt'
  ];

  const locations = [
    { value: 'pantry', label: 'Pantry' },
    { value: 'fridge', label: 'Refrigerator' },
    { value: 'freezer', label: 'Freezer' },
  ];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Item name is required';
    }

    if (formData.quantity <= 0) {
      newErrors.quantity = 'Quantity must be greater than 0';
    }

    if (formData.purchasePrice < 0) {
      newErrors.purchasePrice = 'Price cannot be negative';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const newItem: PantryItem = {
      id: Date.now().toString(),
      name: formData.name.trim(),
      category: formData.category,
      quantity: formData.quantity,
      unit: formData.unit,
      expirationDate: formData.expirationDate ? new Date(formData.expirationDate) : undefined,
      purchaseDate: new Date(formData.purchaseDate),
      purchasePrice: formData.purchasePrice,
      brand: formData.brand || undefined,
      location: formData.location,
      notes: formData.notes || undefined,
      barcode: formData.barcode || undefined,
      isExpired: false,
      daysUntilExpiry: formData.expirationDate 
        ? Math.ceil((new Date(formData.expirationDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
        : undefined,
    };

    onAdd(newItem);
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Add Pantry Item</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">Basic Information</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Item Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className={`input w-full ${errors.name ? 'border-red-500' : ''}`}
                placeholder="e.g., Organic Bananas"
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => handleInputChange('category', e.target.value)}
                  className="input w-full"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Brand
                </label>
                <input
                  type="text"
                  value={formData.brand}
                  onChange={(e) => handleInputChange('brand', e.target.value)}
                  className="input w-full"
                  placeholder="e.g., Organic Valley"
                />
              </div>
            </div>
          </div>

          {/* Quantity and Location */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">Quantity & Location</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantity *
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.1"
                  value={formData.quantity}
                  onChange={(e) => handleInputChange('quantity', parseFloat(e.target.value) || 0)}
                  className={`input w-full ${errors.quantity ? 'border-red-500' : ''}`}
                />
                {errors.quantity && <p className="text-red-500 text-sm mt-1">{errors.quantity}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Unit
                </label>
                <select
                  value={formData.unit}
                  onChange={(e) => handleInputChange('unit', e.target.value)}
                  className="input w-full"
                >
                  {units.map(unit => (
                    <option key={unit} value={unit}>
                      {unit}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Location
                </label>
                <select
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  className="input w-full"
                >
                  {locations.map(location => (
                    <option key={location.value} value={location.value}>
                      {location.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Dates and Price */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">Dates & Price</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Purchase Date
                </label>
                <input
                  type="date"
                  value={formData.purchaseDate}
                  onChange={(e) => handleInputChange('purchaseDate', e.target.value)}
                  className="input w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Expiration Date
                </label>
                <input
                  type="date"
                  value={formData.expirationDate}
                  onChange={(e) => handleInputChange('expirationDate', e.target.value)}
                  className="input w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Purchase Price *
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.purchasePrice}
                  onChange={(e) => handleInputChange('purchasePrice', parseFloat(e.target.value) || 0)}
                  className={`input w-full ${errors.purchasePrice ? 'border-red-500' : ''}`}
                  placeholder="0.00"
                />
                {errors.purchasePrice && <p className="text-red-500 text-sm mt-1">{errors.purchasePrice}</p>}
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">Additional Information</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Barcode (optional)
              </label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={formData.barcode}
                  onChange={(e) => handleInputChange('barcode', e.target.value)}
                  className="input flex-1"
                  placeholder="Scan or enter barcode"
                />
                <button
                  type="button"
                  className="btn btn-outline flex items-center space-x-2"
                >
                  <Camera className="w-4 h-4" />
                  <span>Scan</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Notes (optional)
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => handleInputChange('notes', e.target.value)}
                className="input w-full h-20 resize-none"
                placeholder="Any additional notes about this item..."
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-outline"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary flex items-center space-x-2"
            >
              <Package className="w-4 h-4" />
              <span>Add Item</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
