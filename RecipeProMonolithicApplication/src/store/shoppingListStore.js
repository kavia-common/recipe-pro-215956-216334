//
// Shopping list store: lists with items and purchased toggles
//

import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { loadFromStorage, saveToStorage } from '../utils/storage';
import { MOCK_DATA_VERSION } from '../data/mockData';

const STORAGE_KEY = `recipepro:${MOCK_DATA_VERSION}:shopping-lists`;

const ShoppingContext = createContext(null);

function reducer(state, action) {
  switch (action.type) {
    case 'HYDRATE':
      return { ...state, lists: action.payload };
    case 'UPSERT': {
      const exists = state.lists.some(l => l.id === action.payload.id);
      const lists = exists
        ? state.lists.map(l => (l.id === action.payload.id ? { ...l, ...action.payload } : l))
        : [...state.lists, { ...action.payload, items: action.payload.items || [] }];
      return { ...state, lists };
    }
    case 'REMOVE':
      return { ...state, lists: state.lists.filter(l => l.id !== action.payload.id) };
    case 'TOGGLE_ITEM': {
      const { listId, itemId } = action.payload;
      const lists = state.lists.map(l => {
        if (l.id !== listId) return l;
        const items = (l.items || []).map(it =>
          it.id === itemId ? { ...it, is_purchased: !it.is_purchased } : it
        );
        return { ...l, items };
      });
      return { ...state, lists };
    }
    default:
      return state;
  }
}

// PUBLIC_INTERFACE
export function ShoppingListProvider({ children }) {
  /** Provides shopping list context. */
  const [state, dispatch] = useReducer(reducer, { lists: [] });

  useEffect(() => {
    const stored = loadFromStorage(STORAGE_KEY, []);
    dispatch({ type: 'HYDRATE', payload: Array.isArray(stored) ? stored : [] });
  }, []);

  useEffect(() => {
    saveToStorage(STORAGE_KEY, state.lists);
  }, [state.lists]);

  const value = useMemo(
    () => ({
      lists: state.lists,
      upsert: (list) =>
        dispatch({
          type: 'UPSERT',
          payload: { ...list, id: list.id || Date.now() },
        }),
      remove: (id) => dispatch({ type: 'REMOVE', payload: { id } }),
      toggleItem: (listId, itemId) => dispatch({ type: 'TOGGLE_ITEM', payload: { listId, itemId } }),
    }),
    [state.lists]
  );

  return <ShoppingContext.Provider value={value}>{children}</ShoppingContext.Provider>;
}

// PUBLIC_INTERFACE
export function useShoppingListStore() {
  /** Hook to access shopping list store. */
  const ctx = useContext(ShoppingContext);
  if (!ctx) throw new Error('useShoppingListStore must be used within ShoppingListProvider');
  return ctx;
}

// PUBLIC_INTERFACE
useShoppingListStore.getState = () => {
  /** Snapshot accessor for non-React usage. */
  const lists = loadFromStorage(STORAGE_KEY, []);
  return {
    lists,
    upsert: () => {},
    remove: () => {},
    toggleItem: () => {},
  };
};
