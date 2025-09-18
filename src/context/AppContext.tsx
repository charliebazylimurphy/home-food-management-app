import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { AppState, PantryItem, Recipe, Budget, Expense, ShoppingList, MealPlan, User } from '../types';
import { 
  samplePantryItems, 
  sampleRecipes, 
  sampleBudget, 
  sampleExpenses, 
  sampleShoppingList, 
  sampleUser 
} from '../data/sampleData';

// Initial state with sample data
const initialState: AppState = {
  pantryItems: samplePantryItems,
  recipes: sampleRecipes,
  budget: sampleBudget,
  expenses: sampleExpenses,
  shoppingList: sampleShoppingList,
  mealPlan: null,
  user: sampleUser,
  isLoading: false,
  error: null,
};

// Action types
type AppAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_USER'; payload: User | null }
  | { type: 'ADD_PANTRY_ITEM'; payload: PantryItem }
  | { type: 'UPDATE_PANTRY_ITEM'; payload: PantryItem }
  | { type: 'DELETE_PANTRY_ITEM'; payload: string }
  | { type: 'SET_PANTRY_ITEMS'; payload: PantryItem[] }
  | { type: 'ADD_RECIPE'; payload: Recipe }
  | { type: 'UPDATE_RECIPE'; payload: Recipe }
  | { type: 'DELETE_RECIPE'; payload: string }
  | { type: 'SET_RECIPES'; payload: Recipe[] }
  | { type: 'SET_BUDGET'; payload: Budget | null }
  | { type: 'ADD_EXPENSE'; payload: Expense }
  | { type: 'SET_EXPENSES'; payload: Expense[] }
  | { type: 'SET_SHOPPING_LIST'; payload: ShoppingList | null }
  | { type: 'SET_MEAL_PLAN'; payload: MealPlan | null }
  | { type: 'RESET_STATE' };

// Reducer
function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    
    case 'SET_USER':
      return { ...state, user: action.payload };
    
    case 'ADD_PANTRY_ITEM':
      return { ...state, pantryItems: [...state.pantryItems, action.payload] };
    
    case 'UPDATE_PANTRY_ITEM':
      return {
        ...state,
        pantryItems: state.pantryItems.map(item =>
          item.id === action.payload.id ? action.payload : item
        ),
      };
    
    case 'DELETE_PANTRY_ITEM':
      return {
        ...state,
        pantryItems: state.pantryItems.filter(item => item.id !== action.payload),
      };
    
    case 'SET_PANTRY_ITEMS':
      return { ...state, pantryItems: action.payload };
    
    case 'ADD_RECIPE':
      return { ...state, recipes: [...state.recipes, action.payload] };
    
    case 'UPDATE_RECIPE':
      return {
        ...state,
        recipes: state.recipes.map(recipe =>
          recipe.id === action.payload.id ? action.payload : recipe
        ),
      };
    
    case 'DELETE_RECIPE':
      return {
        ...state,
        recipes: state.recipes.filter(recipe => recipe.id !== action.payload),
      };
    
    case 'SET_RECIPES':
      return { ...state, recipes: action.payload };
    
    case 'SET_BUDGET':
      return { ...state, budget: action.payload };
    
    case 'ADD_EXPENSE':
      return { ...state, expenses: [...state.expenses, action.payload] };
    
    case 'SET_EXPENSES':
      return { ...state, expenses: action.payload };
    
    case 'SET_SHOPPING_LIST':
      return { ...state, shoppingList: action.payload };
    
    case 'SET_MEAL_PLAN':
      return { ...state, mealPlan: action.payload };
    
    case 'RESET_STATE':
      return initialState;
    
    default:
      return state;
  }
}

// Context
const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

// Provider
export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

// Hook
export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
