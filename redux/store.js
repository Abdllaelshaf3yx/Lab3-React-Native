import { configureStore } from '@reduxjs/toolkit';
import todosReducer, { saveTodos } from './todosSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Middleware to automatically save todos to AsyncStorage whenever state changes
const asyncStorageMiddleware = (store) => (next) => (action) => {
  const result = next(action);
  
  // Save to AsyncStorage after any action that modifies todos
  if (action.type.startsWith('todos/')) {
    const state = store.getState();
    if (!state.todos.loading) {
      // Don't wait for the save to complete
      AsyncStorage.setItem('todos', JSON.stringify(state.todos.items))
        .catch((error) => console.error('Error saving todos:', error));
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
      serializableCheck: {
        // Ignore these action types from serializability check
        ignoredActions: ['todos/saveTodos/pending', 'todos/saveTodos/fulfilled'],
      },
    }).concat(asyncStorageMiddleware),
});
