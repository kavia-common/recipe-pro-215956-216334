//
// Saved recipes store with optional notes
//

import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { loadFromStorage, saveToStorage } from '../utils/storage';
import { MOCK_DATA_VERSION } from '../data/mockData';

const STORAGE_KEY = `recipepro:${MOCK_DATA_VERSION}:saved`;

const SavedContext = createContext(null);

function reducer(state, action) {
  switch (action.type) {
    case 'HYDRATE':
      return { ...state, saved: action.payload };
    case 'ADD': {
      const existing = state.saved.find(s => s.recipeId === action.payload.recipeId);
      let next;
      if (existing) {
        next = state.saved.map(s =>
          s.recipeId === action.payload.recipeId ? { ...s, note: action.payload.note } : s
        );
      } else {
        next = [...state.saved, { recipeId: action.payload.recipeId, note: action.payload.note || '' }];
      }
      return { ...state, saved: next };
    }
    case 'REMOVE':
      return { ...state, saved: state.saved.filter(s => s.recipeId !== action.payload.recipeId) };
    default:
      return state;
  }
}

// PUBLIC_INTERFACE
export function SavedProvider({ children }) {
  /** Provides saved recipes context. */
  const [state, dispatch] = useReducer(reducer, { saved: [] });

  useEffect(() => {
    const stored = loadFromStorage(STORAGE_KEY, []);
    dispatch({ type: 'HYDRATE', payload: Array.isArray(stored) ? stored : [] });
  }, []);

  useEffect(() => {
    saveToStorage(STORAGE_KEY, state.saved);
  }, [state.saved]);

  const value = useMemo(
    () => ({
      saved: state.saved,
      add: (recipeId, note = '') => dispatch({ type: 'ADD', payload: { recipeId, note } }),
      remove: (recipeId) => dispatch({ type: 'REMOVE', payload: { recipeId } }),
    }),
    [state.saved]
  );

  return <SavedContext.Provider value={value}>{children}</SavedContext.Provider>;
}

// PUBLIC_INTERFACE
export function useSavedStore() {
  /** Hook to access saved recipes store. */
  const ctx = useContext(SavedContext);
  if (!ctx) throw new Error('useSavedStore must be used within SavedProvider');
  return ctx;
}

// Non-hook accessor for apiClient style usage
// PUBLIC_INTERFACE
useSavedStore.getState = () => {
  /** Returns a snapshot of saved recipes from localStorage. */
  const saved = loadFromStorage(STORAGE_KEY, []);
  return { saved, add: () => {}, remove: () => {} };
};
