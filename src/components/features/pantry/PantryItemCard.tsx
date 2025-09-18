import React, { useState } from 'react';
import { MoreVertical, Edit, Trash2, Minus, Plus, Calendar, DollarSign, Package } from 'lucide-react';
import { PantryItemCardProps } from '../../../types';
import { format } from 'date-fns';

export default function PantryItemCard({ item, onEdit, onDelete, onUse }: PantryItemCardProps) {
  const [showMenu, setShowMenu] = useState(false);
  const [useQuantity, setUseQuantity] = useState(1);

  const getExpiryStatus = () => {
    if (!item.expirationDate) return { status: 'no-date', color: 'text-gray-500' };
    
    const daysUntilExpiry = item.daysUntilExpiry || 0;
    
    if (daysUntilExpiry < 0) {
      return { status: 'expired', color: 'text-red-600' };
    } else if (daysUntilExpiry <= 3) {
      return { status: 'expiring-soon', color: 'text-orange-600' };
    } else if (daysUntilExpiry <= 7) {
      return { status: 'expiring-week', color: 'text-yellow-600' };
    } else {
      return { status: 'fresh', color: 'text-green-600' };
    }
  };

  const getExpiryBadge = () => {
    const { status, color } = getExpiryStatus();
    
    if (status === 'no-date') {
      return <span className="text-xs text-gray-500">No expiry date</span>;
    }
    
    const daysUntilExpiry = item.daysUntilExpiry || 0;
    
    if (status === 'expired') {
      return <span className="text-xs text-red-600 font-medium">Expired {Math.abs(daysUntilExpiry)} days ago</span>;
    } else if (status === 'expiring-soon') {
      return <span className="text-xs text-orange-600 font-medium">Expires in {daysUntilExpiry} days</span>;
    } else if (status === 'expiring-week') {
      return <span className="text-xs text-yellow-600">Expires in {daysUntilExpiry} days</span>;
    } else {
      return <span className="text-xs text-green-600">Fresh ({daysUntilExpiry} days left)</span>;
    }
  };

  const getCategoryIcon = (category: string) => {
    // You can add more specific icons for each category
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

  const handleUse = () => {
    if (useQuantity > 0 && useQuantity <= item.quantity) {
      onUse(item.id, useQuantity);
      setUseQuantity(1);
    }
  };

  return (
    <div className="card p-4 hover:shadow-md transition-shadow duration-200">
      {/* Header with menu */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2 flex-1 min-w-0">
          <div className={`p-1.5 rounded-lg ${getCategoryColor(item.category)}`}>
            {getCategoryIcon(item.category)}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-gray-900 truncate">{item.name}</h3>
            <p className="text-sm text-gray-500 capitalize">{item.category}</p>
          </div>
        </div>
        
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <MoreVertical className="w-4 h-4 text-gray-400" />
          </button>
          
          {showMenu && (
            <div className="absolute right-0 top-8 bg-white border border-gray-200 rounded-lg shadow-lg z-10 min-w-[120px]">
              <button
                onClick={() => {
                  onEdit(item);
                  setShowMenu(false);
                }}
                className="w-full px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
              >
                <Edit className="w-4 h-4" />
                <span>Edit</span>
              </button>
              <button
                onClick={() => {
                  onDelete(item.id);
                  setShowMenu(false);
                }}
                className="w-full px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center space-x-2"
              >
                <Trash2 className="w-4 h-4" />
                <span>Delete</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Quantity and Location */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-4">
          <span className="text-sm text-gray-600">
            <strong>{item.quantity}</strong> {item.unit}
          </span>
          <span className="text-xs text-gray-500 capitalize">
            {item.location}
          </span>
        </div>
        {item.brand && (
          <span className="text-xs text-gray-500 truncate max-w-[100px]">
            {item.brand}
          </span>
        )}
      </div>

      {/* Expiry Date */}
      <div className="mb-3">
        {item.expirationDate ? (
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-gray-400" />
            <div>
              <div className="text-sm text-gray-600">
                {format(item.expirationDate, 'MMM dd, yyyy')}
              </div>
              {getExpiryBadge()}
            </div>
          </div>
        ) : (
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-500">No expiry date set</span>
          </div>
        )}
      </div>

      {/* Price */}
      <div className="flex items-center space-x-2 mb-4">
        <DollarSign className="w-4 h-4 text-gray-400" />
        <span className="text-sm text-gray-600">
          ${item.purchasePrice.toFixed(2)}
        </span>
        <span className="text-xs text-gray-500">
          (${(item.purchasePrice / item.quantity).toFixed(2)} per {item.unit})
        </span>
      </div>

      {/* Use Item Section */}
      {item.quantity > 0 && (
        <div className="border-t border-gray-100 pt-3">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setUseQuantity(Math.max(1, useQuantity - 1))}
              className="p-1 hover:bg-gray-100 rounded-full transition-colors"
              disabled={useQuantity <= 1}
            >
              <Minus className="w-4 h-4 text-gray-400" />
            </button>
            
            <input
              type="number"
              min="1"
              max={item.quantity}
              value={useQuantity}
              onChange={(e) => setUseQuantity(Math.max(1, Math.min(item.quantity, parseInt(e.target.value) || 1)))}
              className="w-16 text-center text-sm border border-gray-300 rounded px-2 py-1"
            />
            
            <button
              onClick={() => setUseQuantity(Math.min(item.quantity, useQuantity + 1))}
              className="p-1 hover:bg-gray-100 rounded-full transition-colors"
              disabled={useQuantity >= item.quantity}
            >
              <Plus className="w-4 h-4 text-gray-400" />
            </button>
            
            <button
              onClick={handleUse}
              className="btn btn-primary text-xs px-3 py-1 ml-auto"
            >
              Use
            </button>
          </div>
        </div>
      )}

      {/* Notes */}
      {item.notes && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <p className="text-xs text-gray-600 italic">{item.notes}</p>
        </div>
      )}
    </div>
  );
}
