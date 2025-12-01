//
// Meal plan store: entries keyed by day, each entry references a recipeId and time
//

import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { loadFromStorage, saveToStorage } from '../utils/storage';
import { MOCK_DATA_VERSION } from '../data/mockData';

const STORAGE_KEY = `recipepro:${MOCK_DATA_VERSION}:meal-plans`;

const MealPlanContext = createContext(null);

function reducer(state, action) {
  switch (action.type) {
    case 'HYDRATE':
      return { ...state, entriesByDay: action.payload };
    case 'UPSERT': {
      const { id, date, recipeId, time = '18:00' } = action.payload;
      const dayEntries = state.entriesByDay[date] || [];
      const exists = dayEntries.some(e => e.id === id);
      const nextDayEntries = exists
        ? dayEntries.map(e => (e.id === id ? { ...e, recipeId, time } : e))
        : [...dayEntries, { id: id || Date.now(), recipeId, time }];
      return { ...state, entriesByDay: { ...state.entriesByDay, [date]: nextDayEntries } };
    }
    case 'REMOVE': {
      const { id, date } = action.payload;
      const dayEntries = state.entriesByDay[date] || [];
      const nextDayEntries = dayEntries.filter(e => e.id !== id);
      const next = { ...state.entriesByDay, [date]: nextDayEntries };
      return { ...state, entriesByDay: next };
    }
    default:
      return state;
  }
}

// PUBLIC_INTERFACE
export function MealPlanProvider({ children }) {
  /** Provides meal plan context. */
  const [state, dispatch] = useReducer(reducer, { entriesByDay: {} });

  useEffect(() => {
    const stored = loadFromStorage(STORAGE_KEY, {});
    dispatch({ type: 'HYDRATE', payload: stored || {} });
  }, []);

  useEffect(() => {
    saveToStorage(STORAGE_KEY, state.entriesByDay);
  }, [state.entriesByDay]);

  const value = useMemo(
    () => ({
      entriesByDay: state.entriesByDay,
      upsert: (entry) => dispatch({ type: 'UPSERT', payload: entry }),
      remove: (id, date) => dispatch({ type: 'REMOVE', payload: { id, date } }),
    }),
    [state.entriesByDay]
  );

  return <MealPlanContext.Provider value={value}>{children}</MealPlanContext.Provider>;
}

// PUBLIC_INTERFACE
export function useMealPlanStore() {
  /** Hook to access meal plan store. */
  const ctx = useContext(MealPlanContext);
  if (!ctx) throw new Error('useMealPlanStore must be used within MealPlanProvider');
  return ctx;
}

// PUBLIC_INTERFACE
useMealPlanStore.getState = () => {
  /** Snapshot accessor for non-React usage. */
  const entriesByDay = loadFromStorage(STORAGE_KEY, {});
  return {
    entriesByDay,
    upsert: () => {},
    remove: () => {},
  };
};
