import { useReducer, useEffect } from 'react';

export function useLocalStorage(key, reducer, initialState) {
  function wrappedReducer(state, action) {
    if (action.type === 'storageSynced') {
      return action.state
    }
    return reducer(state, action)
  }
  const [state, dispatch] = useReducer(wrappedReducer, initialState, (defaultTasks) => {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : defaultTasks
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state))
  }, [key, state])

  useEffect(() => {
    function handleStorage(event) {
      if (event.key === key && event.newValue) {
        dispatch({ type: 'storageSynced', state: JSON.parse(event.newValue) })
      }
    }
    window.addEventListener('storage', handleStorage);
    return () => { window.removeEventListener('storage', handleStorage) };
  }, [key]);
  return [state, dispatch];
}
