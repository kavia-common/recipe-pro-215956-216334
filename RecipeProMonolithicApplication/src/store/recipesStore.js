//
// Recipes store with localStorage hydration
//

import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { loadFromStorage, saveToStorage } from '../utils/storage';
import { MOCK_DATA_VERSION, recipes as seedRecipes } from '../data/mockData';

const STORAGE_KEY = `recipepro:${MOCK_DATA_VERSION}:recipes`;

const RecipesContext = createContext(null);

function reducer(state, action) {
  switch (action.type) {
    case 'HYDRATE':
      return { ...state, recipes: action.payload };
    case 'SET_RECIPES':
      return { ...state, recipes: action.payload };
    default:
      return state;
  }
}

// PUBLIC_INTERFACE
export function RecipesProvider({ children }) {
  /** Provides recipes context to the component tree. */
  const [state, dispatch] = useReducer(reducer, { recipes: [] });

  useEffect(() => {
    const stored = loadFromStorage(STORAGE_KEY, null);
    if (stored && Array.isArray(stored)) {
      dispatch({ type: 'HYDRATE', payload: stored });
    } else {
      dispatch({ type: 'SET_RECIPES', payload: seedRecipes });
      saveToStorage(STORAGE_KEY, seedRecipes);
    }
  }, []);

  useEffect(() => {
    if (state.recipes && state.recipes.length) {
      saveToStorage(STORAGE_KEY, state.recipes);
    }
  }, [state.recipes]);

  const value = useMemo(
    () => ({
      recipes: state.recipes,
      setRecipes: (items) => dispatch({ type: 'SET_RECIPES', payload: items }),
    }),
    [state.recipes]
  );

  return <RecipesContext.Provider value={value}>{children}</RecipesContext.Provider>;
}

// PUBLIC_INTERFACE
export function useRecipesStore() {
  /** Hook to access recipes store. */
  const ctx = useContext(RecipesContext);
  if (!ctx) throw new Error('useRecipesStore must be used within RecipesProvider');
  return ctx;
}

// Non-hook accessor for programmatic reads (used by apiClient)
// PUBLIC_INTERFACE
useRecipesStore.getState = () => {
  /** Returns a snapshot of recipes state from localStorage (for non-React callers). */
  const recipes = loadFromStorage(STORAGE_KEY, seedRecipes);
  return { recipes };
};
