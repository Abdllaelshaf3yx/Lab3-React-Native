import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Async thunk to load todos from AsyncStorage
export const loadTodos = createAsyncThunk(
  'todos/loadTodos',
  async () => {
    try {
      const storedTodos = await AsyncStorage.getItem('todos');
      if (storedTodos !== null) {
        return JSON.parse(storedTodos);
      }
      return [];
    } catch (error) {
      console.error('Error loading todos:', error);
      return [];
    }
  }
);

// Async thunk to save todos to AsyncStorage
export const saveTodos = createAsyncThunk(
  'todos/saveTodos',
  async (todos) => {
    try {
      await AsyncStorage.setItem('todos', JSON.stringify(todos));
      return todos;
    } catch (error) {
      console.error('Error saving todos:', error);
      throw error;
    }
  }
);

const todosSlice = createSlice({
  name: 'todos',
  initialState: {
    items: [],
    loading: true,
    error: null,
  },
  reducers: {
    addTodo: (state, action) => {
      const { title, description } = action.payload;
      if (title.trim()) {
        const newTodo = {
          id: Date.now().toString(),
          title: title.trim(),
          description: description.trim(),
          completed: false,
          createdAt: new Date().toISOString(),
        };
        state.items.unshift(newTodo);
      }
    },
    toggleTodo: (state, action) => {
      const todo = state.items.find((todo) => todo.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },
    deleteTodo: (state, action) => {
      state.items = state.items.filter((todo) => todo.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadTodos.pending, (state) => {
        state.loading = true;
      })
      .addCase(loadTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(loadTodos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { addTodo, toggleTodo, deleteTodo } = todosSlice.actions;

// Selectors
export const selectAllTodos = (state) => state.todos.items;
export const selectActiveTodos = (state) => state.todos.items.filter((todo) => !todo.completed);
export const selectCompletedTodos = (state) => state.todos.items.filter((todo) => todo.completed);
export const selectLoading = (state) => state.todos.loading;

export default todosSlice.reducer;
