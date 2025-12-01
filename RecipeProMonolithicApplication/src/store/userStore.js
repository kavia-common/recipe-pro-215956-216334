//
// Local user profile stub
//

import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { loadFromStorage, saveToStorage } from '../utils/storage';
import { MOCK_DATA_VERSION, demoUser } from '../data/mockData';

const STORAGE_KEY = `recipepro:${MOCK_DATA_VERSION}:user`;

const UserContext = createContext(null);

function reducer(state, action) {
  switch (action.type) {
    case 'HYDRATE':
      return { ...state, profile: action.payload };
    case 'UPDATE':
      return { ...state, profile: { ...state.profile, ...action.payload } };
    default:
      return state;
  }
}

// PUBLIC_INTERFACE
export function UserProvider({ children }) {
  /** Provides user profile stub context. */
  const [state, dispatch] = useReducer(reducer, { profile: demoUser });

  useEffect(() => {
    const stored = loadFromStorage(STORAGE_KEY, null);
    dispatch({ type: 'HYDRATE', payload: stored || demoUser });
  }, []);

  useEffect(() => {
    saveToStorage(STORAGE_KEY, state.profile);
  }, [state.profile]);

  const value = useMemo(
    () => ({
      profile: state.profile,
      update: (patch) => dispatch({ type: 'UPDATE', payload: patch }),
      reset: () => dispatch({ type: 'HYDRATE', payload: demoUser }),
    }),
    [state.profile]
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

// PUBLIC_INTERFACE
export function useUserStore() {
  /** Hook to access user profile stub. */
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUserStore must be used within UserProvider');
  return ctx;
}
