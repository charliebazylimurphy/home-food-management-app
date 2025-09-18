import { PantryItem, Recipe, Budget, Expense, ShoppingList, MealPlan, User } from '../types';

// Sample pantry items
export const samplePantryItems: PantryItem[] = [
  {
    id: '1',
    name: 'Organic Bananas',
    category: 'produce',
    quantity: 6,
    unit: 'pieces',
    expirationDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
    purchaseDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    purchasePrice: 3.50,
    brand: 'Organic Valley',
    location: 'pantry',
    notes: 'Get ripe ones for smoothies',
    isExpired: false,
    daysUntilExpiry: 3,
  },
  {
    id: '2',
    name: 'Whole Milk',
    category: 'dairy',
    quantity: 1,
    unit: 'gallon',
    expirationDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
    purchaseDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    purchasePrice: 4.20,
    brand: 'Horizon Organic',
    location: 'fridge',
    isExpired: false,
    daysUntilExpiry: 5,
  },
  {
    id: '3',
    name: 'Chicken Breast',
    category: 'meat',
    quantity: 2,
    unit: 'lbs',
    expirationDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
    purchaseDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    purchasePrice: 8.50,
    brand: 'Perdue',
    location: 'fridge',
    isExpired: false,
    daysUntilExpiry: 2,
  },
  {
    id: '4',
    name: 'Brown Rice',
    category: 'pantry',
    quantity: 1,
    unit: 'bag',
    purchaseDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 1 week ago
    purchasePrice: 2.80,
    brand: 'Lundberg',
    location: 'pantry',
    isExpired: false,
  },
  {
    id: '5',
    name: 'Spinach',
    category: 'produce',
    quantity: 1,
    unit: 'bag',
    expirationDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), // 1 day from now
    purchaseDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    purchasePrice: 2.50,
    brand: 'Earthbound Farm',
    location: 'fridge',
    isExpired: false,
    daysUntilExpiry: 1,
  },
  {
    id: '6',
    name: 'Greek Yogurt',
    category: 'dairy',
    quantity: 2,
    unit: 'containers',
    expirationDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week from now
    purchaseDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    purchasePrice: 5.99,
    brand: 'Chobani',
    location: 'fridge',
    isExpired: false,
    daysUntilExpiry: 7,
  },
  {
    id: '7',
    name: 'Olive Oil',
    category: 'condiments',
    quantity: 1,
    unit: 'bottle',
    purchaseDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 1 month ago
    purchasePrice: 7.99,
    brand: 'California Olive Ranch',
    location: 'pantry',
    isExpired: false,
  },
  {
    id: '8',
    name: 'Bread',
    category: 'bakery',
    quantity: 1,
    unit: 'loaf',
    expirationDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago (expired)
    purchaseDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
    purchasePrice: 3.20,
    brand: 'Dave\'s Killer Bread',
    location: 'pantry',
    isExpired: true,
    daysUntilExpiry: -1,
  },
];

