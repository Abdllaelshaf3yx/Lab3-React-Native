import { configureStore } from '@reduxjs/toolkit';
import todosReducer, { saveTodos } from './todosSlice';

// Middleware to save todos to AsyncStorage after each state change
const asyncStorageMiddleware = (store) => (next) => (action) => {
  const result = next(action);
  
  // Save to AsyncStorage after any action that modifies todos
  if (action.type.startsWith('todos/')) {
    const state = store.getState();
    if (!state.todos.loading) {
      store.dispatch(saveTodos(state.todos.items));
    }
  }
  
  return result;
};

export const store = configureStore({
  reducer: {
    todos: todosReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // Disable for AsyncStorage compatibility
    }).concat(asyncStorageMiddleware),
});
