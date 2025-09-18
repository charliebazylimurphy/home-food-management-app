import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Layout Components
import Layout from './components/layout/Layout';
import BottomNavigation from './components/layout/BottomNavigation';

// Pages
import Dashboard from './pages/Dashboard';
import PantryPage from './pages/PantryPage';
import RecipesPage from './pages/RecipesPage';
import BudgetPage from './pages/BudgetPage';
import MealPlanPage from './pages/MealPlanPage';
import ShoppingListPage from './pages/ShoppingListPage';
import SettingsPage from './pages/SettingsPage';

// Context
import { AppProvider } from './context/AppContext';

function App() {
  const [activeTab, setActiveTab] = useState<'pantry' | 'recipes' | 'budget'>('pantry');

  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Toaster 
            position="top-center"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
            }}
          />
          
          <Layout>
            <Routes>
              <Route path="/" element={<Navigate to="/pantry" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/pantry" element={<PantryPage />} />
              <Route path="/recipes" element={<RecipesPage />} />
              <Route path="/budget" element={<BudgetPage />} />
              <Route path="/meal-plan" element={<MealPlanPage />} />
              <Route path="/shopping-list" element={<ShoppingListPage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Routes>
          </Layout>
          
          <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
