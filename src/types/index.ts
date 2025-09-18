// Core data types for PantryPal

export interface PantryItem {
  id: string;
  name: string;
  category: FoodCategory;
  quantity: number;
  unit: string;
  expirationDate?: Date;
  purchaseDate: Date;
  purchasePrice: number;
  barcode?: string;
  brand?: string;
  location: 'pantry' | 'fridge' | 'freezer';
  notes?: string;
  isExpired: boolean;
  daysUntilExpiry?: number;
}

export interface Recipe {
  id: string;
  name: string;
  description: string;
  imageUrl?: string;
  prepTime: number; // in minutes
  cookTime: number; // in minutes
  servings: number;
  difficulty: 'easy' | 'medium' | 'hard';
  cuisine: string;
  dietaryTags: DietaryTag[];
  ingredients: RecipeIngredient[];
  instructions: string[];
  costPerServing?: number;
  canMakeWithCurrentInventory: boolean;
  missingIngredients: string[];
}

export interface RecipeIngredient {
  name: string;
  quantity: number;
  unit: string;
  isOptional: boolean;
  pantryItemId?: string; // Link to pantry item if available
}

export interface Budget {
  id: string;
  name: string;
  period: 'weekly' | 'monthly';
  totalAmount: number;
  spentAmount: number;
  startDate: Date;
  endDate: Date;
  categories: BudgetCategory[];
  isActive: boolean;
}

export interface BudgetCategory {
  name: string;
  allocatedAmount: number;
  spentAmount: number;
  color: string;
}

export interface Expense {
  id: string;
  amount: number;
  description: string;
  category: string;
  date: Date;
  receiptImageUrl?: string;
  pantryItems: string[]; // Array of pantry item IDs
  store: string;
}

export interface ShoppingList {
  id: string;
  name: string;
  items: ShoppingListItem[];
  totalEstimatedCost: number;
  createdAt: Date;
  completedAt?: Date;
  isCompleted: boolean;
}

export interface ShoppingListItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  estimatedPrice?: number;
  isPurchased: boolean;
  category: FoodCategory;
  notes?: string;
  recipeId?: string; // If added from a recipe
}

export interface MealPlan {
  id: string;
  weekStartDate: Date;
  meals: MealPlanDay[];
  totalEstimatedCost: number;
  isGenerated: boolean;
}

export interface MealPlanDay {
  date: Date;
  breakfast?: Recipe;
  lunch?: Recipe;
  dinner?: Recipe;
  snacks?: Recipe[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  subscriptionTier: 'free' | 'premium';
  preferences: UserPreferences;
  createdAt: Date;
}

export interface UserPreferences {
  dietaryRestrictions: DietaryTag[];
  favoriteCuisines: string[];
  cookingSkillLevel: 'beginner' | 'intermediate' | 'advanced';
  budgetGoal: number;
  notifications: NotificationSettings;
}

export interface NotificationSettings {
  expirationAlerts: boolean;
  budgetAlerts: boolean;
  mealPlanReminders: boolean;
  shoppingListReminders: boolean;
}

// Enums
export type FoodCategory = 
  | 'produce'
  | 'dairy'
  | 'meat'
  | 'pantry'
  | 'frozen'
  | 'beverages'
  | 'snacks'
  | 'condiments'
  | 'bakery'
  | 'other';

export type DietaryTag = 
  | 'vegetarian'
  | 'vegan'
  | 'gluten-free'
  | 'dairy-free'
  | 'nut-free'
  | 'keto'
  | 'paleo'
  | 'low-carb'
  | 'high-protein'
  | 'low-sodium';

// App state types
export interface AppState {
  pantryItems: PantryItem[];
  recipes: Recipe[];
  budget: Budget | null;
  expenses: Expense[];
  shoppingList: ShoppingList | null;
  mealPlan: MealPlan | null;
  user: User | null;
  isLoading: boolean;
  error: string | null;
}

// Component props types
export interface PantryItemCardProps {
  item: PantryItem;
  onEdit: (item: PantryItem) => void;
  onDelete: (id: string) => void;
  onUse: (id: string, quantity: number) => void;
}

export interface RecipeCardProps {
  recipe: Recipe;
  onSelect: (recipe: Recipe) => void;
  onAddToMealPlan: (recipe: Recipe, mealType: 'breakfast' | 'lunch' | 'dinner') => void;
}

export interface BudgetChartProps {
  budget: Budget;
  expenses: Expense[];
}

// API response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// OCR Receipt types
export interface ReceiptData {
  store: string;
  date: Date;
  total: number;
  items: ReceiptItem[];
}

export interface ReceiptItem {
  name: string;
  price: number;
  quantity: number;
  category: FoodCategory;
}
