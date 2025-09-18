import React, { useState } from 'react';
import { Calendar, Plus, ChefHat, Clock, Users, ShoppingCart, RefreshCw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Recipe, MealPlan, MealPlanDay } from '../types';

export default function MealPlanPage() {
  const { state } = useApp();
  const [selectedWeek, setSelectedWeek] = useState(new Date());
  const [showAddRecipe, setShowAddRecipe] = useState(false);
  const [selectedMealType, setSelectedMealType] = useState<'breakfast' | 'lunch' | 'dinner' | 'snacks'>('dinner');
  const [selectedDate, setSelectedDate] = useState(new Date());

  const { mealPlan, recipes, pantryItems } = state;

  // Get week dates
  const getWeekDates = (date: Date) => {
    const startOfWeek = new Date(date);
    startOfWeek.setDate(date.getDate() - date.getDay());
    
    return Array.from({ length: 7 }, (_, i) => {
      const day = new Date(startOfWeek);
      day.setDate(startOfWeek.getDate() + i);
      return day;
    });
  };

  const weekDates = getWeekDates(selectedWeek);

  // Get meal for specific date and meal type
  const getMealForDate = (date: Date, mealType: 'breakfast' | 'lunch' | 'dinner' | 'snacks') => {
    if (!mealPlan) return null;
    
    const dayPlan = mealPlan.meals.find(day => 
      day.date.toDateString() === date.toDateString()
    );
    
    if (!dayPlan) return null;
    
    return dayPlan[mealType];
  };

  // Generate meal plan suggestions based on pantry items
  const generateMealSuggestions = () => {
    const suggestions = recipes.filter(recipe => {
      // Simple check - in a real app, this would be more sophisticated
      const hasIngredients = recipe.ingredients.every(ingredient => 
        ingredient.isOptional || pantryItems.some(item => 
          item.name.toLowerCase().includes(ingredient.name.toLowerCase()) ||
          ingredient.name.toLowerCase().includes(item.name.toLowerCase())
        )
      );
      return hasIngredients;
    });
    
    return suggestions.slice(0, 6); // Return top 6 suggestions
  };

  const mealSuggestions = generateMealSuggestions();

  const mealTypes = [
    { key: 'breakfast', label: 'Breakfast', icon: '🌅' },
    { key: 'lunch', label: 'Lunch', icon: '☀️' },
    { key: 'dinner', label: 'Dinner', icon: '🌙' },
    { key: 'snacks', label: 'Snacks', icon: '🍎' },
  ] as const;

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Meal Planning</h1>
            <p className="text-gray-600">Plan your meals for the week</p>
          </div>
          <div className="flex space-x-2">
            <button className="btn btn-outline flex items-center space-x-2">
              <RefreshCw className="w-4 h-4" />
              <span>Auto-Generate</span>
            </button>
            <button className="btn btn-primary flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>Add Recipe</span>
            </button>
          </div>
        </div>

        {/* Week Navigation */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => {
              const newWeek = new Date(selectedWeek);
              newWeek.setDate(selectedWeek.getDate() - 7);
              setSelectedWeek(newWeek);
            }}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            ← Previous Week
          </button>
          
          <h2 className="text-lg font-semibold text-gray-900">
            {selectedWeek.toLocaleDateString('en-US', { 
              month: 'long', 
              year: 'numeric' 
            })}
          </h2>
          
          <button
            onClick={() => {
              const newWeek = new Date(selectedWeek);
              newWeek.setDate(selectedWeek.getDate() + 7);
              setSelectedWeek(newWeek);
            }}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Next Week →
          </button>
        </div>
      </div>

      {/* Meal Plan Grid */}
      <div className="card p-6 mb-8">
        <div className="grid grid-cols-7 gap-4">
          {weekDates.map((date, index) => (
            <div key={index} className="space-y-2">
              {/* Day Header */}
              <div className={`text-center p-2 rounded-lg ${
                isToday(date) ? 'bg-primary-100 text-primary-800' : 'bg-gray-100 text-gray-700'
              }`}>
                <div className="text-sm font-medium">{formatDate(date)}</div>
              </div>

              {/* Meals for the day */}
              <div className="space-y-2">
                {mealTypes.map((mealType) => {
                  const meal = getMealForDate(date, mealType.key);
                  
                  return (
                    <div
                      key={mealType.key}
                      className={`p-2 rounded-lg border-2 border-dashed border-gray-200 hover:border-primary-300 transition-colors cursor-pointer ${
                        meal ? 'border-primary-200 bg-primary-50' : ''
                      }`}
                      onClick={() => {
                        setSelectedDate(date);
                        setSelectedMealType(mealType.key);
                        setShowAddRecipe(true);
                      }}
                    >
                      <div className="flex items-center space-x-2">
                        <span className="text-lg">{mealType.icon}</span>
                        <div className="flex-1 min-w-0">
                          {meal ? (
                            <div>
                              <p className="text-sm font-medium text-gray-900 truncate">
                                {Array.isArray(meal) ? meal[0]?.name : meal.name}
                              </p>
                              <p className="text-xs text-gray-500">
                                {Array.isArray(meal) ? meal.length : 1} item{Array.isArray(meal) && meal.length !== 1 ? 's' : ''}
                              </p>
                            </div>
                          ) : (
                            <p className="text-sm text-gray-500">Add {mealType.label}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Meal Suggestions */}
      <div className="card p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Suggested Recipes</h2>
          <p className="text-sm text-gray-500">Based on your pantry items</p>
        </div>

        {mealSuggestions.length === 0 ? (
          <div className="text-center py-8">
            <ChefHat className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Suggestions Available</h3>
            <p className="text-gray-500">Add more items to your pantry or recipes to get suggestions</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {mealSuggestions.map((recipe) => (
              <div key={recipe.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start space-x-3">
                  <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                    <ChefHat className="w-6 h-6 text-gray-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-900 text-sm truncate">{recipe.name}</h3>
                    <p className="text-xs text-gray-500 mt-1">
                      {recipe.prepTime + recipe.cookTime} min • {recipe.servings} servings
                    </p>
                    <div className="flex items-center space-x-2 mt-2">
                      <span className="text-xs px-2 py-1 bg-green-100 text-green-800 rounded-full">
                        Can make
                      </span>
                      <button className="text-xs text-primary-600 hover:text-primary-700 font-medium">
                        Add to Plan
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Shopping List Preview */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Shopping List</h2>
          <button className="btn btn-outline flex items-center space-x-2">
            <ShoppingCart className="w-4 h-4" />
            <span>View Full List</span>
          </button>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">Estimated total cost</span>
            <span className="font-semibold text-gray-900">$45.20</span>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">Items needed</span>
            <span className="font-semibold text-gray-900">12 items</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-sm text-gray-600">Recipes planned</span>
            <span className="font-semibold text-gray-900">8 recipes</span>
          </div>
        </div>
      </div>
    </div>
  );
}