// Sample recipes
export const sampleRecipes: Recipe[] = [
  {
    id: '1',
    name: 'Chicken Stir Fry',
    description: 'Quick and healthy chicken stir fry with vegetables',
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    difficulty: 'easy',
    cuisine: 'Asian',
    dietaryTags: ['gluten-free', 'high-protein'],
    ingredients: [
      { name: 'Chicken Breast', quantity: 1, unit: 'lb', isOptional: false },
      { name: 'Broccoli', quantity: 2, unit: 'cups', isOptional: false },
      { name: 'Bell Peppers', quantity: 1, unit: 'cup', isOptional: false },
      { name: 'Soy Sauce', quantity: 3, unit: 'tbsp', isOptional: false },
      { name: 'Garlic', quantity: 2, unit: 'cloves', isOptional: false },
      { name: 'Ginger', quantity: 1, unit: 'tsp', isOptional: true },
    ],
    instructions: [
      'Cut chicken into bite-sized pieces',
      'Heat oil in a large pan over medium-high heat',
      'Add chicken and cook until golden brown',
      'Add vegetables and stir-fry for 5 minutes',
      'Add soy sauce and garlic, cook for 2 more minutes',
      'Serve over rice'
    ],
    costPerServing: 3.50,
    canMakeWithCurrentInventory: true,
    missingIngredients: [],
  },
  {
    id: '2',
    name: 'Banana Smoothie',
    description: 'Creamy and nutritious banana smoothie',
    prepTime: 5,
    cookTime: 0,
    servings: 2,
    difficulty: 'easy',
    cuisine: 'American',
    dietaryTags: ['vegetarian', 'gluten-free'],
    ingredients: [
      { name: 'Bananas', quantity: 2, unit: 'pieces', isOptional: false },
      { name: 'Milk', quantity: 1, unit: 'cup', isOptional: false },
      { name: 'Greek Yogurt', quantity: 1, unit: 'cup', isOptional: false },
      { name: 'Honey', quantity: 1, unit: 'tbsp', isOptional: true },
    ],
    instructions: [
      'Peel and slice bananas',
      'Add all ingredients to blender',
      'Blend until smooth',
      'Serve immediately'
    ],
    costPerServing: 1.25,
    canMakeWithCurrentInventory: true,
    missingIngredients: [],
  },
  {
    id: '3',
    name: 'Spinach Salad',
    description: 'Fresh spinach salad with homemade dressing',
    prepTime: 10,
    cookTime: 0,
    servings: 2,
    difficulty: 'easy',
    cuisine: 'Mediterranean',
    dietaryTags: ['vegetarian', 'gluten-free', 'low-carb'],
    ingredients: [
      { name: 'Spinach', quantity: 4, unit: 'cups', isOptional: false },
      { name: 'Olive Oil', quantity: 2, unit: 'tbsp', isOptional: false },
      { name: 'Lemon Juice', quantity: 1, unit: 'tbsp', isOptional: false },
      { name: 'Salt', quantity: 1, unit: 'tsp', isOptional: false },
      { name: 'Parmesan Cheese', quantity: 2, unit: 'tbsp', isOptional: true },
    ],
    instructions: [
      'Wash and dry spinach leaves',
      'Make dressing by whisking olive oil, lemon juice, and salt',
      'Toss spinach with dressing',
      'Top with parmesan cheese if desired'
    ],
    costPerServing: 2.00,
    canMakeWithCurrentInventory: true,
    missingIngredients: [],
  },
];

// Sample budget
export const sampleBudget: Budget = {
  id: '1',
  name: 'Monthly Food Budget',
  period: 'monthly',
  totalAmount: 500,
  spentAmount: 320,
  startDate: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
  endDate: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0),
  categories: [
    { name: 'Groceries', allocatedAmount: 400, spentAmount: 280, color: '#3B82F6' },
    { name: 'Dining Out', allocatedAmount: 100, spentAmount: 40, color: '#10B981' },
  ],
  isActive: true,
};

// Sample expenses
export const sampleExpenses: Expense[] = [
  {
    id: '1',
    amount: 45.67,
    description: 'Weekly Groceries',
    category: 'Groceries',
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    store: 'Whole Foods Market',
    pantryItems: ['1', '2', '3', '4', '5'],
  },
  {
    id: '2',
    amount: 25.50,
    description: 'Dinner Out',
    category: 'Dining Out',
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    store: 'Local Restaurant',
    pantryItems: [],
  },
  {
    id: '3',
    amount: 12.99,
    description: 'Coffee and Pastries',
    category: 'Dining Out',
    date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    store: 'Coffee Shop',
    pantryItems: [],
  },
];

// Sample shopping list
export const sampleShoppingList: ShoppingList = {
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

// Sample user
export const sampleUser: User = {
  id: '1',
  name: 'John Doe',
  email: 'john.doe@example.com',
  subscriptionTier: 'free',
  preferences: {
    dietaryRestrictions: ['vegetarian'],
    favoriteCuisines: ['Italian', 'Asian', 'Mediterranean'],
    cookingSkillLevel: 'intermediate',
    budgetGoal: 500,
    notifications: {
      expirationAlerts: true,
      budgetAlerts: true,
      mealPlanReminders: true,
      shoppingListReminders: false,
    },
  },
  createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 1 month ago
};
