import { useReducer, useEffect } from 'react';

export function useLocalStorage(key, reducer, initialState) {
  const [state, dispatch] = useReducer(reducer, initialState, (defaultTasks) => {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : defaultTasks
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state))
  }, [key, state])

  useEffect(() => {
    function handleStorage(event) {
      if (event.key === key && event.newValue) {
        dispatch({ type: 'synced', tasks: JSON.parse(event.newValue) })
      }
    }
      window.addEventListener('storage', handleStorage);
      return () => { window.removeEventListener('storage', handleStorage) };
    }, []);
  return [state, dispatch];
}
