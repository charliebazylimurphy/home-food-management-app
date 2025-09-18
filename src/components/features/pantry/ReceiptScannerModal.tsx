import React, { useState } from 'react';
import { X, Camera, Upload, Check, AlertCircle, Loader } from 'lucide-react';
import { PantryItem, ReceiptData, ReceiptItem } from '../../../types';

interface ReceiptScannerModalProps {
  onClose: () => void;
  onItemsAdded: (items: PantryItem[]) => void;
}

export default function ReceiptScannerModal({ onClose, onItemsAdded }: ReceiptScannerModalProps) {
  const [step, setStep] = useState<'upload' | 'processing' | 'review'>('upload');
  const [receiptData, setReceiptData] = useState<ReceiptData | null>(null);
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());
  const [isProcessing, setIsProcessing] = useState(false);

  // Mock receipt data for demonstration
  const mockReceiptData: ReceiptData = {
    store: 'Whole Foods Market',
    date: new Date(),
    total: 45.67,
    items: [
      {
        name: 'Organic Bananas',
        price: 3.50,
        quantity: 6,
        category: 'produce'
      },
      {
        name: 'Whole Milk',
        price: 4.20,
        quantity: 1,
        category: 'dairy'
      },
      {
        name: 'Chicken Breast',
        price: 8.50,
        quantity: 2,
        category: 'meat'
      },
      {
        name: 'Brown Rice',
        price: 2.80,
        quantity: 1,
        category: 'pantry'
      },
      {
        name: 'Spinach',
        price: 2.50,
        quantity: 1,
        category: 'produce'
      },
      {
        name: 'Greek Yogurt',
        price: 5.99,
        quantity: 2,
        category: 'dairy'
      },
      {
        name: 'Olive Oil',
        price: 7.99,
        quantity: 1,
        category: 'condiments'
      },
      {
        name: 'Bread',
        price: 3.20,
        quantity: 1,
        category: 'bakery'
      }
    ]
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsProcessing(true);
    setStep('processing');

    // Simulate processing time
    setTimeout(() => {
      setReceiptData(mockReceiptData);
      setIsProcessing(false);
      setStep('review');
    }, 2000);
  };

  const handleCameraCapture = () => {
    setIsProcessing(true);
    setStep('processing');

    // Simulate camera processing
    setTimeout(() => {
      setReceiptData(mockReceiptData);
      setIsProcessing(false);
      setStep('review');
    }, 2000);
  };

  const toggleItemSelection = (itemName: string) => {
    const newSelected = new Set(selectedItems);
    if (newSelected.has(itemName)) {
      newSelected.delete(itemName);
    } else {
      newSelected.add(itemName);
    }
    setSelectedItems(newSelected);
  };

  const selectAllItems = () => {
    if (receiptData) {
      setSelectedItems(new Set(receiptData.items.map(item => item.name)));
    }
  };

  const deselectAllItems = () => {
    setSelectedItems(new Set());
  };

  const convertToPantryItems = (): PantryItem[] => {
    if (!receiptData) return [];

    return receiptData.items
      .filter(item => selectedItems.has(item.name))
      .map(item => ({
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        name: item.name,
        category: item.category,
        quantity: item.quantity,
        unit: 'pieces', // Default unit, could be improved with better parsing
        purchaseDate: receiptData.date,
        purchasePrice: item.price,
        location: 'pantry' as const,
        isExpired: false,
        daysUntilExpiry: undefined,
      }));
  };

  const handleAddItems = () => {
    const pantryItems = convertToPantryItems();
    onItemsAdded(pantryItems);
    onClose();
  };

  const renderUploadStep = () => (
    <div className="text-center py-8">
      <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <Camera className="w-8 h-8 text-primary-600" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">Scan Receipt</h3>
      <p className="text-gray-600 mb-6">
        Upload a photo of your receipt or use your camera to scan it
      </p>
      
      <div className="space-y-4">
        <div>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
            id="receipt-upload"
          />
          <label
            htmlFor="receipt-upload"
            className="btn btn-primary flex items-center space-x-2 mx-auto cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            <span>Upload Photo</span>
          </label>
        </div>
        
        <div className="text-gray-500">or</div>
        
        <button
          onClick={handleCameraCapture}
          className="btn btn-outline flex items-center space-x-2 mx-auto"
        >
          <Camera className="w-4 h-4" />
          <span>Use Camera</span>
        </button>
      </div>
    </div>
  );

  const renderProcessingStep = () => (
    <div className="text-center py-12">
      <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <Loader className="w-8 h-8 text-primary-600 animate-spin" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">Processing Receipt</h3>
      <p className="text-gray-600">
        We're analyzing your receipt and extracting the items...
      </p>
    </div>
  );

  const renderReviewStep = () => (
    <div className="space-y-6">
      {/* Receipt Summary */}
      <div className="bg-gray-50 rounded-lg p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-gray-900">{receiptData?.store}</h3>
          <span className="text-sm text-gray-500">
            {receiptData?.date.toLocaleDateString()}
          </span>
        </div>
        <div className="text-2xl font-bold text-gray-900">
          ${receiptData?.total.toFixed(2)}
        </div>
      </div>

      {/* Items List */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Items Found</h3>
          <div className="flex space-x-2">
            <button
              onClick={selectAllItems}
              className="text-sm text-primary-600 hover:text-primary-700"
            >
              Select All
            </button>
            <span className="text-gray-300">|</span>
            <button
              onClick={deselectAllItems}
              className="text-sm text-gray-600 hover:text-gray-700"
            >
              Deselect All
            </button>
          </div>
        </div>

        <div className="space-y-2 max-h-64 overflow-y-auto">
          {receiptData?.items.map((item, index) => {
            const isSelected = selectedItems.has(item.name);
            return (
              <div
                key={index}
                className={`p-3 rounded-lg border-2 cursor-pointer transition-colors ${
                  isSelected
                    ? 'border-primary-200 bg-primary-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => toggleItemSelection(item.name)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                      isSelected
                        ? 'border-primary-500 bg-primary-500'
                        : 'border-gray-300'
                    }`}>
                      {isSelected && <Check className="w-3 h-3 text-white" />}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{item.name}</p>
                      <p className="text-sm text-gray-500">
                        {item.quantity} {item.quantity === 1 ? 'item' : 'items'} • {item.category}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">${item.price.toFixed(2)}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selection Summary */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center space-x-2">
          <Check className="w-5 h-5 text-blue-600" />
          <span className="font-medium text-blue-800">
            {selectedItems.size} item{selectedItems.size !== 1 ? 's' : ''} selected
          </span>
        </div>
        <p className="text-sm text-blue-700 mt-1">
          These items will be added to your pantry
        </p>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Scan Receipt</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {step === 'upload' && renderUploadStep()}
          {step === 'processing' && renderProcessingStep()}
          {step === 'review' && renderReviewStep()}
        </div>

        {/* Actions */}
        {step === 'review' && (
          <div className="flex justify-end space-x-3 p-6 border-t border-gray-200">
            <button
              onClick={onClose}
              className="btn btn-outline"
            >
              Cancel
            </button>
            <button
              onClick={handleAddItems}
              disabled={selectedItems.size === 0}
              className="btn btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Check className="w-4 h-4" />
              <span>Add {selectedItems.size} Item{selectedItems.size !== 1 ? 's' : ''}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
