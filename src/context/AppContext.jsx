import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const AppContext = createContext(null);
const SAVED_KEY = 'aabjora-saved-opportunities';
const RECENT_KEY = 'aabjora-recently-viewed';
function readList(key) {
  try { const value = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(value) ? value.filter((id) => typeof id === 'string') : []; } catch { return []; }
}

export function AppProvider({ children }) {
  const [savedIds, setSavedIds] = useState(() => readList(SAVED_KEY));
  const [recentIds, setRecentIds] = useState(() => readList(RECENT_KEY));
  const [theme, setTheme] = useState(() => localStorage.getItem('aabjora-theme') || 'light');

  useEffect(() => { localStorage.setItem(SAVED_KEY, JSON.stringify(savedIds)); }, [savedIds]);
  useEffect(() => { localStorage.setItem(RECENT_KEY, JSON.stringify(recentIds)); }, [recentIds]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('aabjora-theme', theme);
  }, [theme]);

  const toggleSaved = useCallback((id) => setSavedIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]), []);
  const addRecent = useCallback((id) => setRecentIds((current) => [id, ...current.filter((item) => item !== id)].slice(0, 5)), []);
  const toggleTheme = useCallback(() => setTheme((current) => current === 'light' ? 'dark' : 'light'), []);

  const value = useMemo(() => ({
    savedIds,
    recentIds,
    theme,
    toggleSaved,
    addRecent,
    toggleTheme,
  }), [savedIds, recentIds, theme, toggleSaved, addRecent, toggleTheme]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
