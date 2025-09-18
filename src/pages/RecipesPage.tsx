import React, { useState } from 'react';
import { Search, Filter, Plus, Clock, Users, ChefHat, Star, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Recipe, DietaryTag } from '../types';

export default function RecipesPage() {
  const { state } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [selectedDietary, setSelectedDietary] = useState<DietaryTag | 'all'>('all');
  const [sortBy, setSortBy] = useState<'name' | 'prepTime' | 'rating'>('name');

  const { recipes, pantryItems } = state;

  // Sample cuisines - in a real app, this would come from the data
  const cuisines = ['all', 'Italian', 'Mexican', 'Asian', 'American', 'Mediterranean', 'Indian', 'French'];

  // Filter and sort recipes
  const filteredRecipes = recipes
    .filter(recipe => {
      const matchesSearch = recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           recipe.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCuisine = selectedCuisine === 'all' || recipe.cuisine === selectedCuisine;
      const matchesDifficulty = selectedDifficulty === 'all' || recipe.difficulty === selectedDifficulty;
      const matchesDietary = selectedDietary === 'all' || recipe.dietaryTags.includes(selectedDietary);
      
      return matchesSearch && matchesCuisine && matchesDifficulty && matchesDietary;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'prepTime':
          return (a.prepTime + a.cookTime) - (b.prepTime + b.cookTime);
        case 'rating':
          // For now, use a random rating since we don't have rating data
          return Math.random() - 0.5;
        default:
          return 0;
      }
    });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-green-100 text-green-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'hard':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getDietaryTagColor = (tag: DietaryTag) => {
    const colors = {
      'vegetarian': 'bg-green-100 text-green-800',
      'vegan': 'bg-emerald-100 text-emerald-800',
      'gluten-free': 'bg-blue-100 text-blue-800',
      'dairy-free': 'bg-purple-100 text-purple-800',
      'nut-free': 'bg-orange-100 text-orange-800',
      'keto': 'bg-red-100 text-red-800',
      'paleo': 'bg-amber-100 text-amber-800',
      'low-carb': 'bg-cyan-100 text-cyan-800',
      'high-protein': 'bg-pink-100 text-pink-800',
      'low-sodium': 'bg-indigo-100 text-indigo-800',
    };
    return colors[tag] || 'bg-gray-100 text-gray-800';
  };

  const canMakeRecipe = (recipe: Recipe) => {
    // Check if we have all required ingredients in pantry
    const missingIngredients = recipe.ingredients
      .filter(ingredient => !ingredient.isOptional)
      .filter(ingredient => {
        // Simple check - in a real app, this would be more sophisticated
        return !pantryItems.some(item => 
          item.name.toLowerCase().includes(ingredient.name.toLowerCase()) ||
          ingredient.name.toLowerCase().includes(item.name.toLowerCase())
        );
      });
    
    return missingIngredients.length === 0;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Recipes</h1>
            <p className="text-gray-600">Discover and save your favorite recipes</p>
          </div>
          <button className="btn btn-primary flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Add Recipe</span>
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="mb-6 space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search recipes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input pl-10 w-full"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4">
          {/* Cuisine Filter */}
          <select
            value={selectedCuisine}
            onChange={(e) => setSelectedCuisine(e.target.value)}
            className="input w-auto"
          >
            {cuisines.map(cuisine => (
              <option key={cuisine} value={cuisine}>
                {cuisine === 'all' ? 'All Cuisines' : cuisine}
              </option>
            ))}
          </select>

          {/* Difficulty Filter */}
          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="input w-auto"
          >
            <option value="all">All Difficulties</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>

          {/* Dietary Filter */}
          <select
            value={selectedDietary}
            onChange={(e) => setSelectedDietary(e.target.value as DietaryTag | 'all')}
            className="input w-auto"
          >
            <option value="all">All Dietary</option>
            <option value="vegetarian">Vegetarian</option>
            <option value="vegan">Vegan</option>
            <option value="gluten-free">Gluten-Free</option>
            <option value="dairy-free">Dairy-Free</option>
            <option value="keto">Keto</option>
            <option value="paleo">Paleo</option>
          </select>

          {/* Sort Filter */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'name' | 'prepTime' | 'rating')}
            className="input w-auto"
          >
            <option value="name">Sort by Name</option>
            <option value="prepTime">Sort by Time</option>
            <option value="rating">Sort by Rating</option>
          </select>
        </div>
      </div>

      {/* Recipes Grid */}
      {filteredRecipes.length === 0 ? (
        <div className="text-center py-12">
          <ChefHat className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {recipes.length === 0 ? 'No recipes yet' : 'No recipes found'}
          </h3>
          <p className="text-gray-500 mb-6">
            {recipes.length === 0 
              ? 'Start by adding your first recipe or browse our collection'
              : 'Try adjusting your search or filters'
            }
          </p>
          <button className="btn btn-primary">
            Add Your First Recipe
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredRecipes.map((recipe) => (
            <div key={recipe.id} className="card p-6 hover:shadow-md transition-shadow duration-200">
              {/* Recipe Image */}
              <div className="aspect-w-16 aspect-h-9 mb-4 bg-gray-200 rounded-lg overflow-hidden">
                {recipe.imageUrl ? (
                  <img 
                    src={recipe.imageUrl} 
                    alt={recipe.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <ChefHat className="w-12 h-12 text-gray-400" />
                  </div>
                )}
              </div>

              {/* Recipe Info */}
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <h3 className="font-semibold text-gray-900 text-lg line-clamp-2">{recipe.name}</h3>
                  <button className="p-1 hover:bg-gray-100 rounded-full transition-colors">
                    <Heart className="w-5 h-5 text-gray-400 hover:text-red-500" />
                  </button>
                </div>

                <p className="text-sm text-gray-600 line-clamp-2">{recipe.description}</p>

                {/* Recipe Meta */}
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{recipe.prepTime + recipe.cookTime} min</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4" />
                    <span>{recipe.servings} servings</span>
                  </div>
                </div>

                {/* Difficulty and Cuisine */}
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(recipe.difficulty)}`}>
                    {recipe.difficulty}
                  </span>
                  <span className="text-xs text-gray-500">{recipe.cuisine}</span>
                </div>

                {/* Dietary Tags */}
                {recipe.dietaryTags.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {recipe.dietaryTags.slice(0, 3).map((tag) => (
                      <span 
                        key={tag}
                        className={`px-2 py-1 rounded-full text-xs font-medium ${getDietaryTagColor(tag)}`}
                      >
                        {tag}
                      </span>
                    ))}
                    {recipe.dietaryTags.length > 3 && (
                      <span className="text-xs text-gray-500">+{recipe.dietaryTags.length - 3} more</span>
                    )}
                  </div>
                )}

                {/* Can Make Indicator */}
                <div className="pt-2 border-t border-gray-100">
                  {canMakeRecipe(recipe) ? (
                    <div className="flex items-center space-x-2 text-green-600">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm font-medium">Can make with current pantry</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2 text-orange-600">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      <span className="text-sm">Missing some ingredients</span>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex space-x-2 pt-2">
                  <button className="btn btn-primary flex-1 text-sm">
                    View Recipe
                  </button>
                  <button className="btn btn-outline text-sm">
                    Add to Meal Plan
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
